/**
 * 统一的 Cesium 3D Tiles 低带宽加载参数。
 *
 * 提高屏幕空间误差会优先保留较粗的瓦片，减少高精度瓦片请求；
 * 关闭预加载和移动中的无效请求，避免在有限带宽下下载不可见内容。
 */
export function createLowBandwidthTilesetOptions(url) {
  return {
    url,
    baseScreenSpaceError: 1024,
    maximumScreenSpaceError: 128,
    loadSiblings: false,
    immediatelyLoadDesiredLevelOfDetail: false,
    skipLevelOfDetail: true,
    skipLevels: 1,
    skipScreenSpaceErrorFactor: 16,
    cullWithChildrenBounds: true,
    cullRequestsWhileMoving: true,
    cullRequestsWhileMovingMultiplier: 10,
    preloadWhenHidden: false,
    preferLeaves: false,
    maximumMemoryUsage: 48,
    progressiveResolutionHeightFraction: 0.1,
    dynamicScreenSpaceErrorDensity: 0.9,
    dynamicScreenSpaceErrorFactor: 16,
    dynamicScreenSpaceError: true,
  };
}
