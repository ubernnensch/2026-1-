import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet'
import { useBucketContext } from '../../context/BucketContext'
import { BUCKET_ACTIONS } from '../../reducers/bucketReducer'
import styles from './WorldMap.module.css'

function MapClickHandler() {
  const { dispatch } = useBucketContext()

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng

      fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
      )
        .then(res => res.json())
        .then(data => {
          const countryName = data.address?.country
          if (countryName) {
            dispatch({
              type: BUCKET_ACTIONS.ADD,
              payload: {
                id: Date.now(),
                name: countryName,
                lat,
                lng,
                visited: false,
                memo: '',
              }
            })
          }
        })
    },
  })
  return null
}

function WorldMap() {
  return (
    <div className={styles.mapWrapper}>
      <MapContainer center={[20, 0]} zoom={2} className={styles.map}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        />
        <MapClickHandler />
      </MapContainer>
    </div>
  )
}

export default WorldMap