var progressEl = null
var timer = null

function createProgressBar() {
  var div = document.createElement('div')
  div.id = 'route-progress'
  div.style.cssText = 'position:fixed;top:0;left:0;width:0;height:2px;background:#409EFF;z-index:9999;transition:width 0.2s ease'
  document.body.appendChild(div)
  return div
}

function start() {
  if (!progressEl) progressEl = createProgressBar()
  progressEl.style.width = '0'
  progressEl.style.opacity = '1'
  var step = 0
  timer = setInterval(function() {
    step += Math.random() * 10
    if (step > 90) step = 90
    if (progressEl) progressEl.style.width = step + '%'
  }, 300)
}

function done() {
  if (timer) clearInterval(timer)
  if (progressEl) {
    progressEl.style.width = '100%'
    setTimeout(function() {
      if (progressEl) {
        progressEl.style.opacity = '0'
        progressEl.style.width = '0'
      }
    }, 300)
  }
}

export default { start, done }
