import { rankWith, isStringControl, formatIs, or, and } from '@jsonforms/core'

// Tester que verifica se é um controle de string com format relacionado a datetime
// com prioridade alta para garantir que seja usado em vez do text input
export const datetimeControlTester = rankWith(
  10, // prioridade alta para ter precedência sobre o text input (prioridade 2)
  and(
    isStringControl,
    or(
      formatIs('date-time'),
      formatIs('datetime'),
      formatIs('datetime-local'),
      formatIs('date'),
      formatIs('time')
    )
  )
)
