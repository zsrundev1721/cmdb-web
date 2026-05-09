import store from "@/store"

export default {
  install: function(Vue) {
    Vue.directive('permission', {
      inserted: function(el, binding) {
        var permissions = store.state.user_permissions
        var value = binding.value
        if (value && !permissions.includes(value)) {
          el.parentNode && el.parentNode.removeChild(el)
        }
      }
    })
  }
}
