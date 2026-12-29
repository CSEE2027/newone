var SK = document.documentElement.getAttribute("data-skin"), DIR = "../s/img/";

function art(n, plain) {
 var e = /^(soap|tick)$/.test(n) ? ".svg" : ".webp";
 return '<img class="ar ar-' + n + '" src="' + DIR + n + (SK === "c" && !plain ? "_s" : "") + e + '" alt="">';
}

var TASK_ART = {
 A: SK === "c" ? [ "box", "cup", "bag" ] : [ "cup" ],
 B: [ "case" ],
 C: SK === "c" ? [ "reuse", "fix" ] : [ "fix" ],
 D: [ "phone" ]
};

var STAMP_ART = {
 bag: "bag",
 cup: "cup",
 tool: "fix",
 wash: "wash",
 bottle: "bottle"
};

function giftArt(item, plain) {
 return art(/購物袋/.test(item) ? "bag" : /券/.test(item) ? "tick" : /全集禮/.test(item) ? "gift" : "soap", plain);
}

if (document.getElementById("form")) {
 var _rt = renderTasks;
 renderTasks = function() {
  _rt();
  Object.keys(CONF.tasks).forEach(function(k, i) {
   var d = $("tasks").children[i];
   d.classList.add("t-" + k);
   d.querySelector(".em").outerHTML = '<span class="em">' + (TASK_ART[k] || []).map(function(n) {
    return art(n);
   }).join("") + "</span>";
   if (SK === "b") {
    var l = d.querySelector(".lim2"), m = l.textContent.match(/^(本[週月]) (.*次)$/);
    if (m) l.innerHTML = "<i>" + m[1] + "</i>" + m[2];
   }
  });
 };
 var _ri = renderItems;
 renderItems = function() {
  _ri();
  Object.keys(CONF.itemKinds).forEach(function(k, i) {
   var d = $("items").children[i];
   d.classList.add("i-" + k);
   d.insertAdjacentHTML("afterbegin", '<span class="im">' + art(k) + "</span>");
  });
  updTotal();
 };
 var _ut = updTotal;
 updTotal = function() {
  _ut();
  [].forEach.call($("items").children, function(d, i) {
   d.classList.toggle("zero", !counts[Object.keys(CONF.itemKinds)[i]]);
  });
  var t = $("item-total"), p = !t.querySelector("span");
  t.classList.toggle("plain", p);
  if (SK === "c" && p) t.innerHTML = t.textContent.replace("・", "<br>");
 };
 var _rs = renderSubs;
 renderSubs = function(t) {
  _rs(t);
  [].forEach.call($("subs").querySelectorAll(".ic"), function(e, i) {
   e.outerHTML = '<span class="ic">' + art([ "wash", "bottle" ][i]) + "</span>";
  });
 };
 var _ps = refreshPreStamp;
 refreshPreStamp = function() {
  _ps();
  var w = document.querySelector("#pre-txt .why");
  if (w) w.innerHTML = w.innerHTML.replace("・你的第", "<br>你的第");
 };
 preSeal = function(n, cat) {
  return '<span class="q q-' + cat + '" role="img" aria-label="' + (cat === "lock" ? "這次沒有戳印" : esc(n) + "戳印，審核通過後取得") + '">?</span>';
 };
 var _rp = renderProg;
 renderProg = function() {
  _rp();
  var n = $("prog-b").children, k = $("prog-b").querySelectorAll(".on").length;
  $("prog").classList.toggle("idle", !n.length);
  $("prog").classList.toggle("all", n.length > 0 && k === n.length);
 };
 var ft = document.createElement("div");
 ft.className = "foot";
 $("form").appendChild(ft);
 [ "sendfail", "send", "sendbar", "sendwarn" ].forEach(function(i) {
  ft.appendChild($(i));
 });
 ft.appendChild(document.querySelector("#form>.btn.sub2"));
 [ [ "in1", "cam" ], [ "in2", "bill" ] ].forEach(function(x) {
  $(x[0]).querySelector(".ic").innerHTML = '<img src="' + DIR + x[1] + '.svg" alt="" width="52" height="52">';
 });
 document.querySelector("#done .tick").innerHTML = art("hi", true);
}

