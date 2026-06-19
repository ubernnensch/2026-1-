import { useBucketContext } from '../../context/BucketContext'
import BucketItem from './BucketItem'
import styles from './BucketList.module.css'

function BucketList() {
  const { bucketList } = useBucketContext()

  return (
    <aside className={styles.panel}>
      <h2 className={styles.title}>
        🗺️ 여행 버킷리스트
        <span className={styles.count}>{bucketList.length}개</span>
      </h2>

      {bucketList.length === 0 ? (
        <p className={styles.empty}>지도를 클릭해 나라를 추가하세요!</p>
      ) : (
        <ul className={styles.list}>
          {bucketList.map(item => (
            <BucketItem
              key={item.id}
              item={item}
            />
          ))}
        </ul>
      )}

      <div className={styles.summary}>
        <span>📍 방문 예정: {bucketList.filter(i => !i.visited).length}</span>
        <span>✅ 방문 완료: {bucketList.filter(i => i.visited).length}</span>
      </div>
    </aside>
  )
}

export default BucketList