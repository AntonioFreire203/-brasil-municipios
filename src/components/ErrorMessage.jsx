import { useMunicipios } from '../hooks/useMunicipios'

export function ErrorMessage() {
  const { state } = useMunicipios()

  if (!state.error) return null

  return <div className="error-banner">{state.error}</div>
}
