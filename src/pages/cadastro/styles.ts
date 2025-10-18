import { styled } from 'styled-components'
import variaveis from '../../styles/variaveis'

export const ButtonPages = styled.button`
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

export const CardListPages = styled.form`
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  padding: 16px;
  margin-top: 32px;
  width: 432px;
  height: 262px;
`
export const InputPages = styled.input`
  display: block;
  align-items: center;
  margin: 16px auto;
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #f5f5dc;
  background-color: transparent;
  color: #f5f5dc;
  width: 100%;
`
export const botaoCanSal = styled.div`
  text-align: center;
  margin-top: 32px;
`
