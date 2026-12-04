import mapboxgl from 'mapbox-gl';

export function configureMapbox() {
  mapboxgl.accessToken = process.env.VUE_APP_MAPBOX_TOKEN || '';
}
