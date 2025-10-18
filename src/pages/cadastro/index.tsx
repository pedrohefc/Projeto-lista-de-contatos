import { FormEvent, useState } from 'react'
import * as S from './styles'
import { useDispatch, useSelector } from 'react-redux'
import Contatos from '../../models/Contato'
import { RootReducer } from '../../store/'
import { cadastrar } from '../../store/reducers/contatos'
import { useNavigate } from 'react-router-dom'
import BotaoVoltar from '../../components/BotaoVoltar'

const Cadastro = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const contatos = useSelector((state: RootReducer) => state.contatos.itens)
  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')

  const cadastrarTarefa = (evento: FormEvent) => {
    evento.preventDefault()

    const novoId =
      contatos.length > 0 ? Math.max(...contatos.map((c) => c.id)) + 1 : 1

    const novoCadastro = new Contatos(novoId, nome, Number(telefone), email)
    dispatch(cadastrar(novoCadastro))
    navigate('/')
  }
  return (
    <S.CardListPages onSubmit={cadastrarTarefa}>
      <BotaoVoltar />
      <S.InputPages
        required
        maxLength={31}
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
        type="text"
        placeholder="Nome"
      />
      <S.InputPages
        required
        minLength={11}
        maxLength={31}
        value={telefone}
        onChange={(evento) => setTelefone(evento.target.value)}
        type="tel"
        placeholder="Telefone"
      />
      <S.InputPages
        required
        maxLength={31}
        value={email}
        onChange={(evento) => setEmail(evento.target.value)}
        type="email"
        placeholder="Email"
      />
      <S.botaoCanSal>
        <S.ButtonPages type="submit">Cadastrar</S.ButtonPages>
      </S.botaoCanSal>
    </S.CardListPages>
  )
}

export default Cadastro
