
export function flyToPoint_ByIndex(map, geojson, index) {
    const feature = geojson.features[index]
    const lan = feature.geometry.coordinates[0]
    const lat = feature.geometry.coordinates[1]
    console.log(map);
    map.flyTo({
        center: [lan, lat],
        essential: true,
        zoom: 17,
        speed: 0.2,
    });
}