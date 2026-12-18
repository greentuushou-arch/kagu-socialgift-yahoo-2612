// 家具のソムリエ ソーシャルギフト特集
(function () {
  'use strict';

  var ITEM_BASE = 'https://store.shopping.yahoo.co.jp/patie/';

  // 掲載商品は「ギフトで贈る」対応一覧(search.html?gift=1)の上から30点(2026/12/18)。
  // ティファール・象印・アラジンは価格を書かない(price なし)。ほかは税込価格
  var GROUPS = {
    'kaden': [
      { id: 't-fal-350', who: '毎日の一杯に', name: 'ティファール 電気ケトル ジャスティン ロック 1.2L' },
      { id: 't-fal-293', who: '温度にこだわる方に', name: 'ティファール 電気ケトル ジャスティン ロック コントロール 1.2L' },
      { id: 't-fal-439', who: '家族が多いお家に', name: 'ティファール 電気ケトル パフォーマ ロック 1.5L' },
      { id: 't-fal-119', who: 'コーヒー好きの方に', name: 'ティファール コーヒーメーカー メゾン' },
      { id: 't-fal-513', who: '揚げもの好きの方に', name: 'ティファール エアフライヤー ライト 6L' },
      { id: 'goods-01914', who: 'ふたり分をまとめて', name: 'レンジメート ワイド ウィズ スチーマー', price: 13200 },
      { id: 'goods-01144', who: '忙しい毎日の時短に', name: 'レンジメートプロ 電子レンジ調理器', price: 9900 }
    ],
    'pan': [
      { id: 't-fal-197', who: 'まとめてそろう', name: 'ティファール インジニオ・ネオ フレンチロースト 9点セット（ガス火専用）' },
      { id: 't-fal-344', who: 'やさしい色のキッチンに', name: 'ティファール インジニオ・ネオ フレーズグレー 9点セット（ガス火専用）' },
      { id: 't-fal-455', who: 'IHのお家にも', name: 'ティファール インジニオ・ネオ IHステンレス エモーション セット3＋マルチポット' },
      { id: 't-fal-508', who: '煮ものや炒めものに', name: 'ティファール インジニオ・ネオ IHチャコールグレー ウォックパン 26cm' },
      { id: 't-fal-504', who: '大きめが便利な方に', name: 'ティファール インジニオ・ネオ フレーズグレー フライパン 28cm（ガス火専用）' },
      { id: 't-fal-230', who: 'IHでもガスでも使える', name: 'ティファール IHチタン・エクセレンス モカ フライパン 28cm' },
      { id: 't-fal-300', who: 'ひとり分のおかずに', name: 'ティファール IHチタン・エクセレンス バニラベージュ フライパン 20cm' }
    ],
    'bath': [
      { id: 'ymj-01036', who: 'お風呂まるごと', name: 'tower マグネット風呂イス＆湯おけ セット', price: 6490 },
      { id: 'ymj-00971', who: '床に置かずに乾かせる', name: 'tower マグネット風呂イス', price: 4620 },
      { id: 'ymj-00727', who: 'ボトルを浮かせる', name: 'tower マグネットバスルームバスケット', price: 4510 },
      { id: 'ymj-01658', who: '片手でワンプッシュ', name: 'tower 下から出るマグネットディスペンサー（1個）', price: 2530 },
      { id: 'ymj-00659', who: '浴室の水滴をさっと', name: 'tower マグネット水切りワイパー', price: 2310 },
      { id: 'ymj-01064', who: '壁にぴたっと収納', name: 'tower マグネット手おけ', price: 1760 },
      { id: 'ymj-01596', who: '洗面台のすき間に', name: 'tower 洗面台横隙間トレー', price: 1760 },
      { id: 'ymj-01503', who: '洗面台の掃除に', name: 'tower 洗面排水口ゴミ受けネットホルダー', price: 1760 }
    ],
    'kurashi': [
      { id: 'ymj-01251', who: 'ゴミ箱を隠せる', name: 'tower 蓋付き目隠し分別ダストワゴン 3分別', price: 19800 },
      { id: 'ymj-01573', who: '家族の予定をひと目で', name: 'tower ウォールプリントスチールパネル L', price: 3850 },
      { id: 'ymj-01572', who: '玄関や小さな壁に', name: 'tower ウォールプリントスチールパネル S', price: 2200 },
      { id: 'ymj-00773', who: '茶葉やスパイスの保存に', name: 'tower スプーン付き密閉保存容器 2個セット', price: 2420 },
      { id: 'ymj-00804', who: '調味料をコンロのそばに', name: 'tower マグネット調味料ストッカー 2個セット', price: 1760 },
      { id: 'ymj-00679', who: 'リビングになじむ', name: 'tower ティッシュケース レギュラー', price: 1760 },
      { id: 'ymj-01023', who: '季節の品をしまう', name: 'tower 着物収納ボックス', price: 2420 },
      { id: 'disney-00071', who: 'おそろいで使える', name: 'ディズニー MPパーソナルボトル 350ml', price: 2050 }
    ]
  };

  // FVのスマホ内で流す会話
  var CHATS = [
    { to: 'ゆか', say: '新居おめでとう！<br>お祝いを贈らせてね', img: 't-fal-350', reply: 'わぁ、ほしかったやつ！' },
    { to: '田中先輩', say: 'ご結婚おめでとうございます！<br>おふたりの食卓に', img: 'goods-01914', reply: 'ありがとう！毎日使うね' },
    { to: 'けんた', say: '引っ越しおつかれ！<br>新しいお風呂で使って', img: 'ymj-01036', reply: '助かる！ちょうど探してた' }
  ];

  var TIMING = { typing: 900, gift: 900, reply: 1100, hold: 2800 };

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html) node.innerHTML = html;
    return node;
  }

  function yen(n) { return n.toLocaleString('ja-JP'); }

  function priceHtml(item) {
    if (!item.price) return '<p class="card__ask">価格は商品ページで</p>';
    return '<p class="card__price"><b>' + yen(item.price) + '</b>円' + (item.from ? '〜' : '') + '</p>';
  }

  function card(item) {
    var a = el('a', 'card reveal');
    a.href = ITEM_BASE + item.id + '.html';
    a.innerHTML =
      '<div class="card__img"><img src="images/' + item.id + '.jpg" alt="' + item.name + '" width="640" height="640" loading="lazy"></div>' +
      '<p class="card__who">' + item.who + '</p>' +
      '<p class="card__name">' + item.name + '</p>' +
      priceHtml(item);
    return a;
  }

  function render(id, items) {
    var grid = document.getElementById(id);
    var hasOdd = items.length % 2 === 1; // 奇数のときは先頭を横長にして最後の1点が余らないように
    items.forEach(function (item, i) {
      var node = card(item);
      if (hasOdd && i === 0) node.classList.add('card--wide');
      grid.appendChild(node);
    });
  }

  function giftBubble(c) {
    return el('div', 'msg-gift',
      '<img src="images/' + c.img + '.jpg" alt="">' +
      '<p>ギフトのお届け先は？</p><span>住所を入力する</span>');
  }

  function startChat() {
    var chat = document.getElementById('chat');
    var name = document.getElementById('chatName');
    if (!chat) return;
    var index = 0;

    if (reduceMotion) {
      chat.appendChild(el('div', 'msg msg-me', CHATS[0].say));
      chat.appendChild(giftBubble(CHATS[0]));
      chat.appendChild(el('div', 'msg msg-you', CHATS[0].reply));
      return;
    }

    function play() {
      var c = CHATS[index];
      index = (index + 1) % CHATS.length;
      chat.innerHTML = '';
      name.textContent = c.to;
      var typing = el('div', 'typing', '<i></i><i></i><i></i>');
      chat.appendChild(typing);
      setTimeout(function () {
        chat.removeChild(typing);
        chat.appendChild(el('div', 'msg msg-me', c.say));
      }, TIMING.typing);
      setTimeout(function () { chat.appendChild(giftBubble(c)); }, TIMING.typing + TIMING.gift);
      setTimeout(function () { chat.appendChild(el('div', 'msg msg-you', c.reply)); },
        TIMING.typing + TIMING.gift + TIMING.reply);
      setTimeout(play, TIMING.typing + TIMING.gift + TIMING.reply + TIMING.hold);
    }
    play();
  }

  function startReveal() {
    var nodes = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function startFloatCta() {
    var cta = document.getElementById('floatCta');
    var fv = document.querySelector('.fv');
    var foot = document.querySelector('.foot');
    function update() {
      var pastFv = window.scrollY > fv.offsetTop + fv.offsetHeight * 0.5;
      var atFoot = foot.getBoundingClientRect().top < window.innerHeight;
      cta.classList.toggle('show', pastFv && !atFoot);
    }
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  Object.keys(GROUPS).forEach(function (key) { render('grid-' + key, GROUPS[key]); });
  startChat();
  startReveal();
  startFloatCta();
})();
