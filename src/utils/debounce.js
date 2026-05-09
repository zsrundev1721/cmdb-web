var timers = {}

export default {
  install: function(Vue) {
    Vue.directive('debounce', {
      bind: function(el, binding) {
        var delay = parseInt(binding.arg) || 300
        var handler = binding.value
        var uid = '_debounce_' + Date.now() + Math.random()
        el.dataset.debounceUid = uid
        el.addEventListener('input', function(e) {
          if (timers[uid]) clearTimeout(timers[uid])
          timers[uid] = setTimeout(function() {
            handler(e)
          }, delay)
        })
      },
      unbind: function(el) {
        var uid = el.dataset.debounceUid
        if (uid && timers[uid]) clearTimeout(timers[uid])
      }
    })
  }
}
