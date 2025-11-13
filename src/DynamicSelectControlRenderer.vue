<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import DynamicSelectComponent from './DynamicSelectComponent.vue'

const props = defineProps(rendererProps())
const { control, handleChange } = useJsonFormsControl(props)

// Use computed properties to make values reactive
const data = computed(() => control.value.data)
const errors = computed(() => control.value.errors)
const label = computed(() => control.value.label)
const description = computed(() => control.value.description)
const path = computed(() => control.value.path)
const required = computed(() => control.value.required)
const schema = computed(() => control.value.schema)
const uischema = computed(() => control.value.uischema)

// Get form data for dependent selects
const formData = computed(() => {
  // Get the root data from JSONForms
  return props.jsonforms?.core?.data || {}
})

const computedPlaceholder = computed(() => {
  return uischema.value?.options?.placeholder || 
         schema.value?.placeholder ||
         'Select an option...'
})

const computedRequired = computed(() => {
  return required.value?.value || uischema.value?.options?.required || false
})

// HTTP service configuration from schema or uischema
const endpoint = computed(() => {
  return uischema.value?.options?.endpoint || 
         schema.value?.endpoint || 
         ''
})

const method = computed(() => {
  return uischema.value?.options?.method || 
         schema.value?.method || 
         'GET'
})

const headers = computed(() => {
  return uischema.value?.options?.headers || 
         schema.value?.headers || 
         {}
})

const valueField = computed(() => {
  return uischema.value?.options?.valueField || 
         schema.value?.valueField || 
         'value'
})

const labelField = computed(() => {
  return uischema.value?.options?.labelField || 
         schema.value?.labelField || 
         'label'
})

const transformData = computed(() => {
  return uischema.value?.options?.transformData || 
         schema.value?.transformData || 
         null
})


const onChange = (value) => {
  handleChange(path.value, value)
}

const onOptionsLoaded = (options) => {
  console.log(`Options loaded for ${path.value}:`, options)
}

const onLoading = (loading) => {
  console.log(`Loading state for ${path.value}:`, loading)
}

const onError = (error) => {
  console.error(`Error for ${path.value}:`, error)
}
</script>

<template>
  <div class="json-forms-dynamic-select-control">
    <DynamicSelectComponent
      :value="data"
      :label="label"
      :name="path"
      :description="description"
      :placeholder="computedPlaceholder"
      :required="computedRequired"
      :endpoint="endpoint"
      :method="method"
      :headers="headers"
      :value-field="valueField"
      :label-field="labelField"
      :transform-data="transformData"
      :form-data="formData"
      :errors="errors"
      @input="onChange"
      @options-loaded="onOptionsLoaded"
      @loading="onLoading"
      @error="onError"
    />
  </div>
</template>

<style scoped>
.json-forms-dynamic-select-control {
  margin-bottom: 16px;
}
</style>
