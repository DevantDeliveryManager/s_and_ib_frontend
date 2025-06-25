import React, { useEffect, useState } from 'react'
import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api'


function MapView(props: any) {
  const [center, setCenter] = useState({
    lat: 22.6081,
    lng: 88.3961,
  });

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: 'AIzaSyAK5ndKV1GKCjUrbpOE6d0zr3hLJfI29FE',
  })

  const containerStyle = {
    width: '100%',
    height: '70vh',
  }

  // const center = {
  //   lat: 22.6081,
  //   lng: 88.3961,
  // }

  const [map, setMap] = React.useState(null)

  const onLoad = React.useCallback((map: any) => {
    map.setOptions({
      mapTypeControlOptions: {
        position: window.google.maps.ControlPosition.TOP_LEFT,
      },
      zoomControlOptions: {
        position: window.google.maps.ControlPosition.RIGHT_CENTER,
      },
      fullscreenControlOptions: {
        position: window.google.maps.ControlPosition.TOP_RIGHT,
      },
      streetViewControlOptions: {
        position: window.google.maps.ControlPosition.LEFT_TOP,
      },
    })
    setMap(map)
  }, [])

  const onUnmount = React.useCallback(() => {
    setMap(null)
  }, [])

  useEffect(() => {
    setCenter({
      lat: props.lat,
      lng: props.lng,
    })
  }, [])


  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={18}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        zoomControl: true,
        mapTypeControl: true,
        scaleControl: true,
        streetViewControl: true,
        rotateControl: true,
        fullscreenControl: true,
        gestureHandling: 'greedy',
        disableDefaultUI: false,
      }}
    >
      {map && <Marker key={`${center.lat}-${center.lng}`} position={center} />}
    </GoogleMap>
  ) : (
    <></>
  )
}

export default React.memo(MapView)
