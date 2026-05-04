import { useMunicipios } from '../hooks/useMunicipios'

export function MunicipioCard({ municipio }) {
  const { selecionar } = useMunicipios()

  const uf = municipio.microrregiao?.mesorregiao?.UF
  const regiao = uf?.regiao
  const microrregiao = municipio.microrregiao

  const handleSelect = () => selecionar(municipio)

  return (
    <div
      className="municipio-card"
      role="button"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={(e) => e.key === 'Enter' && handleSelect()}
    >
      <h3 className="card-nome">{municipio.nome}</h3>
      <div className="card-info">
        <span className="badge">{uf?.sigla ?? '—'}</span>
        <span>{regiao?.nome ?? '—'}</span>
      </div>
      <p className="card-micro">{microrregiao?.nome ?? '—'}</p>
    </div>
  )
}
