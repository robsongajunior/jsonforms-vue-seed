<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import TextareaComponent from './TextareaComponent.vue'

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

const computedRows = computed(() => {
  return uischema.value?.options?.rows || schema.value?.rows || 4
})

const computedCols = computed(() => {
  return uischema.value?.options?.cols || schema.value?.cols || null
})

const computedMaxlength = computed(() => {
  return uischema.value?.options?.maxlength || schema.value?.maxLength || null
})

const computedMinlength = computed(() => {
  return uischema.value?.options?.minlength || schema.value?.minLength || null
})

const computedResize = computed(() => {
  return uischema.value?.options?.resize || 'vertical'
})

const onChange = (value) => {
  handleChange(path.value, value)
}
</script>

<template>
  <div class="json-forms-textarea-control">
    <TextareaComponent
      :value="data"
      :label="label"
      :name="path"
      :description="description"
      :placeholder="computedPlaceholder"
      :required="computedRequired"
      :rows="computedRows"
      :cols="computedCols"
      :maxlength="computedMaxlength"
      :minlength="computedMinlength"
      :resize="computedResize"
      :errors="errors"
      @input="onChange"
    />
  </div>
</template>
