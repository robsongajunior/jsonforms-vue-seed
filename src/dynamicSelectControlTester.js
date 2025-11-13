import { rankWith, isStringControl, and, schemaMatches } from '@jsonforms/core'

// Tester que verifica se é um controle com endpoint configurado
// Verifica se o schema tem uma propriedade endpoint ou format dynamic-select
export const dynamicSelectControlTester = rankWith(
  15, // prioridade muito alta para ter precedência sobre outros select testers
  and(
    isStringControl,
    schemaMatches(schema => 
      // Verifica se tem endpoint ou é marcado como dynamic-select
      schema.endpoint || 
      schema.format === 'dynamic-select'
    )
  )
)
