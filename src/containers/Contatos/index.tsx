import { useSelector } from 'react-redux'
import ContatoSalvo from '../../components/ContactComponent'
import { CardList } from './styles'
import { RootReducer } from '../../store'

const Contatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)

  return (
    <>
      {itens.length > 0 ? (
        <CardList>
          {itens.map((i) => (
            <ContatoSalvo
              key={i.id}
              id={i.id}
              nome={i.nome}
              telefone={i.telefone}
              email={i.email}
            />
          ))}
        </CardList>
      ) : (
        <h1>Inicie uma nova lista de contatos!</h1>
      )}
    </>
  )
}

export default Contatos
