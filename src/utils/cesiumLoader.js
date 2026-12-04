let cesiumLoadPromise = null

/**
 * Cesium 只在进入三维业务页面时加载，避免登录页下载并解析大型运行库。
 */
export function loadCesium() {
  if (window.Cesium) return Promise.resolve(window.Cesium)
  if (cesiumLoadPromise) return cesiumLoadPromise

  cesiumLoadPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-cesium-widgets]')) {
      const stylesheet = document.createElement('link')
      stylesheet.rel = 'stylesheet'
      stylesheet.href = './@mapgis/Cesium/Widgets/widgets.css'
      stylesheet.dataset.cesiumWidgets = 'true'
      document.head.appendChild(stylesheet)
    }

    const existingScript = document.querySelector('script[data-cesium-runtime]')
    const script = existingScript || document.createElement('script')
    script.dataset.cesiumRuntime = 'true'
    script.src = './@mapgis/Cesium/Cesium.js'
    script.async = true
    script.onload = () => resolve(window.Cesium)
    script.onerror = () => {
      cesiumLoadPromise = null
      reject(new Error('Cesium 运行库加载失败'))
    }
    if (!existingScript) document.head.appendChild(script)
  })

  return cesiumLoadPromise
}
