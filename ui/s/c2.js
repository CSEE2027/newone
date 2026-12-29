document.addEventListener("DOMContentLoaded", function() {
 var b = document.querySelector(".dm b");
 if (b) b.textContent = "示意・丙款修正版";
});

if (document.getElementById("form")) {
 var ec = $("card-einv");
 ec.classList.remove("card");
 $("box2").closest(".card").appendChild(ec);
 ec.insertAdjacentHTML("afterbegin", '<p class="ask">這張是電子發票嗎？勾選才會加成</p>');
 $("item-total").insertAdjacentHTML("afterend", '<div class="bn" id="bn"></div>');
 var goInv = function() {
  var c = $("box2").closest(".card");
  window.scrollTo({
   top: c.getBoundingClientRect().top + window.scrollY - $("prog").offsetHeight - 26,
   behavior: "smooth"
  });
 };
 var _ck = check;
 check = function() {
  _ck();
  var on = $("einv-check").checked, need = EASY && !!task && CONF.tasks[task].multi;
  ec.classList.toggle("todo", need && !!ph2 && !on && bonusCount() > 0);
  $("bn").classList.toggle("on", need && !(on && ph2));
  if (need) {
   var no = $("lbl-p2").querySelector(".step-no");
   $("bn").innerHTML = "<b>有電子發票嗎？</b>" + esc(CONF.bonusName) + " 2 件以上，附上發票並<b>勾選</b>，點數 " + CONF.bonusRate + " 倍（2 件算 " + calcB(2, CONF.bonusRate) + " 點）。在第 " + (no ? no.textContent : "5") + ' 步，<button type="button" onclick="goInv()">現在去</button>';
  }
 };
}
