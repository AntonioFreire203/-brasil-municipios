import { createContext, useReducer, useEffect } from 'react'

const initialState = {
  loading: false,
  results: [],
  error: null,
  filters: { nome: '', uf: '', regiao: '' },
  selected: null,
  estados: [],
  regioes: [],
}

function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return { ...state, loading: true, error: null, selected: null }
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, results: action.payload }
    case 'FETCH_ERROR':
      return { ...state, loading: false, error: action.payload, results: [] }
    case 'SET_FILTERS':
      return { ...state, filters: action.payload }
    case 'SELECT_MUNICIPIO':
      return { ...state, selected: action.payload }
    case 'CLEAR_SELECTED':
      return { ...state, selected: null }
    case 'SET_ESTADOS':
      return { ...state, estados: action.payload }
    case 'SET_REGIOES':
      return { ...state, regioes: action.payload }
    default:
      return state
  }
}

export const MunicipioContext = createContext()

export function MunicipioProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome')
      .then((r) => r.json())
      .then((data) => dispatch({ type: 'SET_ESTADOS', payload: data }))
      .catch(() => {})

    fetch('https://servicodados.ibge.gov.br/api/v1/localidades/regioes')
      .then((r) => r.json())
      .then((data) => dispatch({ type: 'SET_REGIOES', payload: data }))
      .catch(() => {})
  }, [])

  return (
    <MunicipioContext.Provider value={{ state, dispatch }}>
      {children}
    </MunicipioContext.Provider>
  )
}
