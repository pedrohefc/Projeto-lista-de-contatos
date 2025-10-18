import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const ContactCard = styled.li`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 400px;
  height: 230px;
  margin-bottom: 16px;
  text-align: center;
  border-radius: 16px;
  background-color: ${variaveis.azul};
`
export const ContactTitle = styled.h2`
  font-size: 16px;
`

export const ContactName = styled.h3`
  font-size: 24px;
  margin: 4px 0;
  text-decoration: underline;
  text-decoration-color: ${variaveis.preto};
`

export const EndMail = styled.div`
  margin-bottom: 16px;
`
export const Button = styled.button`
  font-weight: bold;
  font-size: 12px;
  padding: 2px 4px;
  color: ${variaveis.preto};
  background-color: ${variaveis.creme};
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-right: 8px;
`
export const Input = styled.input`
  display: block;
  align-items: center;
  margin: 8px auto;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #f5f5dc;
  background-color: transparent;
  color: #f5f5dc;
  width: 150px;
`
