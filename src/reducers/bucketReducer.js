export const BUCKET_ACTIONS = {
  ADD: 'ADD',
  DELETE: 'DELETE',
  TOGGLE_VISITED: 'TOGGLE_VISITED',
  UPDATE_MEMO: 'UPDATE_MEMO',
}

export const initialState = []

export function bucketReducer(state, action) {
  switch (action.type) {

    case BUCKET_ACTIONS.ADD: {
      const isDuplicate = state.some(item => item.name === action.payload.name)
      if (isDuplicate) return state

      return [...state, action.payload]
    }

    case BUCKET_ACTIONS.DELETE: {
      return state.filter(item => item.id !== action.payload)
    }

    case BUCKET_ACTIONS.TOGGLE_VISITED: {
      return state.map(item =>
        item.id === action.payload
          ? { ...item, visited: !item.visited }
          : item
      )
    }

    case BUCKET_ACTIONS.UPDATE_MEMO: {
      return state.map(item =>
        item.id === action.payload.id
          ? { ...item, memo: action.payload.memo }
          : item
      )
    }

    default:
      return state
  }
}