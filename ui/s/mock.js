(function() {
 var CONF = {
  ok: true,
  tasks: {
   A: {
    name: "自備探險嘉",
    weekly: 10,
    points: 1,
    multi: true,
    needStore: true
   },
   B: {
    name: "旅遊自備小樣",
    weekly: 0,
    monthly: 2,
    points: 3,
    multi: false,
    needStore: false,
    needLodging: true,
    needProof: true,
    needSub: true
   },
   C: {
    name: "惜物再生",
    weekly: 3,
    points: 2,
    multi: false,
    needStore: false,
    needSub: true
   },
   D: {
    name: "減塑easy life 登錄",
    weekly: 0,
    points: 5,
    multi: false,
    needStore: false,
    once: true
   }
  },
  subtypes: {
   B1: "自備盥洗用品",
   B2: "自備水瓶",
   C1: "不用品交換",
   C2: "購買二手物",
   C3: "維修物品"
  },
  itemKinds: {
   cup: "環保杯",
   box: "餐盒",
   bag: "購物袋"
  },
  gifts: [ {
   item: "洗碗精一瓶",
   cost: 5,
   kind: "goods"
  }, {
   item: "50元禮券",
   cost: 8,
   kind: "code"
  }, {
   item: "100元禮券",
   cost: 15,
   kind: "code"
  } ],
  stampEnabled: true,
  stampCfg: {
   S1: {
    name: "買菜不塑",
    cat: "self",
    by: "storeType",
    types: [ "市場" ],
    open: [],
    icon: "bag",
    tip: "買菜自備購物袋",
    act: "神明愛地球・好袋來結緣",
    how: [ "自備購物袋或提籃到示範市場買菜，不索取一次用塑膠袋", "拍下自備袋與攤商一同入鏡的照片，掃攤位編號上傳", "審核通過後自動蓋上，不需另外領取" ]
   },
   S2: {
    name: "自備消費",
    cat: "self",
    by: "storeType",
    types: [ "夜市", "商圈" ],
    open: [],
    icon: "cup",
    tip: "消費自備容器",
    act: "自備食器easy購",
    how: [ "帶環保杯、餐盒或購物袋到合作夜市、商圈店家消費", "拍下自備容器與店家認證標章同時入鏡的照片", "掃標章上的店家編號上傳，審核通過後自動蓋上" ]
   },
   S3: {
    name: "敬神不留廢",
    cat: "event",
    by: "storeType",
    types: [ "宗教" ],
    open: [ 8, 9 ],
    icon: "flame",
    tip: "祭祀自備容器",
    act: "一杯解厄・福氣循環",
    how: [ "中元普渡期間到合作宮廟，自備容器承裝供品或飲品", "拍照後掃宮廟現場的立牌 QR 上傳", "限 8、9 月檔期內上傳，過期即不發放" ]
   },
   S4: {
    name: "活動不留廢",
    cat: "event",
    by: "storeType",
    types: [ "大型活動" ],
    open: [ 5, 7, 10 ],
    icon: "flag",
    tip: "活動自備餐具",
    act: "大型活動源頭減量",
    how: [ "參加本局主辦的大型活動時自備環保餐具或容器", "拍照後掃活動現場的減量立牌 QR 上傳", "限活動檔期內上傳，各場次結束即停發" ]
   },
   S5: {
    name: "出發前自備",
    cat: "self",
    by: "subtype",
    task: "B",
    subs: [ "B1" ],
    open: [],
    icon: "wash",
    tip: "住宿自備盥洗用品",
    act: "旅人分裝站",
    how: [ "入住本市旅宿時自備盥洗用品（牙刷、毛巾、沐浴用品等），不使用房內一次用小樣", "拍下自備小樣，最好與旅宿房間或櫃台一起入鏡", "填寫旅宿名稱並附上住宿證明，審核通過後自動蓋上" ]
   },
   S6: {
    name: "帶瓶旅行",
    cat: "self",
    by: "subtype",
    task: "B",
    subs: [ "B2" ],
    open: [],
    icon: "bottle",
    tip: "住宿自備水瓶",
    act: "旅人分裝站",
    how: [ "入住本市旅宿時自備水瓶，不使用房內瓶裝水", "拍下自備水瓶，最好與房內飲水設備一起入鏡", "填寫旅宿名稱並附上住宿證明，審核通過後自動蓋上" ]
   },
   S7: {
    name: "修得好用得久",
    cat: "reuse",
    by: "task",
    task: "C",
    open: [],
    icon: "tool",
    tip: "交換、二手或維修",
    act: "不用品再使用・維修示範點",
    how: [ "交換或捐出不用品、購買二手物，或把壞掉的東西修好", "拍下物品照片，維修類請盡量拍出修復後的樣子", "三種類型皆可取得，本市任一據點均可回報" ]
   }
  },
  milestones: [ {
   need: 3,
   item: "里程碑・環保購物袋",
   kind: "goods"
  }, {
   need: 5,
   item: "里程碑・50元電子券",
   kind: "code"
  }, {
   need: 8,
   item: "里程碑・年度全集禮",
   kind: "goods"
  } ],
  maxItems: 10,
  bonusRate: 1.5,
  bonusRound: "floor",
  bonusItems: [ "cup" ],
  bonusName: "環保杯",
  pushEnabled: false,
  consent: {
   VERSION: "2026-12-15",
   TITLE: "個人資料蒐集告知事項",
   LEAD: "開始之前，先說明資料怎麼用",
   INTRO: "這個活動要核發點數與戳印，會留下你的 LINE 名稱與照片。依個人資料保護法，我們必須在蒐集之前先告訴你下面這些事。只會問這一次。",
   ITEMS: [ {
    h: "一、蒐集機關",
    t: "嘉義市政府環境保護局（委託志欣環保工程有限公司執行）"
   }, {
    h: "二、蒐集目的",
    t: "辦理源頭減量宣導活動之參與登錄、點數與獎勵核發、活動成效統計，以及計畫考核報告編製。"
   }, {
    h: "三、蒐集的個人資料",
    list: [ "LINE 顯示名稱及帳號識別碼", "你上傳的照片", "居住地（縣市）", "參與紀錄：任務別、件數、時間、消費場域、點數與兌換紀錄" ]
   }, {
    h: "四、利用期間、對象與方式",
    t: "自你參與之日起至本計畫結束後 2 年止，限中華民國境內。利用對象為本局及受本局委託執行本計畫之單位；以電子檔儲存於本局指定之系統，供審核、統計與計畫考核使用。活動成效以統計數據呈現，不揭露個人身分。"
   }, {
    h: "五、你的權利",
    t: "依個人資料保護法第 3 條，你可以查詢、閱覽、複製、補充或更正你的資料，也可以請求停止蒐集處理利用或請求刪除。請在本官方帳號的聊天室告訴我們。"
   }, {
    h: "六、不提供的影響",
    t: "居住地可以選「不願提供」，不影響你參加活動或取得點數，只是該筆不計入居住地統計。LINE 名稱與照片是審核所必需，未提供就無法完成上傳。"
   } ],
   PHOTO_TITLE: "照片使用",
   PHOTO_MUST: "（必須擇一）",
   PHOTO_NOTE: "你上傳的照片，未來可能用在活動成果發表、新聞稿、社群貼文與印刷文宣。這件事要你單獨決定，所以另外問。",
   PHOTO_YES_B: "我同意",
   PHOTO_YES_T: "照片用於本活動及後續同類源頭減量宣導",
   PHOTO_NO_B: "我不同意",
   PHOTO_NO_T: "，照片只用於審核與統計",
   PHOTO_AFTER: "不同意不影響你參加活動與取得點數。之後想改變心意，隨時在聊天室告訴我們，我們會停止後續使用。",
   RESIDE_TITLE: "你住在哪裡？",
   RESIDE_NOTE: "只問這一次，之後上傳都不會再問。",
   RESIDE_WHY_H: "為什麼要問居住地？",
   RESIDE_WHY: "這個活動也希望吸引外地來嘉義的朋友，所以要知道參與的人有多少來自外縣市。不會用來核對戶籍，也不會對外公開個人答案，只做統計。",
   RESIDE_TOP: [ "嘉義市", "嘉義縣" ],
   RESIDE_OTHER: "其他縣市",
   RESIDE_NONE: "不願提供",
   RESIDE_HINT: "選了再挑縣市",
   RESIDE_LIST: [ "臺北市", "新北市", "桃園市", "臺中市", "臺南市", "高雄市", "基隆市", "新竹市", "新竹縣", "苗栗縣", "彰化縣", "南投縣", "雲林縣", "屏東縣", "宜蘭縣", "花蓮縣", "臺東縣", "澎湖縣", "金門縣", "連江縣" ],
   BACK_TITLE: "活動新增了一個欄位",
   BACK_NOTE: "你之前已經參加過了。這次多問一題居住地，並補上資料使用的說明。填完這一次就不會再問，點數與戳印都不受影響。"
  }
 };
 var SKIN = document.documentElement.getAttribute("data-skin") || "now";
 var KEY = "demo-" + SKIN, Q = new URLSearchParams(location.search);
 var NAMES = {
  a: "甲　色塊繪本",
  b: "乙　復古小視窗",
  c: "丙　四格漫畫",
  now: "現行版"
 };
 var PATH = {
  a: "../a/",
  b: "../b/",
  c: "../c/",
  now: "../now/"
 };
 var STORES = [ {
  code: "041",
  name: "ＯＯ夜市",
  type: "夜市"
 }, {
  code: "001",
  name: "ＯＯ市場",
  type: "市場"
 }, {
  code: "002",
  name: "ＯＯ黃昏市場",
  type: "市場"
 }, {
  code: "056",
  name: "ＯＯ豆花",
  type: "商圈"
 }, {
  code: "102",
  name: "ＯＯ宮",
  type: "宗教"
 }, {
  code: "120",
  name: "ＯＯ園遊會",
  type: "大型活動"
 } ];
 var DAY = "2027/04/12 星期一 ";
 function hm() {
  var d = new Date;
  return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2);
 }
 function fresh() {
  return {
   points: 9,
   used: 5,
   consent: Q.get("first") ? 0 : 1,
   wk: {
    A: 0,
    C: 0
   },
   mon: {
    B: 1
   },
   once: {
    D: "通過"
   },
   held: {
    S1: {
     date: "2027/03/28",
     sn: "115-0328-004",
     st: "ＯＯ市場",
     src: "場域類型「市場」",
     task: "自備探險嘉",
     items: "購物袋×2、餐盒×2"
    },
    S5: {
     date: "2027/03/21",
     sn: "115-0321-011",
     st: "ＯＯＯＯ飯店",
     src: "任務線「旅遊自備小樣」＋類型「自備盥洗用品」",
     task: "旅遊自備小樣",
     items: ""
    },
    S7: {
     date: "2027/04/06",
     sn: "115-0406-002",
     st: "",
     src: "任務線「惜物再生」通過即發",
     task: "惜物再生",
     items: ""
    }
   },
   recs: [ {
    time: DAY + "13:16",
    task: "旅遊自備小樣",
    sub: "自備水瓶",
    store: "ＯＯＯＯ飯店",
    items: "",
    status: "待審"
   }, {
    time: "2027/04/09 星期五 19:02",
    task: "自備探險嘉",
    sub: "",
    store: "ＯＯ豆花",
    items: "環保杯×1",
    status: "退件",
    reason: "照片未拍到店家認證標章，無法確認消費地點"
   }, {
    time: "2027/04/06 星期二 10:20",
    task: "惜物再生",
    sub: "維修物品",
    store: "",
    items: "",
    status: "通過",
    points: 2
   }, {
    time: "2027/03/28 星期日 09:41",
    task: "自備探險嘉",
    sub: "",
    store: "ＯＯ市場",
    items: "購物袋×2、餐盒×2",
    status: "通過",
    points: 4
   }, {
    time: "2027/03/21 星期日 21:08",
    task: "旅遊自備小樣",
    sub: "自備盥洗用品",
    store: "ＯＯＯＯ飯店",
    items: "",
    status: "通過",
    points: 3
   }, {
    time: "2027/03/15 星期一 12:30",
    task: "減塑easy life 登錄",
    sub: "",
    store: "",
    items: "",
    status: "通過",
    points: 5
   } ],
   cps: [ {
    code: "DEMO5A7K",
    item: "洗碗精一瓶",
    cost: 5,
    time: DAY + "14:10",
    status: "已兌換",
    kind: "goods"
   } ],
   left: {
    洗碗精一瓶: 238,
    "50元禮券": 480,
    "100元禮券": 160,
    "里程碑・環保購物袋": 150,
    "里程碑・50元電子券": 80,
    "里程碑・年度全集禮": 20
   },
   got: {}
  };
 }
 var S;
 try {
  S = JSON.parse(sessionStorage.getItem(KEY));
 } catch (e) {}
 if (!S || Q.get("first")) S = fresh();
 function keep() {
  try {
   sessionStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
 }
 function id() {
  var s = "", c = "ACDEFGHJKMNPQRTUVWXY34679";
  for (var i = 0; i < 4; i++) s += c[Math.floor(Math.random() * c.length)];
  return "DEMO" + s;
 }
 function me(slim) {
  var wk = {}, T = CONF.tasks;
  for (var t in T) {
   var once = !!T[t].once, done = once && !!S.once[t], w = S.wk[t] || 0, m = S.mon[t] || 0;
   wk[t] = {
    name: T[t].name,
    used: w,
    limit: T[t].weekly,
    monthUsed: m,
    monthLimit: T[t].monthly || 0,
    once,
    done,
    status: once ? S.once[t] || "" : "",
    full: once ? done : T[t].weekly > 0 && w >= T[t].weekly || T[t].monthly > 0 && m >= T[t].monthly
   };
  }
  var st = [], n = 0;
  for (var id in CONF.stampCfg) {
   var c = CONF.stampCfg[id], h = S.held[id];
   if (h) n++;
   h = h || {};
   st.push({
    code: id,
    name: c.name,
    cat: c.cat,
    act: c.act,
    how: c.how,
    icon: c.icon,
    tip: c.tip,
    got: !!S.held[id],
    date: h.date || "",
    serial: h.sn || "",
    store: h.st || "",
    src: h.src || "",
    fromTask: h.task || "",
    items: h.items || "",
    allYear: !c.open.length,
    months: c.open,
    openNow: !c.open.length
   });
  }
  var due = new Date(2027, 5, 11).getTime();
  return {
   ok: true,
   needConsent: !S.consent,
   returning: false,
   memberNo: "4F2A9C",
   points: S.points,
   level: "新手",
   passCount: 4,
   usedPoints: S.used,
   records: slim ? [] : S.recs,
   week: wk,
   rejectNotice: null,
   onceDone: {
    D: !!S.once.D
   },
   easyLife: S.once.D === "通過",
   stampEnabled: true,
   stampYear: 116,
   stamps: st,
   stampCount: n,
   milestones: slim ? [] : CONF.milestones.map(function(m) {
    var L = S.left[m.item], c = !!S.got[m.need];
    return {
     need: m.need,
     item: m.item,
     kind: m.kind,
     left: L,
     soldOut: false,
     reached: n >= m.need,
     claimed: c,
     canClaim: n >= m.need && !c,
     shortBy: Math.max(0, m.need - n)
    };
   }),
   coupons: slim ? [] : S.cps.map(function(c) {
    return Object.assign({
     retTime: "",
     issuedTime: "",
     due: "6/11",
     dueT: due,
     reason: ""
    }, c);
   }),
   pickups: [ {
    t: new Date(2027, 4, 8).getTime(),
    when: "5/08（六） 09:00–11:00",
    place: "ＯＯ市場"
   }, {
    t: new Date(2027, 4, 22).getTime(),
    when: "5/22（六） 09:00–11:00",
    place: "ＯＯ市場"
   } ],
   gifts: slim ? [] : CONF.gifts.map(function(g) {
    return {
     item: g.item,
     cost: g.cost,
     kind: g.kind,
     left: S.left[g.item],
     soldOut: false
    };
   })
  };
 }
 function stampFor(b) {
  var ty = (STORES.filter(function(s) {
   return s.code === b.storeCode;
  })[0] || {}).type;
  for (var id in CONF.stampCfg) {
   var c = CONF.stampCfg[id];
   var ok = c.by === "storeType" ? ty && c.types.indexOf(ty) >= 0 : c.by === "subtype" ? b.task === c.task && c.subs.indexOf(b.subtype) >= 0 : b.task === c.task;
   if (ok) return {
    code: id,
    name: c.name,
    cat: c.cat,
    ok: !c.open.length && !S.held[id]
   };
  }
  return null;
 }
 var ACT = {
  boot: function() {
   return {
    ok: true,
    config: CONF,
    stores: STORES,
    me: me(true)
   };
  },
  myRecords: function() {
   return me(false);
  },
  consent: function() {
   S.consent = 1;
   return {
    ok: true
   };
  },
  submit: function(b) {
   var c = CONF.tasks[b.task], pts = c.points, it = "";
   if (b.storeCode && !STORES.some(function(s) {
    return s.code === b.storeCode;
   })) return {
    ok: false,
    error: "查無此店家編號，請確認後再試，或留空直接送出"
   };
   if (c.multi) {
    var cup = b.items.cup || 0, other = (b.items.box || 0) + (b.items.bag || 0);
    pts = other + (b.eInvoice && b.photoProof ? Math.floor(cup * 1.5) : cup);
    it = Object.keys(CONF.itemKinds).filter(function(k) {
     return b.items[k];
    }).map(function(k) {
     return CONF.itemKinds[k] + "×" + b.items[k];
    }).join("、");
   }
   if (c.weekly) S.wk[b.task] = (S.wk[b.task] || 0) + 1;
   if (c.monthly) S.mon[b.task] = (S.mon[b.task] || 0) + 1;
   if (c.once) S.once[b.task] = "待審";
   S.recs.unshift({
    time: DAY + hm(),
    task: c.name,
    sub: CONF.subtypes[b.subtype] || "",
    store: b.lodging || (STORES.filter(function(s) {
     return s.code === b.storeCode;
    })[0] || {}).name || "",
    items: it,
    status: "待審"
   });
   return {
    ok: true,
    serial: "示意-0001",
    status: "待審",
    points: pts,
    stamp: stampFor(b),
    msg: "上傳成功，待審核通過後即可獲得 " + pts + " 點"
   };
  },
  issueCode: function(b) {
   var g = CONF.gifts.filter(function(x) {
    return x.item === b.item;
   })[0];
   if (S.points < g.cost) return {
    ok: false,
    error: "點數不足（目前 " + S.points + " 點）"
   };
   S.points -= g.cost;
   S.used += g.cost;
   S.left[g.item]--;
   var c = {
    code: id(),
    item: g.item,
    cost: g.cost,
    time: DAY + hm(),
    status: "已兌換",
    kind: g.kind
   };
   S.cps.unshift(c);
   return {
    ok: true,
    code: c.code,
    kind: g.kind,
    left: S.points
   };
  },
  claimMilestone: function(b) {
   var m = CONF.milestones.filter(function(x) {
    return x.need === b.need;
   })[0];
   S.got[m.need] = 1;
   S.left[m.item]--;
   var c = {
    code: id(),
    item: m.item,
    cost: 0,
    time: DAY + hm(),
    status: "已兌換",
    kind: m.kind
   };
   S.cps.unshift(c);
   return {
    ok: true,
    code: c.code,
    item: m.item,
    kind: m.kind
   };
  },
  markReturned: function(b) {
   S.cps.forEach(function(c) {
    if (c.code === b.code && c.status === "已兌換") c.status = "已回傳";
   });
   return {
    ok: true
   };
  }
 };
 var real = window.fetch;
 window.fetch = function(u, o) {
  if (String(u).indexOf("demo:") !== 0) return real.apply(window, arguments);
  var b = o && o.body ? JSON.parse(o.body) : null;
  return new Promise(function(ok) {
   setTimeout(function() {
    var r = b && ACT[b.action] ? ACT[b.action](b) : {
     ok: true
    };
    keep();
    ok({
     json: function() {
      return Promise.resolve(JSON.parse(JSON.stringify(r)));
     }
    });
   }, !b ? 0 : b.action === "submit" ? 1500 : b.action === "markReturned" ? 200 : 450);
  });
 };
 window.liff = {
  init: function() {
   return Promise.resolve();
  },
  isLoggedIn: function() {
   return true;
  },
  isInClient: function() {
   return false;
  },
  login: function() {},
  closeWindow: function() {},
  getProfile: function() {
   return Promise.resolve({
    userId: "demo",
    displayName: "LINE 名稱",
    pictureUrl: "../s/img/user.svg"
   });
  },
  getIDToken: function() {
   return "";
  },
  getAccessToken: function() {
   return "";
  }
 };
 window.demoLine = function() {
  alert("這是示意網頁，不會真的打開 LINE。\n\n正式版這裡會打開官方帳號的聊天室。");
 };
 var css = ".dm{box-sizing:border-box;display:flex;margin:var(--dm,-16px -14px 14px);align-items:center;gap:8px;padding:7px 12px;background:#2B2B2B;color:#fff;font:500 13px/1.45 -apple-system,'Noto Sans TC',sans-serif}" + ".dm b{font-weight:700}.dm span{flex:1;min-width:0}.dm button{flex:none;min-height:34px;padding:0 13px;border:1px solid #fff;border-radius:99px;background:none;color:#fff;font:700 13px -apple-system,'Noto Sans TC',sans-serif;cursor:pointer}" + ".dm-s{position:fixed;inset:0;z-index:200;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,.5)}.dm-s div{box-sizing:border-box;width:100%;max-width:520px;padding:18px 16px 24px;border-radius:18px 18px 0 0;background:#fff;color:#222;font:16px/1.6 -apple-system,'Noto Sans TC',sans-serif}" + ".dm-s a,.dm-s button{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;min-height:50px;margin-top:9px;border:1.5px solid #bbb;border-radius:12px;background:#fff;color:#222;font:700 16px -apple-system,'Noto Sans TC',sans-serif;text-decoration:none;cursor:pointer}.dm-s a.on{border-color:#226699;background:#EAF2F8;color:#226699}.dm-s button{border:0;color:#666}" + ".dm-p{display:block;width:100%;min-height:44px;margin-top:6px;border:0;background:none;color:inherit;opacity:.8;font:500 14px -apple-system,'Noto Sans TC',sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}";
 document.head.appendChild(document.createElement("style")).textContent = css;
 window.demoMenu = function() {
  var d = document.createElement("div");
  d.className = "dm-s";
  d.onclick = function(e) {
   if (e.target === d) d.remove();
  };
  d.innerHTML = '<div><b>換一款看看</b><br><span style="font-size:14px;color:#555">點數、獎品、份數都還沒定案，只是示意。</span>' + [ "now", "a", "b", "c" ].map(function(k) {
   return '<a href="' + PATH[k] + 'index.html"' + (k === SKIN ? ' class="on"' : "") + ">" + NAMES[k] + "</a>";
  }).join("") + '<button type="button" id="dm-r">從頭再試一次（清掉剛才試的紀錄）</button></div>';
  document.body.appendChild(d);
  document.getElementById("dm-r").onclick = function() {
   try {
    sessionStorage.removeItem(KEY);
   } catch (e) {}
   location.href = "index.html";
  };
 };
 document.addEventListener("DOMContentLoaded", function() {
  var b = document.createElement("div");
  b.className = "dm";
  b.innerHTML = "<span><b>示意・" + NAMES[SKIN].replace(/　.*/, "") + (SKIN === "now" ? "" : "款") + '</b>　資料是假的，照片不會傳出去</span><button type="button" onclick="demoMenu()">換一款</button>';
  document.body.insertBefore(b, document.body.firstChild);
  [ 1, 2 ].forEach(function(n) {
   var box = document.getElementById("box" + n);
   if (!box) return;
   var p = document.createElement("button");
   p.type = "button";
   p.className = "dm-p";
   p.textContent = "不想選照片？用示意照片試";
   p.onclick = function() {
    window.demoPhoto(n);
   };
   box.parentNode.insertBefore(p, box.nextSibling);
  });
 });
})();

function demoPhoto(n) {
 var u = "../s/sample" + n + ".jpg";
 if (n === 1) {
  ph1 = u;
  showImg("box1", "in1", u);
 } else {
  ph2 = u;
  showImg("box2", "in2", u);
 }
 check();
}
