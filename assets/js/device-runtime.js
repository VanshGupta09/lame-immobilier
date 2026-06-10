(function () {
  var width = window.innerWidth || document.documentElement.clientWidth || 1200;
  var script = width <= 767 ? 'mobile.js' : width <= 1024 ? 'tablet.js' : 'desktop.js';
  var tag = document.createElement('script');
  tag.src = '/assets/js/' + script;
  tag.async = false;
  var current = document.currentScript;
  if (current && current.parentNode) {
    current.parentNode.insertBefore(tag, current.nextSibling);
  } else {
    document.head.appendChild(tag);
  }
})();
