import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { expect, test, vi } from 'vitest';

const read = (file) => readFile(new URL('../static/' + file, import.meta.url), 'utf8');
const source = (await Promise.all(['btc-fiat-rate.global.js', 'livedata.js'].map(read))).join('\n');

const primaryRates = 'https://mempool.space/api/v1/fees/recommended';
const backupRates = 'https://blockstream.info/api/fee-estimates';
const coingecko = 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=jpy,usd&include_last_updated_at=true&precision=full';
const coinlore = 'https://api.coinlore.net/api/v2/price/?ids=90&vs=jpy,usd';
const mempool = 'https://mempool.space/api/v1/prices';

const nowSec = () => Math.floor(Date.now() / 1000);
const coingeckoBody = () => ({ bitcoin: { jpy: 12_000_000, usd: 80_000, last_updated_at: nowSec() - 60 } });
const coinloreBody = () => ({
  data: { 90: { prices: { JPY: '12100000.00', USD: '80500.00' } } },
  meta: { synced_at: new Date(Date.now() - 120_000).toISOString() },
});
const mempoolBody = () => ({ time: nowSec() - 300, JPY: 12_200_000, USD: 81_000 });

const coingeckoCredit = { text: 'Powered by CoinGecko API', url: 'https://www.coingecko.com/en/api/' };
const coinloreCredit = { text: 'Data provided by CoinLore', url: 'https://www.coinlore.com/' };
const mempoolCredit = { text: 'mempool.space', url: 'https://mempool.space/' };

function memoryStorage() {
  const items = new Map();
  return {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: (key) => items.delete(key),
  };
}

// localStorage を渡すと、同じ保存領域を使う別ページとして読み込める
function setup(responses, { localStorage } = {}) {
  const fetch = vi.fn(async (url) => ({
    ok: responses.has(url),
    status: responses.has(url) ? 200 : 503,
    json: async () => responses.get(url),
  }));
  const window = {};
  runInNewContext(source, { window, fetch, localStorage, console, AbortController, setTimeout, clearTimeout });
  return { ...window.LiveData, fetch, urls: () => fetch.mock.calls.map(([url]) => url) };
}

test('手数料と価格を主系から取得し、同じページ内の呼び出しで結果を共有する', async () => {
  const { load, urls } = setup(new Map([
    [primaryRates, { fastestFee: 12, halfHourFee: 8, hourFee: 4 }],
    [coingecko, coingeckoBody()],
  ]));

  const pending = load();
  expect(load()).toBe(pending);
  await expect(pending).resolves.toEqual({
    tiers: { fastest: 12, halfHour: 8, hour: 4 },
    rateSource: 'mempool.space',
    jpy: 12_000_000,
    usd: 80_000,
    priceCredit: coingeckoCredit,
  });
  expect(load()).toBe(pending);
  expect(urls()).toEqual([primaryRates, coingecko]);
});

test('主系の手数料が無効なときは手数料だけ副系に切り替える', async () => {
  const { load, urls } = setup(new Map([
    [primaryRates, { fastestFee: '12', halfHourFee: 0, hourFee: -1 }],
    [coingecko, coingeckoBody()],
    [backupRates, { 1: 14, 3: 9, 6: 5 }],
  ]));

  await expect(load()).resolves.toMatchObject({
    tiers: { fastest: 14, halfHour: 9, hour: 5 },
    rateSource: 'blockstream.info',
    priceCredit: coingeckoCredit,
  });
  expect(urls().sort()).toEqual([primaryRates, coingecko, backupRates].sort());
});

test('価格は CoinGecko、CoinLore、mempool.space の順に試し、使った取得元の出典を返す', async () => {
  const viaCoinlore = setup(new Map([[coinlore, coinloreBody()], [mempool, mempoolBody()]]));
  await expect(viaCoinlore.loadPrices()).resolves.toEqual({ jpy: 12_100_000, usd: 80_500, credit: coinloreCredit });
  expect(viaCoinlore.urls()).toEqual([coingecko, coinlore]);

  const viaMempool = setup(new Map([[mempool, mempoolBody()]]));
  await expect(viaMempool.loadPrices()).resolves.toEqual({ jpy: 12_200_000, usd: 81_000, credit: mempoolCredit });
  expect(viaMempool.urls()).toEqual([coingecko, coinlore, mempool]);
});

test('手数料が両系統で取得できなくても価格を返す', async () => {
  const { load } = setup(new Map([[coinlore, coinloreBody()]]));
  await expect(load()).resolves.toEqual({
    tiers: null,
    rateSource: null,
    jpy: 12_100_000,
    usd: 80_500,
    priceCredit: coinloreCredit,
  });
});

test('手数料と価格がどこからも取得できなければ null を返す', async () => {
  const { load } = setup(new Map());
  await expect(load()).resolves.toBeNull();
});

test('価格だけの取得では手数料に接続せず、後から手数料を取得するときも価格を再利用する', async () => {
  const { load, loadPrices, urls } = setup(new Map([
    [primaryRates, { fastestFee: 12, halfHourFee: 8, hourFee: 4 }],
    [coingecko, coingeckoBody()],
  ]));

  const price = loadPrices();
  expect(loadPrices()).toBe(price);
  await expect(price).resolves.toEqual({ jpy: 12_000_000, usd: 80_000, credit: coingeckoCredit });
  expect(urls()).toEqual([coingecko]);

  await expect(load()).resolves.toMatchObject({ jpy: 12_000_000, rateSource: 'mempool.space' });
  expect(urls()).toEqual([coingecko, primaryRates]);
});

test('手数料だけの取得では価格に接続せず、後から価格を取得するときも手数料を再利用する', async () => {
  const { load, loadRates, urls } = setup(new Map([
    [primaryRates, { fastestFee: 12, halfHourFee: 8, hourFee: 4 }],
    [coingecko, coingeckoBody()],
  ]));

  await expect(loadRates()).resolves.toEqual({
    tiers: { fastest: 12, halfHour: 8, hour: 4 },
    source: 'mempool.space',
  });
  expect(urls()).toEqual([primaryRates]);

  await expect(load()).resolves.toMatchObject({ jpy: 12_000_000, rateSource: 'mempool.space' });
  expect(urls()).toEqual([primaryRates, coingecko]);
});

test('10分以内に別のページを開いたときは、保存した価格を使い回す', async () => {
  const localStorage = memoryStorage();
  await setup(new Map([[coingecko, coingeckoBody()]]), { localStorage }).loadPrices();

  const next = setup(new Map(), { localStorage });
  await expect(next.loadPrices()).resolves.toEqual({ jpy: 12_000_000, usd: 80_000, credit: coingeckoCredit });
  expect(next.urls()).toEqual([]);
});

test('どこからも取得できないとき、90分以内の保存値は使い、それより古ければ使わない', async () => {
  for (const [minutes, expected] of [[89, { jpy: 12_000_000 }], [91, null]]) {
    const localStorage = memoryStorage();
    await setup(new Map([[coingecko, coingeckoBody()]]), { localStorage }).loadPrices();
    const saved = JSON.parse(localStorage.getItem('btcFiatRate'));
    saved.fetchedAt -= minutes * 60_000;
    saved.updatedAt -= minutes * 60_000;
    localStorage.setItem('btcFiatRate', JSON.stringify(saved));

    const result = await setup(new Map(), { localStorage }).loadPrices();
    if (expected) expect(result).toMatchObject(expected);
    else expect(result).toBeNull();
  }
});
