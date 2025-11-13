<script setup>
import { ref, markRaw } from 'vue'

import { JsonForms } from '@jsonforms/vue'
import { vanillaRenderers } from '@jsonforms/vue-vanilla'

import TextInputControlRenderer from './TextInputControlRenderer.vue'
import { textInputControlTester } from './textInputControlTester'
import SelectControlRenderer from './SelectControlRenderer.vue'
import { selectControlTester } from './selectControlTester'
import DynamicSelectControlRenderer from './DynamicSelectControlRenderer.vue'
import { dynamicSelectControlTester } from './dynamicSelectControlTester'
import TextareaControlRenderer from './TextareaControlRenderer.vue'
import { textareaControlTester } from './textareaControlTester'
import DatetimeControlRenderer from './DatetimeControlRenderer.vue'
import { datetimeControlTester } from './datetimeControlTester'

const schema = ref({
  "type": "object",
  "properties": {
     

    // "select": {
    //   "type": "string",
    //   "title": "Select",
    //   "description": "",
    //   "enum": ["foo", "bar", "foobar"],
    //   "default": ""
    // },
    "select_dynamic": {
      "type": "string",
      "title": "Select Dynamic",
      "description": "",
      "format": "dynamic-select",
      "endpoint": "https://restcountries.com/v3.1/all?fields=name",
      "valueField": "name.common",
      "labelField": "name.common", 
      "default": ""
    },
    // "textarea": {
    //   "type": "string",
    //   "title": "Textarea",
    //   "format": "textarea",
    //   "default": ""
    // },
    // "input_text": {
    //   "type": "string",
    //   "title": "Input Text",
    //   "description": "",
    //   "default": "",
    //   "minLength": 1
    // },
    // "input_text_validation": {
    //   "type": "string",
    //   "title": "Input Text Validation",
    //   "description": "",
    //   "default": "",
    //   "pattern": "^[.]?[a-zA-Z0-9][a-zA-Z0-9-]*[a-zA-Z0-9]*\\.[a-zA-Z]{2,}$"
    // },
    // "input_number": {
    //   "type": "integer",
    //   "title": "Input Number",
    //   "description": "",
    //   "default": 180,
    //   "minimum": 1,
    //   "maximum": 31536000,
    //   "default": ""
    // },
    // "birth_date": {
    //   "type": "string",
    //   "title": "Input Date",
    //   "format": "date",
    //   "description": ""
    // },
    // "checkbox_boolean": {
    //   "type": "boolean",
    //   "title": "Checkbox Boolean",
    //   "description": ""
    // },
    // "checkbox": {
    //   "type": "array",
    //   "title": "Checkbox Boolean",
    //   "description": "Checkbox Boolean Description",
    //   "uniqueItems": true,
    //   "items": {
    //     "type": "string",
    //     "enum": ["Sports", "Music", "Reading", "Gaming"]
    //   }
    // },
    
    // "values": {
    //   "type": "array",
    //   "title": "Test Variations",
    //   "description": "Lista de variações do teste A/B com seus respectivos pesos",
    //   "minItems": 2,
    //   "maxItems": 10,
    //   "items": {
    //     "type": "object",
    //     "properties": {
    //       "value": {
    //         "type": "string",
    //         "title": "Variation Value",
    //         "description": "Identificador único da variação",
    //         "minLength": 1,
    //         "maxLength": 50,
    //         "pattern": "^[a-zA-Z0-9_-]+$"
    //       },
    //       "weight": {
    //         "type": "integer",
    //         "title": "Weight",
    //         "description": "Peso da variação (maior peso = maior probabilidade)",
    //         "minimum": 1,
    //         "maximum": 100
    //       }
    //     },
    //     "required": [
    //       "value",
    //       "weight"
    //     ]
    //   }
    // }
  }
})



const data = ref({
  // select: 'foo',
  // select_dynamic: '',
  // textarea: 'foo bar',
  // input_text: 'azion_cookie',
  // input_text_validation: '.azion.com',
  // input_number: 180,
  // birth_date: '',
  // checkbox_boolean: false,
  // checkbox: ['Reading', 'Music  ']
})

const customRenderers = [
  {
    tester: dynamicSelectControlTester,
    renderer: DynamicSelectControlRenderer
  },
  {
    tester: selectControlTester,
    renderer: SelectControlRenderer
  },
  {
    tester: textareaControlTester,
    renderer: TextareaControlRenderer
  },
  {
    tester: datetimeControlTester,
    renderer: DatetimeControlRenderer
  },
  {
    tester: textInputControlTester,
    renderer: TextInputControlRenderer
  }
]
const renderers = markRaw([
  ...vanillaRenderers,
  ...customRenderers
])

const onChange = (event) => {
  // sem custom renderd evento é disparado a cada input out
  // com custom renderer evento só é disparado no load do form
  data.value = event.data
}
</script>

<template>
  <div class="app">
    <h1>JsonForms Vue</h1>

    <JsonForms
      :data="data"
      :schema="schema"
      :renderers="renderers"
      @change="onChange"
    />
    
    <h2>Data:</h2>
    <pre>
      {{
        JSON.stringify(data, null, 2)
      }}
    </pre>
  </div>
</template>

<style>
.app {
  max-width: 768px;
  margin: 0 auto;
  padding: 20px;
}

pre {
  background: #f5f5f5;
  padding: 16px;
  border-radius: 4px;
  overflow-x: auto;
}

.vertical-layout {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>
