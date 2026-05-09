export default {
  install: function(Vue) {
    Vue.directive('custom-loading', {
      bind: function(el, binding) {
        el.style.position = el.style.position || 'relative'
      },
      update: function(el, binding) {
        if (binding.value === binding.oldValue) return
        if (binding.value) {
          var mask = document.createElement('div')
          mask.className = 'custom-loading-mask'
          mask.innerHTML = '<div class="custom-loading-spinner"><i class="el-icon-loading"></i><p>' + (binding.arg || '加载中...') + '</p></div>'
          mask.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(255,255,255,0.7);display:flex;align-items:center;justify-content:center;z-index:999;flex-direction:column'
          mask.querySelector('.custom-loading-spinner').style.cssText = 'text-align:center;color:#409EFF;font-size:14px'
          mask.querySelector('.el-icon-loading').style.cssText = 'font-size:28px;margin-bottom:8px'
          el.__loadingMask = mask
          el.appendChild(mask)
        } else {
          if (el.__loadingMask) {
            el.removeChild(el.__loadingMask)
            el.__loadingMask = null
          }
        }
      },
      unbind: function(el) {
        if (el.__loadingMask) {
          el.removeChild(el.__loadingMask)
          el.__loadingMask = null
        }
      }
    })
  }
}
