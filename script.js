/* 让 1440×900 的画板等比适配当前窗口宽度 */
(function(){
  var DESIGN_W = 1440, DESIGN_H = 900;

  function fit(){
    document.querySelectorAll('.stage-wrap').forEach(function(wrap){
      var stage = wrap.querySelector('.stage');
      if(!stage) return;
      var avail = wrap.clientWidth;
      var s = Math.min(1, avail / DESIGN_W);
      if (s < 0.2) s = Math.min(1, avail / DESIGN_W);
      stage.style.transform = 'scale(' + s + ')';
      wrap.style.height = (DESIGN_H * s) + 'px';
    });
  }

  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  document.addEventListener('DOMContentLoaded', fit);
  fit();
})();
