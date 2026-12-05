// Céu com poucas estrelas + estrelas cadentes raras.
// Para mais ou menos estrelas, mude o número abaixo.
(function () {
  var TOTAL = 60;

  var canvas = document.getElementById('stars-canvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var estrelas = [];

  function desenhar(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    estrelas.forEach(function (s) {
      var a = 0.3 + 0.7 * Math.abs(Math.sin(t * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(205,225,255,' + a + ')';
      ctx.fill();
    });
    if (!reduz) requestAnimationFrame(desenhar);
  }

  function ajustar() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    estrelas = Array.from({ length: TOTAL }, function () {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.3 + 0.3,
        speed: Math.random() * 0.008 + 0.002,
        phase: Math.random() * Math.PI * 2
      };
    });
    if (reduz) desenhar(0);
  }

  function estrelaCadente() {
    var el = document.createElement('div');
    el.className = 'shooting-star';
    el.style.left = Math.random() * window.innerWidth + 'px';
    el.style.top = Math.random() * window.innerHeight * 0.5 + 'px';
    var ang = Math.random() * 30 + 20;
    document.body.appendChild(el);
    el.animate([
      { opacity: 0, transform: 'rotate(' + ang + 'deg) translate(0, 0)' },
      { opacity: 1, transform: 'rotate(' + ang + 'deg) translate(-80px, 40px)' },
      { opacity: 0, transform: 'rotate(' + ang + 'deg) translate(-240px, 120px)' }
    ], { duration: 900, easing: 'ease-in' }).onfinish = function () { el.remove(); };
  }

  ajustar();
  if (!reduz) {
    requestAnimationFrame(desenhar);
    setInterval(estrelaCadente, 9000);
  }
  window.addEventListener('resize', ajustar);
})();
