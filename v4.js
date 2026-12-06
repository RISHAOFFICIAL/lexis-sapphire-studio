// Lexis Sapphire Studio V4 homepage behavior. Branch studio-v4-redesign only.
document.documentElement.classList.add("js");

(function () {
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("mobile-nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { io.observe(el); });
})();

/* Seasonal falling snowflakes */
(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var layer=document.createElement('div');
  layer.className='snow-layer';
  layer.setAttribute('aria-hidden','true');
  var glyphs=['\u2744','\u2745','\u2746'];
  for (var i=0;i<28;i++){
    var s=document.createElement('span');
    s.className='snowflake';
    s.textContent=glyphs[i%3];
    s.style.left=(Math.random()*100)+'vw';
    s.style.fontSize=(10+Math.random()*14)+'px';
    s.style.animationDuration=(9+Math.random()*10)+'s';
    s.style.animationDelay=(-Math.random()*14)+'s';
    s.style.opacity=(0.5+Math.random()*0.45).toFixed(2);
    layer.appendChild(s);
  }
  document.body.appendChild(layer);
})();
