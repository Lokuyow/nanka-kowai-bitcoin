export const BASE_PATH = '/nanka-kowai-bitcoin/';
export const SITE_TITLE = "なんか よくわからんけど こわい ビットコイン";
// 略称。日本語の <title>・共有文・ヘッダーに添えて、名前を覚えてもらう（姉妹編「さわビ」と対）。
export const SITE_ABBR = "こわビ";
export const SITE_URL = 'https://lokuyow.github.io' + BASE_PATH;

export const HOME = {
  title: SITE_TITLE,
  description: "ネットやSNSで見たビットコインの話、どこまで本当？ 値段や送金から、盗難や規制まで、図解で確かめる。略して「こわビ」。",
  shareEn: { title: "I don't really get it, but it's scary: Bitcoin", text: "How much of what you read about Bitcoin online is true? Explore prices, transfers, theft, and regulation with interactive diagrams." }
};

export const LAYERS = [
  {
    number: 1,
    title: "名前は知ってる",
    description: "値段や買い方など、最初に気になること",
    articles: [
      {
        slug: "scam",
        navTitle: "詐欺",
        heading: "結局ビットコインって<br>詐欺なんじゃないの？",
        cardAnswer: "ビットコインを使った詐欺の手口を見分ける",
        description: "「ビットコイン詐欺」の見出しやSNSの投資勧誘、どこが怪しい？ 振込詐欺との違いや金融庁の注意喚起、5問のクイズで見分け方を図解で確かめる。",
        shareEn: { title: "So Bitcoin is basically a scam, right?", text: "What makes a \"Bitcoin scam\" headline or investment pitch suspicious? Compare bank transfer scams and test five warning signs with an interactive quiz." },
        related: ["hack", "crime", "value"]
      },
      {
        slug: "ceo",
        navTitle: "運営",
        heading: "ビットコインって<br>どこの会社がやってるの？",
        cardAnswer: "世界中の参加者が動かしている",
        description: "ビットコインに運営会社や社長はいる？ 「元CEO逮捕」報道の背景と、マイナー・ノード・開発者など参加者の役割を図解とクイズで確かめる。",
        shareEn: { title: "So which company runs Bitcoin?", text: "Is there a company or CEO behind Bitcoin? Explore the headlines about arrested executives and the roles of nodes, miners, and developers with diagrams." },
        related: ["ban", "limit", "freedom"]
      },
      {
        slug: "price",
        navTitle: "価格",
        heading: "ビットコインの値段って<br>誰かが決めてるんでしょ？",
        cardAnswer: "取引が成立した値段が価格になる",
        description: "ビットコインの価格・レートは誰が決めている？ 板取引で売り注文と買い注文がかみ合う仕組みや、取引所ごとの価格差を図解シミュレーターで体験する。",
        shareEn: { title: "Someone sets Bitcoin's price, right?", text: "Who decides Bitcoin's price? Try an interactive order book simulator to see how buyers and sellers match trades and why prices stay close across exchanges." },
        related: ["value", "tulip", "fair"],
        liveData: true
      },
      {
        slug: "satoshi",
        navTitle: "少額",
        heading: "1ビットコインって何千万円も<br>するんでしょ？ 買えないよ",
        cardAnswer: "1 BTCより少ない量でも買える",
        description: "ビットコインはいくらから買える？ 1 BTCが高額でも少額から購入できる理由と、最小単位「satoshi（サトシ）」の仕組みを図解で確かめる。",
        shareEn: { title: "A bitcoin costs around a hundred thousand dollars, right? No way I can buy that", text: "How little money do you need to buy Bitcoin? Explore fractional purchases and the smallest unit, the satoshi, with an interactive price converter." },
        related: ["infinite", "price", "scam"],
        liveData: true
      },
      {
        slug: "fee",
        navTitle: "手数料",
        heading: "ビットコインの送金手数料って<br>高いよね？",
        cardAnswer: "出金手数料と送金手数料は別々",
        description: "ビットコインの送金手数料はなぜ高いと感じる？ 取引所の出金手数料とネットワーク手数料（sat/vB）の違い、混み具合による変化を図解で確かめる。",
        shareEn: { title: "Bitcoin transfer fees are expensive, right?", text: "Why do Bitcoin transfer fees seem high? Compare exchange withdrawal fees with network transaction fees and test how congestion changes costs." },
        related: ["reward", "satoshi", "hack"],
        liveData: true
      },
      {
        slug: "value",
        navTitle: "価値",
        heading: "裏付けがないビットコインは<br>価値ゼロでしょ？",
        cardAnswer: "欲しい人がいれば市場で価格がつく",
        description: "ビットコインになぜ価値があるの？ 裏付け資産がないと言われる理由や、金（ゴールド）・法定通貨との違いを需給メーターの図解で確かめる。",
        shareEn: { title: "With no backing, Bitcoin is worth zero, right?", text: "Why does Bitcoin have value without physical backing? Compare gold, fiat currency, and market demand with an interactive supply-and-demand diagram." },
        related: ["money", "nation", "tulip"]
      }
    ]
  },
  {
    number: 2,
    title: "ニュースで見たよ",
    description: "盗難や電力、規制をめぐる疑問",
    articles: [
      {
        slug: "hack",
        navTitle: "盗難",
        heading: "ビットコインって<br>ハッキングされて盗まれるんでしょ？",
        cardAnswer: "取引所が預かる資産は盗まれることがある",
        description: "ビットコインはハッキングで盗まれる？ 取引所の流出事件とブロックチェーン（台帳）の仕組みの違い、改ざんの難しさを図解シミュレーターで確かめる。",
        shareEn: { title: "Bitcoin can be hacked and stolen, right?", text: "Can Bitcoin itself be hacked? Separate exchange custody breaches from how the blockchain ledger works and test ledger tampering in an interactive diagram." },
        related: ["freedom", "death", "quantum"]
      },
      {
        slug: "crime",
        navTitle: "匿名",
        heading: "ビットコインって匿名だから<br>犯罪に使いやすいんでしょ？",
        cardAnswer: "支払いをたどりにくいのは手渡しの現金",
        description: "ビットコインは匿名で犯罪やマネーロンダリングに悪用されやすい？ 現金と公開台帳（ブロックチェーン）の追跡しやすさを実例と図解で比較する。",
        shareEn: { title: "Bitcoin is anonymous, so it's easy to use for crime, right?", text: "Is Bitcoin really anonymous and ideal for crime? Compare cash with Bitcoin's public ledger and trace transactions in an interactive diagram." },
        related: ["hack", "scam", "ban"]
      },
      {
        slug: "energy",
        navTitle: "電力",
        heading: "ビットコインって<br>電気の無駄遣いでしょ？",
        cardAnswer: "マイニングの計算が記録を守る",
        description: "ビットコインのマイニングは電気の無駄遣い？ なぜ膨大な電力を使うのか、Proof of Work（計算競争）と取引改ざん防止の関係を図解で確かめる。",
        shareEn: { title: "Bitcoin is a waste of electricity, right?", text: "Is Bitcoin mining a waste of electricity? See how Proof of Work uses energy to secure past transactions with an interactive mining diagram." },
        related: ["51", "reward", "ban"]
      },
      {
        slug: "ai",
        navTitle: "AI",
        heading: "電力と計算力をAIに使われて<br>ビットコインは掘れなくなるんでしょ？",
        cardAnswer: "電力は競合しうる。難易度はあとで調整",
        description: "AIデータセンターの電力需要が増えるとビットコインは掘れなくなる？ ASICとGPUの違いや、採掘難易度の自動調整を図解シミュレーターで確かめる。",
        shareEn: { title: "If AI uses up the electricity and computing power, Bitcoin can't be mined anymore, right?", text: "Will AI data centers take all the power away from Bitcoin mining? Compare ASICs with GPUs and test difficulty adjustment in an interactive simulator." },
        related: ["energy", "reward", "51"]
      },
      {
        slug: "ban",
        navTitle: "規制",
        heading: "国が禁止したら<br>ビットコインは終わりでしょ？",
        cardAnswer: "国内は規制できる。国外では続けられる",
        description: "国がビットコインを規制・禁止したら終わる？ 中国のマイニング規制で何が起きたのか、世界中に広がるネットワークの動きを図解で確かめる。",
        shareEn: { title: "If a country bans it, Bitcoin is finished, right?", text: "What happens if a government bans Bitcoin? See what followed China's mining ban and test regional bans on a global network diagram." },
        related: ["ceo", "nation", "51"]
      },
      {
        slug: "tulip",
        navTitle: "バブル",
        heading: "チューリップバブルと同じで<br>弾けるんでしょ？",
        cardAnswer: "ビットコインは暴落と回復を繰り返してきた",
        description: "ビットコインはチューリップバブルと同じで崩壊する？ 1637年の球根バブルとビットコインの暴落・回復の歴史をチャートと図解で比較する。",
        shareEn: { title: "It's like the tulip bubble — it'll pop, right?", text: "Is Bitcoin just another tulip bubble waiting to burst? Compare the 1637 tulip crash with Bitcoin's past drawdowns and recoveries in interactive charts." },
        related: ["value", "price", "fair"]
      }
    ]
  },
  {
    number: 3,
    title: "ちょっと詳しいよ",
    description: "仕組みを知るうちに出てくる疑問",
    articles: [
      {
        slug: "reward",
        navTitle: "報酬",
        heading: "採掘報酬がなくなったら<br>ビットコインは終わりでしょ？",
        cardAnswer: "新規発行が終わっても手数料は残る",
        description: "ビットコインの半減期で採掘報酬がゼロになったら終わり？ マイナーの収入（新規発行と取引手数料）の移り変わりを2140年までの図解で確かめる。",
        shareEn: { title: "If mining rewards run out, Bitcoin is finished, right?", text: "What happens when Bitcoin block rewards run out around 2140? Explore halvings and the shift from new issuance to transaction fees with a timeline." },
        related: ["fee", "energy", "infinite"]
      },
      {
        slug: "limit",
        navTitle: "上限",
        heading: "発行上限って<br>その気になれば変えられるんでしょ？",
        cardAnswer: "ノードが発行ルールをそれぞれ確かめる",
        description: "ビットコインの発行上限2,100万枚は誰かが勝手に変えられる？ フルノードがルールを検証する仕組みと合意形成を図解シミュレーターで確かめる。",
        shareEn: { title: "The supply cap can be changed whenever someone wants, right?", text: "Could someone raise Bitcoin's 21 million supply cap? Test how independent full nodes enforce consensus rules in an interactive network simulator." },
        related: ["ceo", "51", "future"]
      },
      {
        slug: "infinite",
        navTitle: "分割",
        heading: "小さく割れるなら<br>上限なんてないじゃん？",
        cardAnswer: "切り分けても量は同じ",
        description: "ビットコインはsatoshiに小さく分割できるのに発行上限があるのはなぜ？ 1 BTCと1億satoshiの関係や希少性をピザの図解で確かめる。",
        shareEn: { title: "If it can be split into tiny pieces, there's no real cap, right?", text: "If one bitcoin splits into 100 million satoshis, why is it still scarce? Explore divisibility versus supply inflation with an interactive diagram." },
        related: ["satoshi", "limit", "future"]
      },
      {
        slug: "51",
        navTitle: "攻撃",
        heading: "51%攻撃されたら<br>ビットコインは終わりなんでしょ？",
        cardAnswer: "妨害はできる。発行ルールは変えられない",
        description: "ビットコインが51%攻撃を受けたら資産を盗まれる？ 計算力の過半数を握った攻撃者にできること・できないことを図解シミュレーターで確かめる。",
        shareEn: { title: "A 51% attack would finish Bitcoin, right?", text: "What can a 51% attack actually do to Bitcoin? Test majority hash power in an interactive simulator to see what an attacker can and cannot change." },
        related: ["energy", "limit", "ban"]
      },
      {
        slug: "quantum",
        navTitle: "量子",
        heading: "量子コンピューターができたら<br>ビットコインは終わりでしょ？",
        cardAnswer: "今の量子コンピューターでは鍵を破れない",
        description: "量子コンピューターの実用化でビットコインの暗号は破られる？ 公開鍵・署名への影響や総当たりの桁数、対策案（BIP 360）を図解で確かめる。",
        shareEn: { title: "Once quantum computers arrive, Bitcoin is done for, right?", text: "Will quantum computers break Bitcoin's cryptography? Explore key security, brute-force scale, exposed public keys, and proposed upgrades like BIP 360." },
        related: ["hack", "51", "freedom"]
      }
    ]
  },
  {
    number: 4,
    title: "そもそもお金って何？",
    description: "ビットコインをきっかけにお金について考える",
    articles: [
      {
        slug: "money",
        navTitle: "お金",
        openQuestion: true,
        heading: "お金ってそもそも何？",
        cardAnswer: "支払う・値段を比べる・あとで使う",
        description: "お金とはそもそも何？ 物々交換の限界から、交換手段・価値尺度・価値保存の3つの役割と、お金に向く性質をクイズと図解で考える。",
        shareEn: { title: "What even is money, anyway?", text: "What makes something money? Explore the limits of barter, money's three core functions, and what traits make a good currency with interactive diagrams." },
        related: ["value", "future", "freedom"]
      },
      {
        slug: "nation",
        navTitle: "発行",
        openQuestion: true,
        heading: "国が作らないお金って<br>ありなの？",
        cardAnswer: "商人や銀行が発行したお金もあった",
        description: "国が発行しないお金は歴史上あった？ 宋の交子や民間銀行券、法定通貨とビットコインまで、通貨の発行主体とグレシャムの法則を図解でたどる。",
        shareEn: { title: "Can money exist that no country makes?", text: "Has money ever existed without a government issuer? Trace historical private currencies, fiat money, and Gresham's law in an interactive timeline." },
        related: ["money", "ban", "ceo"]
      },
      {
        slug: "freedom",
        navTitle: "自由",
        openQuestion: true,
        heading: "管理する人がいないお金は<br>自由？ それとも危ない？",
        cardAnswer: "自分で送れる。鍵の管理も自分で",
        description: "管理者がいないお金は自由か危険か？ 銀行・取引所・セルフカストディ（自己管理）の違いと、秘密鍵を守る責任をシナリオ図解で体験する。",
        shareEn: { title: "Money with no one in charge: freedom or danger?", text: "Is money with no central authority freeing or risky? Compare banks, exchanges, and self-custody in an interactive scenario about holding your own keys." },
        related: ["hack", "death", "ceo"]
      },
      {
        slug: "fair",
        navTitle: "公平",
        openQuestion: true,
        heading: "早く持った人が得をするのは<br>ずるくない？",
        cardAnswer: "早く買う利点とそのときのリスク",
        description: "ビットコインは先行者利益でずるい？ 初期に買った人の利点と当時引き受けた暴落・消失リスクを、購入年別シミュレーターの図解で考える。",
        shareEn: { title: "Isn't it cheating when early holders profit?", text: "Is it unfair that early Bitcoin adopters profited so much? Weigh early upside against historical crash risks in an interactive entry-year simulator." },
        related: ["tulip", "price", "future"]
      },
      {
        slug: "death",
        navTitle: "相続",
        openQuestion: true,
        heading: "自分が死んだら<br>ビットコインはどうなる？",
        cardAnswer: "鍵や復元情報を引き継げるか",
        description: "持ち主が亡くなったらビットコインの相続はどうなる？ 失われたコインの推計や、秘密鍵・シードフレーズを家族へ引き継ぐ方法を図解で確かめる。",
        shareEn: { title: "If I die, what happens to my Bitcoin?", text: "What happens to Bitcoin if the owner dies? Explore lost coins and compare ways to pass private keys or recovery information safely to heirs." },
        related: ["freedom", "hack", "limit"]
      },
      {
        slug: "future",
        navTitle: "未来",
        openQuestion: true,
        heading: "ビットコインが当たり前になったら<br>社会はどうなる？",
        cardAnswer: "貯金と借金の重さが入れ替わる",
        description: "発行量が増えないビットコインが当たり前になったら社会はどう変わる？ インフレとデフレ、貯金と借金の重さの変化を年代シミュレーターで考える。",
        shareEn: { title: "If Bitcoin became ordinary, what would happen to society?", text: "How would society change if a fixed-supply money like Bitcoin became common? Compare inflation and deflation on savings and debt with a simulator." },
        related: ["limit", "money", "fair"]
      }
    ]
  }
];

export const ARTICLES = LAYERS.flatMap(({ number: layer, articles }) =>
  articles.map((article) => ({
    ...article,
    layer,
    title: article.heading.replaceAll('<br>', '')
  }))
).map((article, index) => ({ ...article, number: index + 1 }));

export function articlePath(slug) {
  return BASE_PATH + slug + '/';
}

// 共有用の絶対 URL。英語版は /en/ 以下に同じページを置き、OGP だけ英語にする。
export function siteUrl(path = '', lang = 'ja') {
  return SITE_URL + (lang === 'en' ? 'en/' : '') + path;
}