if (document.getElementById("recs")) {
 var bi = document.createElement("div"), bk = $("card-stamp");
 bi.className = "bk-in";
 bk.insertBefore(bi, bk.firstChild);
 while (bi.nextElementSibling.id !== "stamp-next") bi.appendChild(bi.nextElementSibling);
 dotIcon = function(st) {
  var n = STAMP_ART[st.icon];
  return n ? art(n, true) : "<b>" + esc(st.name.charAt(0)) + "</b>";
 };
 sealHold = function(st, size) {
  return '<span class="seal lock q q-' + (st.cat === "self" ? "self" : "other") + '"' + (size ? ' style="width:' + size + "px;height:" + size + "px;font-size:" + Math.round(size * .5) + 'px"' : "") + ' role="img" aria-label="' + esc(st.name) + '戳印，尚未取得">?</span>';
 };
 var _rst = renderStamps;
 renderStamps = function(d) {
  _rst(d);
  [].forEach.call($("stamp-grid").querySelectorAll(".st"), function(e, i) {
   e.classList.add(STAMPS[i].cat === "self" ? "c-self" : "c-other");
   var s = e.querySelector(".seal"), w = document.createElement("span");
   w.className = "sw";
   s.replaceWith(w);
   w.appendChild(s);
  });
  var m = $("stamp-grid").querySelector(".st-more .ph");
  m.innerHTML = '<span class="pl" aria-hidden="true">＋</span>';
  var x = $("stamp-next");
  if (x.classList.contains("due")) {
   x.innerHTML = x.innerHTML.replace("枚了，", "枚了，<br>");
   x.insertAdjacentHTML("afterbegin", art("bag"));
  }
  $("stamp-of").parentNode.nextElementSibling.style.setProperty("--n", STAMPS.length);
  $("stamp-bar").parentNode.style.setProperty("--got", d.stampCount);
  var nx = MS.filter(function(k) {
   return d.stampCount < k.need;
  })[0];
  $("bk-bar").parentNode.style.setProperty("--n", nx ? nx.need : 1);
 };
 var _rm = renderMs;
 renderMs = function(g) {
  _rm(g);
  [].forEach.call($("ms-list").querySelectorAll(".ms"), function(e, i) {
   e.querySelector(".lv").insertAdjacentHTML("afterend", '<span class="mi">' + giftArt(MS[i].item) + "</span>");
   var t = e.querySelector(".t");
   t.innerHTML = t.innerHTML.replace("枚・", '枚<i class="dot">・</i><br class="br">');
  });
 };
 var _om = openMs;
 openMs = function(i) {
  _om(i);
  if (MS[i]) $("msp-ic").innerHTML = giftArt(MS[i].item);
 };
 var _ld = load;
 load = async function() {
  await _ld();
  [].forEach.call($("recs").querySelectorAll(".rec"), function(e) {
   var s = e.querySelector(".rst");
   if (!s) return;
   var k = s.classList.contains("s-wait") ? "wait" : s.classList.contains("s-rej") ? "rej" : "pass";
   e.classList.add("r-" + k);
   e.innerHTML = '<span class="av">' + art({
    wait: "think",
    rej: "oops",
    pass: "yay"
   }[k]) + '</span><div class="bb">' + e.innerHTML + "</div>";
  });
  if (SK === "c" && $("fold-i").parentNode !== $("recs").parentNode) $("recs").after($("fold-i"));
  [].forEach.call($("wk").children, function(e, i) {
   var t = e.innerHTML.split("<br>"), m = t[1].match(/(\d+) \/ (\d+)/), r = m ? m[1] / m[2] : /已完成/.test(t[1]) ? 1 : 0, k = "ABCD".charAt(i);
   e.classList.add("w-" + k);
   if (!r) e.classList.add("none");
   e.style.setProperty("--p", r);
   e.innerHTML = '<span class="wi">' + art(k === "C" ? "fix" : TASK_ART[k][k === "A" && SK === "c" ? 1 : 0]) + '</span><b class="wn">' + t[0] + '</b><i class="wb"></i><span class="wt">' + t[1] + "</span>";
  });
  [].forEach.call($("gifts").querySelectorAll(".gift"), function(e, i) {
   e.classList.add("g-" + i);
   e.insertAdjacentHTML("afterbegin", '<span class="gi">' + giftArt(GIFTS[i].item) + "</span>");
  });
 };
}
