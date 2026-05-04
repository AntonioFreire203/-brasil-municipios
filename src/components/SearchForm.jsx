import { useForm } from 'react-hook-form'
import { useMunicipios } from '../hooks/useMunicipios'

export function SearchForm() {
  const { state, buscar } = useMunicipios()
  const { estados, regioes, loading } = state

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { nome: '', uf: '', regiao: '' } })

  return (
    <form className="search-form" onSubmit={handleSubmit(buscar)} noValidate>
      <div className="form-group">
        <label htmlFor="nome">Município *</label>
        <input
          id="nome"
          type="text"
          placeholder="Digite o nome do município"
          className={errors.nome ? 'input-error' : ''}
          {...register('nome', {
            required: 'O nome do município é obrigatório.',
            minLength: { value: 2, message: 'Digite ao menos 2 caracteres.' },
          })}
        />
        {errors.nome && (
          <span className="field-error">{errors.nome.message}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="uf">Estado (UF)</label>
          <select id="uf" {...register('uf')}>
            <option value="">Todos os estados</option>
            {estados.map((e) => (
              <option key={e.id} value={e.sigla}>
                {e.sigla} — {e.nome}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="regiao">Região</label>
          <select id="regiao" {...register('regiao')}>
            <option value="">Todas as regiões</option>
            {regioes.map((r) => (
              <option key={r.id} value={r.sigla}>
                {r.nome}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn-buscar" disabled={loading}>
        {loading ? 'Buscando...' : 'Buscar'}
      </button>
    </form>
  )
}
