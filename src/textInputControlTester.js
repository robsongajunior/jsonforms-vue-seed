import { rankWith, isStringControl, isNumberControl, isIntegerControl, and, or } from '@jsonforms/core'

// Tester que verifica se é um controle de string, number ou integer
// com prioridade para usar nosso custom text input renderer
export const textInputControlTester = rankWith(
  2, // prioridade média para permitir que outros renderers mais específicos tenham precedência
  or(
    isStringControl,
    isNumberControl,
    isIntegerControl
  )
)
