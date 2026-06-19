import { useState } from 'react'
import { useBucketContext } from '../../context/BucketContext'
import { BUCKET_ACTIONS } from '../../reducers/bucketReducer'
import styles from './BucketList.module.css'

function BucketItem({ item }) {
  const { dispatch } = useBucketContext()
  const [isMemoOpen, setIsMemoOpen] = useState(false)
  const [memoInput, setMemoInput] = useState(item.memo)

  const handleDelete = () => {
    dispatch({ type: BUCKET_ACTIONS.DELETE, payload: item.id })
  }

  const handleToggleVisited = () => {
    dispatch({ type: BUCKET_ACTIONS.TOGGLE_VISITED, payload: item.id })
  }

  const handleMemoSave = () => {
    dispatch({
      type: BUCKET_ACTIONS.UPDATE_MEMO,
      payload: { id: item.id, memo: memoInput }
    })
    setIsMemoOpen(false)
  }

  const handleMemoCancel = () => {
    setMemoInput(item.memo)
    setIsMemoOpen(false)
  }

  return (
    <li className={`${styles.item} ${item.visited ? styles.visited : ''}`}>
      <div className={styles.itemHeader}>
        <span className={styles.flag}>🌍</span>
        <span className={styles.name}>{item.name}</span>
        <div className={styles.actions}>
          <button
            className={styles.memoBtn}
            onClick={() => setIsMemoOpen(prev => !prev)}
          >
            📝
          </button>
          <button
            className={styles.toggleBtn}
            onClick={handleToggleVisited}
          >
            {item.visited ? '✅' : '📍'}
          </button>
          <button
            className={styles.deleteBtn}
            onClick={handleDelete}
          >
            🗑️
          </button>
        </div>
      </div>

      {item.memo && !isMemoOpen && (
        <p className={styles.memoPreview}>{item.memo}</p>
      )}

      {isMemoOpen && (
        <div className={styles.memoArea}>
          <textarea
            className={styles.memoInput}
            value={memoInput}
            onChange={e => setMemoInput(e.target.value)}
            placeholder="이 나라에 대한 메모를 남겨보세요..."
            rows={3}
          />
          <div className={styles.memoActions}>
            <button className={styles.saveBtn} onClick={handleMemoSave}>
              저장
            </button>
            <button className={styles.cancelBtn} onClick={handleMemoCancel}>
              취소
            </button>
          </div>
        </div>
      )}
    </li>
  )
}

export default BucketItem