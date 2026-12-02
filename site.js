(function(){
"use strict";
var d=document;
function qs(s,r){return (r||d).querySelector(s)}
function qsa(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
var drawer=qs("#mob"),overlay=qs(".mob-overlay");
function setMenu(open){
  if(!drawer)return;
  drawer.classList.toggle("open",open);overlay.classList.toggle("open",open);
  d.documentElement.style.overflow=open?"hidden":"";
  var b=qs("[data-mobopen]");if(b)b.setAttribute("aria-expanded",open?"true":"false");
}
qsa("[data-mobopen]").forEach(function(b){b.addEventListener("click",function(){setMenu(true)})});
qsa("[data-mobclose]").forEach(function(b){b.addEventListener("click",function(){setMenu(false)})});
d.addEventListener("keydown",function(e){if(e.key==="Escape"){setMenu(false);qsa(".nav-links>li.open").forEach(function(l){l.classList.remove("open")})}});
window.addEventListener("resize",function(){if(window.innerWidth>960)setMenu(false)});
qsa("[data-drop]").forEach(function(b){
  b.addEventListener("click",function(){
    var li=b.parentNode,was=li.classList.contains("open");
    qsa(".nav-links>li.open").forEach(function(l){l.classList.remove("open");var x=qs("[data-drop]",l);if(x)x.setAttribute("aria-expanded","false")});
    if(!was){li.classList.add("open");b.setAttribute("aria-expanded","true")}
  });
});
d.addEventListener("click",function(e){if(!e.target.closest(".nav-links")){qsa(".nav-links>li.open").forEach(function(l){l.classList.remove("open")})}});
qsa(".faq-q").forEach(function(q){
  q.addEventListener("click",function(){
    var item=q.parentNode,panel=qs(".faq-a",item),open=item.classList.toggle("open");
    q.setAttribute("aria-expanded",open?"true":"false");
    panel.style.maxHeight=open?panel.scrollHeight+"px":"0px";
  });
});
window.addEventListener("resize",function(){qsa(".faq-item.open .faq-a").forEach(function(p){p.style.maxHeight=p.scrollHeight+"px"})});
})();
