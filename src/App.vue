<template>
  <div class="app">
    <h1>JsonForms Vue</h1>
    
    <JsonForms
      :data="data"
      :schema="schema"
      :renderers="renderers"
      @change="onChange"
    />
    
    <h2>Dados atuais:</h2>
    <pre>
      {{
        JSON.stringify(data, null, 2)
      }}
    </pre>
  </div>
</template>

<script setup>
import { ref, markRaw } from 'vue'

import { JsonForms } from '@jsonforms/vue'
import { vanillaRenderers } from '@jsonforms/vue-vanilla'

import TextInputControlRenderer from './TextInputControlRenderer.vue'
import { textInputControlTester } from './textInputControlTester'
import SelectControlRenderer from './SelectControlRenderer.vue'
import { selectControlTester } from './selectControlTester'

const schema = ref({
  "type": "object",
  "properties": {
    "select_enum": {
      "type": "string",
      "enum": ["foo", "bar", "foobar"],
    },
    "cookie_name": {
      "type": "string",
      "title": "Cookie Name",
      "description": "Nome do cookie usado para armazenar a variação do teste A/B",
      "default": "azion_cookie",
      "minLength": 1
    },
    "header_name": {
      "type": "string",
      "title": "Header Name",
      "description": "Nome do header HTTP usado para identificar a variação",
      "default": "X-The-Head",
      "minLength": 1
    },
    "domain": {
      "type": "string",
      "title": "Domain",
      "description": "Domínio onde o cookie será válido (use '.' no início para subdomínios)",
      "default": ".azion.com",
      "pattern": "^[.]?[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\\.[a-zA-Z]{2,}$"
    },
    "max_age": {
      "type": "integer",
      "title": "Max Age (seconds)",
      "description": "Tempo de vida do cookie em segundos",
      "default": 180,
      "minimum": 1,
      "maximum": 31536000
    },
    "path": {
      "type": "string",
      "title": "Path",
      "description": "Caminho onde o cookie será válido",
      "default": "/",
      "pattern": "^/"
    },
    "values": {
      "type": "array",
      "title": "Test Variations",
      "description": "Lista de variações do teste A/B com seus respectivos pesos",
      "minItems": 2,
      "maxItems": 10,
      "items": {
        "type": "object",
        "properties": {
          "value": {
            "type": "string",
            "title": "Variation Value",
            "description": "Identificador único da variação",
            "minLength": 1,
            "maxLength": 50,
            "pattern": "^[a-zA-Z0-9_-]+$"
          },
          "weight": {
            "type": "integer",
            "title": "Weight",
            "description": "Peso da variação (maior peso = maior probabilidade)",
            "minimum": 1,
            "maximum": 100
          }
        },
        "required": [
          "value",
          "weight"
        ]
      }
    }
  },
  "required": [
    "cookie_name",
    "values"
  ]
})

const data = ref({
  select_enum: '',
  cookie_name: '',
  header_name: '',
  domain: '',
  max_age: '',
  path: '',
  values: []
})


const renderers = markRaw([
  ...vanillaRenderers,
  {
    tester: textInputControlTester,
    renderer: TextInputControlRenderer
  },
  {
    tester: selectControlTester,
    renderer: SelectControlRenderer
  }
])

const onChange = (event) => {
  // sem custom renderd evento é disparado a cada input out
  // com custom renderer evento só é disparado no load do form

  console.log('[  ] onChange', event)
  data.value = event.data
}
</script>

<style>
.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

pre {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 4px;
  overflow-x: auto;
}
</style>
