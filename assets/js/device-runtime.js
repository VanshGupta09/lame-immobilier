(function () {
  var width = window.innerWidth || document.documentElement.clientWidth || 1200;
  var script = width <= 767 ? 'mobile.js' : width <= 1024 ? 'tablet.js' : 'desktop.js';
  document.write('<script src="/assets/js/' + script + '"><\/script>');
})();
