import { rankWith, scopeEndsWith, and, isIntegerControl } from '@jsonforms/core'

// Tester que verifica se é um controle integer com escopo que termina em 'rating'
export const ratingControlTester = rankWith(
  3, // prioridade alta para sobrescrever o renderer padrão
  and(
    isIntegerControl,
    scopeEndsWith('rating')
  )
)

// Versão alternativa: tester que verifica por propriedade customizada no schema
export const ratingControlTesterByProperty = rankWith(
  3,
  (uischema, schema, context) => {
    return isIntegerControl(uischema, schema, context) && 
           schema.properties?.rating?.format === 'rating'
  }
)