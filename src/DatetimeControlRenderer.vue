<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import DatetimeComponent from './DatetimeComponent.vue'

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

const computedPlaceholder = computed(() => {
  return uischema.value?.options?.placeholder || schema.value?.description || ''
})

const computedRequired = computed(() => {
  return required.value || uischema.value?.options?.required || false
})

const computedType = computed(() => {
  const format = schema.value?.format
  const uiType = uischema.value?.options?.type
  
  // Priority: UI schema type > schema format > default
  if (uiType && ['datetime-local', 'date', 'time'].includes(uiType)) {
    return uiType
  }
  
  switch (format) {
    case 'date':
      return 'date'
    case 'time':
      return 'time'
    case 'date-time':
    case 'datetime':
    case 'datetime-local':
      return 'datetime-local'
    default:
      return 'datetime-local'
  }
})

const computedMin = computed(() => {
  return uischema.value?.options?.min || schema.value?.minimum || null
})

const computedMax = computed(() => {
  return uischema.value?.options?.max || schema.value?.maximum || null
})

const computedStep = computed(() => {
  return uischema.value?.options?.step || schema.value?.step || null
})

const onChange = (value) => {
  handleChange(path.value, value)
}
</script>

<template>
  <div class="json-forms-datetime-control">
    <DatetimeComponent
      :value="data"
      :label="label"
      :name="path"
      :description="description"
      :placeholder="computedPlaceholder"
      :required="computedRequired"
      :type="computedType"
      :min="computedMin"
      :max="computedMax"
      :step="computedStep"
      :errors="errors"
      @input="onChange"
    />
  </div>
</template>
