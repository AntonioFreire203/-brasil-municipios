import { useMunicipios } from '../hooks/useMunicipios'

export function MunicipioDetalhes() {
  const { state, limparSelecionado } = useMunicipios()
  const { selected } = state

  if (!selected) return null

  const uf = selected.microrregiao?.mesorregiao?.UF
  const regiao = uf?.regiao
  const mesorregiao = selected.microrregiao?.mesorregiao
  const microrregiao = selected.microrregiao

  return (
    <div className="detalhes-panel">
      <button
        className="btn-fechar"
        onClick={limparSelecionado}
        aria-label="Fechar detalhes"
      >
        ✕
      </button>
      <h2>{selected.nome}</h2>
      <dl className="detalhes-grid">
        <dt>Estado</dt>
        <dd>{uf ? `${uf.nome} (${uf.sigla})` : '—'}</dd>
        <dt>Região</dt>
        <dd>{regiao?.nome ?? '—'}</dd>
        <dt>Mesorregião</dt>
        <dd>{mesorregiao?.nome ?? '—'}</dd>
        <dt>Microrregião</dt>
        <dd>{microrregiao?.nome ?? '—'}</dd>
        <dt>Código IBGE</dt>
        <dd>{selected.id}</dd>
      </dl>
    </div>
  )
}
