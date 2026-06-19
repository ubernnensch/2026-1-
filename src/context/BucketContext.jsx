import { createContext, useContext, useReducer, useEffect } from 'react'
import { bucketReducer, initialState } from '../reducers/bucketReducer'

const BucketContext = createContext()

// localStorage에서 초기 데이터 불러오기
function getInitialState() {
  const saved = localStorage.getItem('bucketList')
  return saved ? JSON.parse(saved) : initialState
}

export function BucketProvider({ children }) {
  const [bucketList, dispatch] = useReducer(bucketReducer, getInitialState())

  // bucketList가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem('bucketList', JSON.stringify(bucketList))
  }, [bucketList])

  return (
    <BucketContext.Provider value={{ bucketList, dispatch }}>
      {children}
    </BucketContext.Provider>
  )
}

export function useBucketContext() {
  return useContext(BucketContext)
}