import { useMunicipios } from '../hooks/useMunicipios'

export function LoadingSpinner() {
  const { state } = useMunicipios()

  if (!state.loading) return null

  return (
    <div className="spinner-wrapper">
      <div className="spinner" />
      <span>Buscando municípios...</span>
    </div>
  )
}
