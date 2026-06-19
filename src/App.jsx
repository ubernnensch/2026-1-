import { BucketProvider } from './context/BucketContext'
import WorldMap from './components/Map/WorldMap'
import BucketList from './components/BucketList/BucketList'

function App() {
  return (
    <BucketProvider>
      <div style={{ display: 'flex' }}>
        <WorldMap />
        <BucketList />
      </div>
    </BucketProvider>
  )
}

export default App