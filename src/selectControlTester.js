import { rankWith, isEnumControl } from '@jsonforms/core'

console.log(`isEnumControl: `, isEnumControl)

// Tester que verifica se é um controle enum (select)
// com alta prioridade para garantir que seja usado antes do text input
export const selectControlTester = rankWith(
  10, // alta prioridade para ter precedência sobre o text input tester
  isEnumControl
)
