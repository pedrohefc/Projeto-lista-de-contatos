import { useState } from 'react'
import * as S from './styles'
import { useDispatch } from 'react-redux'
import { remover, editar } from '../../store/reducers/contatos'
import ContatosModels from '../../models/Contato'

type Props = ContatosModels

const ContatoSalvo = ({ id, email, nome, telefone }: Props) => {
  const dispatch = useDispatch()
  const [editando, setEditando] = useState(false)
  const [novoNome, setNovoNome] = useState(nome)
  const [novoTelefone, setNovoTelefone] = useState(telefone)
  const [novoemail, setNovoEmail] = useState(email)

  const salvarEdicao = () => {
    dispatch(
      editar({ id, nome: novoNome, email: novoemail, telefone: novoTelefone })
    )

    setEditando(false)
  }

  return (
    <S.ContactCard>
      <S.ContactTitle>Contato {id}</S.ContactTitle>

      {editando ? (
        <>
          <S.Input
            maxLength={31}
            value={novoNome}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNovoNome(e.target.value)
            }
            placeholder="nome"
          />
          <S.Input
            value={novoTelefone}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNovoTelefone(Number(e.target.value))
            }
            placeholder="Telefone"
          />
          <S.Input
            maxLength={31}
            value={novoemail}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setNovoEmail(e.target.value)
            }
            placeholder="email"
          />
          <div>
            <S.Button onClick={salvarEdicao} type="button">
              Salvar
            </S.Button>
            <S.Button onClick={() => setEditando(false)} type="button">
              Cancelar
            </S.Button>
          </div>
        </>
      ) : (
        <>
          <S.ContactName>{nome}</S.ContactName>
          <S.EndMail>
            <p>Telefone: {telefone}</p>
            <p>Email: {email}</p>
          </S.EndMail>
          <div>
            <S.Button onClick={() => setEditando(true)} type="button">
              Editar
            </S.Button>
            <S.Button onClick={() => dispatch(remover(id))} type="button">
              Remover
            </S.Button>
          </div>
        </>
      )}
    </S.ContactCard>
  )
}

export default ContatoSalvo
