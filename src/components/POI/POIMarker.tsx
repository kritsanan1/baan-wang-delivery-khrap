import { useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import type { PointOfInterest } from '@/types';
import { useMapStore } from '@/store/mapStore';

interface POIMarkerProps {
  poi: PointOfInterest;
  map: mapboxgl.Map;
}

export const POIMarker = ({ poi, map }: POIMarkerProps) => {
  const { setSelectedPOI } = useMapStore();

  useEffect(() => {
    const el = document.createElement('div');
    el.className = 'marker';
    el.style.backgroundImage = `url(/markers/${poi.category}.png)`;
    el.style.width = '32px';
    el.style.height = '32px';
    el.style.backgroundSize = 'cover';

    const marker = new mapboxgl.Marker(el)
      .setLngLat(poi.coordinates)
      .setPopup(
        new mapboxgl.Popup({ offset: 25 })
          .setHTML(`
            <h3 class="font-bold">${poi.name}</h3>
            <p>${poi.description}</p>
          `)
      )
      .addTo(map);

    marker.getElement().addEventListener('click', () => {
      setSelectedPOI(poi);
    });

    return () => {
      marker.remove();
    };
  }, [poi, map]);

  return null;
};