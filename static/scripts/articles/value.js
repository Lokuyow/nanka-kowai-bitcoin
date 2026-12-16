(function(){
  var PRESETS = {
    stone: {want: 10, scarce: 20},
    doodle: {want: 0, scarce: 100},
    gold: {want: 70, scarce: 65},
    btc: {want: 55, scarce: 85}
  };
  var EVENTS = [
    {
      text: '有名人が「これが好きだ」と紹介した。（買いたい人 +25）',
      textEn: 'A celebrity said "I love this" on social media. (Demand +25)',
      d: {want: 25}
    },
    {
      text: '出回る量が増えて、手に入りやすくなった。（少なさ -40）',
      textEn: 'Supply increased, making it easier to get. (Scarcity -40)',
      d: {scarce: -40}
    },
    {
      text: '使える店やサービスが増えた。（買いたい人 +25）',
      textEn: 'More stores and services started accepting it. (Demand +25)',
      d: {want: 25}
    },
    {
      text: '「もう終わった」という空気で売りが広がった。（買いたい人 -35）',
      textEn: 'People rushed to sell as a "this is over" mood spread. (Demand -35)',
      d: {want: -35}
    },
    {
      text: '市場に出回る量がぐっと減った。（少なさ +25）',
      textEn: 'Much less of it was available on the market. (Scarcity +25)',
      d: {scarce: 25}
    },
    {
      text: '新しい仕組みのライバルが登場し、関心が移った。（買いたい人 -25）',
      textEn: 'A newer rival appeared and drew attention away. (Demand -25)',
      d: {want: -25}
    },
    {
      text: '長期で持つ人が増え、売り物が少なくなった。（買いたい人 +15 / 少なさ +15）',
      textEn: 'More people held for the long term, leaving fewer sellers. (Demand +15 / Scarcity +15)',
      d: {want: 15, scarce: 15}
    }
  ];
  var item = 'stone';
  var slWant = document.getElementById('slWant');
  var slScarce = document.getElementById('slScarce');
  var valWant = document.getElementById('valWant');
  var valScarce = document.getElementById('valScarce');
  var sliders = [slWant, slScarce];
  var meterFill = document.getElementById('meterFill');
  var meterNum = document.getElementById('meterNum');
  var labMsg = document.getElementById('labMsg');
  var evtMsg = document.getElementById('evtMsg');
  var itemBtns = document.querySelectorAll('[data-item]');
  var lastEvent = -1;
  var evtPair = ['', ''];
  function clamp(v){ return Math.max(0, Math.min(100, v)); }
  function score(){
    // 希少さは買いたい人がいるときだけ値段を押し上げる。
    return Math.round(slWant.valueAsNumber * (0.7 + 0.3 * slScarce.valueAsNumber / 100));
  }
  function message(s){
    if (item === 'doodle' && slWant.valueAsNumber === 0) return L('世界に1枚しかなくても、買いたい人がいなければ値段は0のまま。珍しいだけでは価格はつかない。', 'Even if it is one of a kind, its price stays at 0 if nobody wants to buy it. Scarcity alone does not create a price.');
    if (slWant.valueAsNumber === 0) return L('買いたい人がいないと、珍しくても値段はつかない。', 'Even something scarce commands no price if nobody wants to buy it.');
    if (item === 'doodle' && s >= 50) return L('ただの落書きでも、欲しい人が集まれば高い値段がつく。サインや美術品と同じ仕組みだ。', 'Even a doodle can command a high price once people want it—just like an autograph or artwork.');
    if (item === 'stone' && s >= 70) return L('石ころにまで値段がついた。昔の貝や石のお金で起こっていたことと、同じことが起きている。', 'Even a stone got a price. The same thing that happened with old shell and stone money is happening.');
    if (s < 25) return L('ほとんど値段がつかない。ただのものとして扱われている。', 'Almost no price. It is treated as just a thing.');
    if (s < 60) return L('一部の人の間では、値段がつくようになってきた。', 'Among some people, it has started to carry a price.');
    return L('買いたい人が多く、高い値段がついている。', 'Many people want to buy it, so it commands a high price.');
  }
  function render(){
    var s = score();
    meterFill.style.width = s + '%';
    meterNum.textContent = s;
    if (valWant) valWant.textContent = slWant.value;
    if (valScarce) valScarce.textContent = slScarce.value;
    labMsg.textContent = message(s);
    sliders.forEach(function(sl){ window.updateRangeFill?.(sl); });
  }
  function setItem(name){
    item = name;
    var p = PRESETS[name];
    slWant.value = p.want; slScarce.value = p.scarce;
    evtMsg.textContent = ''; evtPair = ['', ''];
    itemBtns.forEach(function(b){ var on = b.getAttribute('data-item') === name; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    render();
  }
  sliders.forEach(function(sl){
    sl.addEventListener('input', function(){ evtMsg.textContent = ''; evtPair = ['', '']; render(); });
  });
  itemBtns.forEach(function(b){
    b.addEventListener('click', function(){ setItem(b.getAttribute('data-item')); });
  });
  document.getElementById('btnEvent').addEventListener('click', function(){
    var curWant = Number(slWant.value);
    var curScarce = Number(slScarce.value);
    var candidates = [];
    for (var idx = 0; idx < EVENTS.length; idx++) {
      var ev = EVENTS[idx].d;
      var nw = clamp(curWant + (ev.want || 0));
      var ns = clamp(curScarce + (ev.scarce || 0));
      if (nw !== curWant || ns !== curScarce) candidates.push(idx);
    }
    var pool = candidates.filter(function(idx){ return idx !== lastEvent; });
    if (pool.length === 0) pool = candidates;
    var i = pool[Math.floor(Math.random() * pool.length)];
    lastEvent = i;
    var d = EVENTS[i].d;
    if (d.want) slWant.value = clamp(curWant + d.want);
    if (d.scarce) slScarce.value = clamp(curScarce + d.scarce);
    evtPair = ['事件：' + EVENTS[i].text, 'Event: ' + EVENTS[i].textEn];
    evtMsg.textContent = L(evtPair[0], evtPair[1]);
    render();
  });
  document.addEventListener('langchange', function(){
    if (evtPair[0]) evtMsg.textContent = L(evtPair[0], evtPair[1]);
    render();
  });
  setItem('stone');
})();
