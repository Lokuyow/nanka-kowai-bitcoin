(function(){
  var S = document.getElementById('dvS');
  var N = document.getElementById('dvN');
  var pieceEl = document.getElementById('dvPiece');
  var satEl = document.getElementById('dvSat');
  var countStatEl = document.getElementById('dvCountStat');
  var scaleNoteEl = document.getElementById('dvScaleNote');
  var formulaEl = document.getElementById('dvFormula');
  var capEl = document.getElementById('dvCap');
  var wedge = document.getElementById('dvWedge');
  var lines = document.getElementById('dvLines');
  var microSlice = document.getElementById('dvMicroSlice');
  var zoomGroup = document.getElementById('dvZoom');
  var zoomText = document.getElementById('dvZoomText');
  var presetBtns = document.querySelectorAll('.dvbtns button');

  function divOf(){ return Math.max(1, Math.round(Math.pow(10, +S.value / 1000 * 8))); }
  function polar(deg){
    var rad = (deg - 90) * Math.PI / 180;
    return [130 + 112 * Math.cos(rad), 130 + 112 * Math.sin(rad)];
  }
  function btcStr(d){
    if (d === 1) return '1 BTC';
    return (1 / d).toFixed(Math.round(Math.log10(d))) + ' BTC';
  }
  function pieceText(d){
    if (d === 1) return '1 BTC';
    if (d === 100000000) return L('0.00000001 BTC（1 satoshi）', '0.00000001 BTC (1 satoshi)');
    return btcStr(d);
  }
  function satText(d){
    var sats = Math.round(100000000 / d);
    var loc = L('ja-JP', 'en-US');
    if (sats === 1) return L('1 satoshi（最小単位）', '1 satoshi (smallest unit)');
    return sats.toLocaleString(loc) + ' sat';
  }
  function scaleNote(d){
    if (d === 1) return L('1ホールそのまま', '1 whole cake');
    var loc = L('ja-JP', 'en-US');
    return L('元の 1 / ' + d.toLocaleString(loc) + ' の大きさ', '1 / ' + d.toLocaleString(loc) + ' of the whole');
  }
  function capFor(d){
    if (d === 1) return L('まだ割っていない状態。1 BTCがまるごと1つ。ボタンやスライダーを動かすと、1 satoshiまで分けられる。', 'Not split yet — one whole bitcoin. Use the buttons or slider to divide it down to one satoshi.');
    if (d === 100000000) return L('これ以上は割れない。1 satoshiがオンチェーンの最小単位。線も細かすぎて描ききれない。それでも合計は1 BTC。', 'No finer than this on-chain. 1 satoshi is the smallest unit. The lines are too fine to draw. And still, the total is 1 BTC.');
    if (d <= 10) return L(d + '切れに割っても、全部合わせれば1 BTCのまま。濃い色が1切れ。', 'Split into ' + d + ' pieces, it still adds up to 1 BTC. The dark slice is one piece.');
    if (d < 1000) return L('切れ目は増えた。でも全部集めれば1 BTC。増えたのは「枚数の数字」だけ。', 'More cuts. But gather them all and it is 1 BTC. The only thing that grew is "the number of pieces".');
    if (d < 1000000) return L('1切れはどんどん小さくなる。合計は1 BTCから1 satoshiも増えていない。', 'Each piece keeps shrinking. The total has not grown by even 1 satoshi from 1 BTC.');
    return L('satoshi単位の世界。桁が大きく見えるだけで、量は同じ。', 'The world of satoshi units. The digits look bigger — the amount is the same.');
  }
  function upd(){
    var d = divOf();
    var loc = L('ja-JP', 'en-US');
    var countText = L(d.toLocaleString('ja-JP') + '切れ', d.toLocaleString('en-US') + (d === 1 ? ' piece' : ' pieces'));
    var unitBtc = btcStr(d);
    N.textContent = countText;
    if (countStatEl) countStatEl.textContent = countText;
    pieceEl.textContent = unitBtc;
    if (satEl) satEl.textContent = satText(d);
    if (scaleNoteEl) scaleNoteEl.textContent = scaleNote(d);
    if (formulaEl) formulaEl.textContent = unitBtc + ' × ' + d.toLocaleString(loc) + ' = 1 BTC';
    capEl.textContent = capFor(d);
    S.setAttribute('aria-valuetext', L(countText + '（1切れ ' + pieceText(d) + '）', countText + ' (' + pieceText(d) + ' each)'));

    presetBtns.forEach(function(btn){
      var on = Number(btn.dataset.val) === Number(S.value);
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    if (d > 1 && d <= 360) {
      var a2 = 360 / d;
      var p1 = polar(0), p2 = polar(a2);
      wedge.setAttribute('d', 'M130 130 L' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) +
        ' A112 112 0 ' + (a2 > 180 ? 1 : 0) + ' 1 ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + ' Z');
      wedge.style.display = '';
      if (microSlice) microSlice.style.display = 'none';
      if (zoomGroup) zoomGroup.style.display = 'none';
    } else if (d > 360) {
      wedge.style.display = 'none';
      if (microSlice) microSlice.style.display = '';
      if (zoomGroup && zoomText) {
        zoomText.textContent = '1 / ' + d.toLocaleString(loc);
        zoomGroup.style.display = '';
      }
    } else {
      wedge.style.display = 'none';
      if (microSlice) microSlice.style.display = 'none';
      if (zoomGroup) zoomGroup.style.display = 'none';
    }

    var n = 0;
    var strokeW = 2;
    var strokeOp = 1;
    if (d > 1 && d <= 100) {
      n = d;
      strokeW = d <= 10 ? 2 : 0.9;
      strokeOp = d <= 10 ? 1 : 0.85;
    } else if (d >= 1000) {
      var exp = Math.round(Math.log10(d));
      n = 120 + (exp - 3) * 48;
      strokeW = 0.55;
      strokeOp = Number((0.35 + (exp - 3) * 0.07).toFixed(2));
    }
    var html = '';
    for (var i = 0; i < n; i++) {
      var p = polar(i * 360 / n);
      html += '<line x1="130" y1="130" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '"/>';
    }
    lines.innerHTML = html;
    lines.setAttribute('stroke-width', strokeW);
    lines.setAttribute('opacity', strokeOp);
  }

  presetBtns.forEach(function(btn){
    btn.addEventListener('click', function(){
      S.value = btn.dataset.val;
      window.updateRangeFill?.(S);
      upd();
    });
  });
  S.addEventListener('input', upd);
  document.addEventListener('langchange', upd);
  upd();
})();

(function(){
  var card = document.getElementById('dilCard');
  if (!card) return;

  var segYou = document.getElementById('dilSegYou');
  var segOther = document.getElementById('dilSegOther');
  var segMint = document.getElementById('dilSegMint');
  var ticks = document.getElementById('dilTicks');
  var mineEl = document.getElementById('dilMine');
  var mineSubEl = document.getElementById('dilMineSub');
  var totalEl = document.getElementById('dilTotal');
  var totalSubEl = document.getElementById('dilTotalSub');
  var shareBox = document.getElementById('dilShareBox');
  var shareEl = document.getElementById('dilShare');
  var badgeEl = document.getElementById('dilBadge');
  var msgEl = document.getElementById('dilMsg');
  var btnSplit = document.getElementById('btnSplit');
  var btnMint = document.getElementById('btnMint');
  var btnReset = document.getElementById('btnDilReset');

  var MY_BTC = 1;
  var INIT_TOTAL = 4;
  var MAX_SPLIT_POW = 8;
  var MAX_MINT_COUNT = 5;

  var splitPow = 0;
  var mintCount = 0;
  var lastAction = 'init';

  function formatUnits(btc, pow){
    if (pow === 0) return btc + ' BTC';
    var val = btc * Math.pow(10, pow);
    if (pow <= 3) {
      return L(val.toLocaleString('ja-JP') + ' 単位', val.toLocaleString('en-US') + ' units');
    }
    if (pow <= 7) {
      if (window.LANG === 'en') {
        return pow <= 5 ? (val / 1000) + 'K units' : (val / 1000000) + 'M units';
      }
      return (val / 10000).toLocaleString('ja-JP') + '万 単位';
    }
    if (window.LANG === 'en') {
      return btc >= 10
        ? (btc / 10).toFixed(1).replace(/\.0$/, '') + 'B sat'
        : (btc * 100) + 'M sat';
    }
    return btc + '億 sat';
  }

  function unitSizeText(pow){
    if (pow === 0) return L('1単位 = 1 BTC', '1 unit = 1 BTC');
    if (pow === 8) return L('1単位 = 1 satoshi（計 1 BTC）', '1 unit = 1 satoshi (still 1 BTC)');
    var unit = (1 / Math.pow(10, pow)).toFixed(pow);
    return L('1単位 = ' + unit + ' BTC（計 1 BTC）', '1 unit = ' + unit + ' BTC (still 1 BTC)');
  }

  function supplySubText(minted, totalBtc){
    if (minted === 0) return L('増発なし（計 4 BTC）', 'No new coins (4 BTC total)');
    return L(
      '元の4 BTC ＋ 増発 ' + (minted * 4) + ' BTC',
      'Original 4 BTC + ' + (minted * 4) + ' BTC minted'
    );
  }

  function msgText(totalBtc, sharePct){
    var pctStr = sharePct.toFixed(1) + '%';
    if (lastAction === 'init') {
      return L(
        '2つのボタンを押し比べてみよう。数字が増えても、あなたの取り分が減るかどうかで違いが見える。',
        'Try both buttons and compare. See which one changes the numbers on paper versus your actual share of the supply.'
      );
    }
    if (lastAction === 'split') {
      if (mintCount === 0 && splitPow === MAX_SPLIT_POW) {
        return L(
          '最小単位 1 satoshi まで分割した。手元の数字は1億倍になったが、全体の数も同じだけ細かくしただけなので取り分は ' + pctStr + ' のまま。',
          'Divided down to 1 satoshi. Your count is 100M times larger, yet the total split by the same factor, so your share stays ' + pctStr + '.'
        );
      }
      if (mintCount === 0) {
        return L(
          '「分割」した。手元も全体も数字が10倍になっただけなので、あなたの取り分は ' + pctStr + ' のまま変わらない。',
          'Subdivided 10× finer. Both your count and the total grew by 10×, so your share remains ' + pctStr + '.'
        );
      }
      return L(
        '増発されたあとに「分割」しても、薄まった取り分（' + pctStr + '）はそれ以上減りも戻りもしない。割合を変えるのは「増発」だけだ。',
        'Dividing after minting neither shrinks your diluted share (' + pctStr + ') further nor restores it. Only minting new supply changes your share.'
      );
    }
    if (mintCount >= MAX_MINT_COUNT) {
      return L(
        'さらに4 BTCを「増発」して全体が ' + totalBtc + ' BTC になった。手元の量は同じなのに、あなたの取り分は元の6分の1（' + pctStr + '）まで薄まった。',
        'Minted another 4 BTC, bringing the total to ' + totalBtc + ' BTC. Your coins stayed the same, diluting your share to one-sixth (' + pctStr + ').'
      );
    }
    return L(
      '新しく4 BTCを「増発」して全体が ' + totalBtc + ' BTC になった。あなたの量は増えていないため、取り分は ' + pctStr + ' に薄まった。',
      'Minted 4 new BTC, raising total supply to ' + totalBtc + ' BTC. Since you received none, your share was diluted to ' + pctStr + '.'
    );
  }

  function render(){
    var totalBtc = INIT_TOTAL + mintCount * 4;
    var sharePct = (MY_BTC / totalBtc) * 100;
    var otherPct = ((INIT_TOTAL - MY_BTC) / totalBtc) * 100;
    var mintPct = ((totalBtc - INIT_TOTAL) / totalBtc) * 100;

    segYou.style.width = sharePct + '%';
    segOther.style.width = otherPct + '%';
    segMint.style.width = mintPct + '%';
    segMint.classList.toggle('active', mintCount > 0);

    if (splitPow === 0) {
      ticks.style.backgroundSize = (100 / totalBtc) + '% 100%';
      ticks.style.opacity = '0.45';
    } else {
      var px = Math.max(3, Math.round(18 / (splitPow + 1)));
      ticks.style.backgroundSize = px + 'px 100%';
      ticks.style.opacity = String(Math.min(0.65, 0.35 + splitPow * 0.04));
    }

    mineEl.textContent = formatUnits(MY_BTC, splitPow);
    mineSubEl.textContent = unitSizeText(splitPow);
    totalEl.textContent = formatUnits(totalBtc, splitPow);
    totalSubEl.textContent = supplySubText(mintCount, totalBtc);

    shareEl.textContent = sharePct.toFixed(1) + '%';
    shareBox.classList.toggle('diluted', mintCount > 0);
    badgeEl.textContent = mintCount === 0
      ? L('変化なし', 'Unchanged')
      : L('元の 1/' + (mintCount + 1) + ' に薄まった', 'Diluted to 1/' + (mintCount + 1));

    btnSplit.disabled = splitPow >= MAX_SPLIT_POW;
    btnMint.disabled = mintCount >= MAX_MINT_COUNT;
    btnReset.disabled = splitPow === 0 && mintCount === 0;

    msgEl.textContent = msgText(totalBtc, sharePct);
  }

  btnSplit.addEventListener('click', function(){
    if (splitPow >= MAX_SPLIT_POW) return;
    splitPow++;
    lastAction = 'split';
    render();
  });

  btnMint.addEventListener('click', function(){
    if (mintCount >= MAX_MINT_COUNT) return;
    mintCount++;
    lastAction = 'mint';
    render();
  });

  btnReset.addEventListener('click', function(){
    splitPow = 0;
    mintCount = 0;
    lastAction = 'init';
    render();
  });

  document.addEventListener('langchange', render);
  render();
})();
