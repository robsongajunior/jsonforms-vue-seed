import { rankWith, isStringControl, formatIs, and } from '@jsonforms/core'

// Tester que verifica se é um controle de string com format "textarea"
// com prioridade alta para garantir que seja usado em vez do text input
export const textareaControlTester = rankWith(
  10, // prioridade alta para ter precedência sobre o text input (prioridade 2)
  and(
    isStringControl,
    formatIs('textarea')
  )
)
