import { useContext } from 'react'
import { MunicipioContext } from '../context/MunicipioContext'

export function useMunicipios() {
  const { state, dispatch } = useContext(MunicipioContext)

  const buscar = async ({ nome, uf, regiao }) => {
    dispatch({ type: 'FETCH_START' })
    try {
      let data

      if (uf) {
        const res = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios`
        )
        if (!res.ok) throw new Error()
        data = await res.json()
        if (nome.trim()) {
          data = data.filter((m) =>
            m.nome.toLowerCase().includes(nome.trim().toLowerCase())
          )
        }
      } else {
        // A API do IBGE ignora o parâmetro ?nome= — busca tudo e filtra no cliente
        const res = await fetch(
          'https://servicodados.ibge.gov.br/api/v1/localidades/municipios'
        )
        if (!res.ok) throw new Error()
        data = await res.json()
        if (nome.trim()) {
          data = data.filter((m) =>
            m.nome.toLowerCase().includes(nome.trim().toLowerCase())
          )
        }
      }

      if (regiao) {
        data = data.filter(
          (m) => m.microrregiao?.mesorregiao?.UF?.regiao?.sigla === regiao
        )
      }

      if (data.length === 0) {
        dispatch({
          type: 'FETCH_ERROR',
          payload: 'Nenhum município encontrado para os filtros informados.',
        })
      } else {
        dispatch({ type: 'FETCH_SUCCESS', payload: data })
      }
    } catch {
      dispatch({
        type: 'FETCH_ERROR',
        payload: 'Erro ao conectar com a API do IBGE. Tente novamente.',
      })
    }
  }

  const selecionar = (municipio) =>
    dispatch({ type: 'SELECT_MUNICIPIO', payload: municipio })

  const limparSelecionado = () => dispatch({ type: 'CLEAR_SELECTED' })

  return { state, buscar, selecionar, limparSelecionado }
}
