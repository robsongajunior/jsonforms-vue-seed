<template>
  <div class="json-forms-text-input-control">
    <TextInputComponent
      :value="data"
      :label="label"
      :name="path"
      :description="description"
      :placeholder="computedPlaceholder"
      :required="computedRequired"
      :errors="errors"
      @input="onChange"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import TextInputComponent from './TextInputComponent.vue'

const props = defineProps(rendererProps())
const { control, handleChange } = useJsonFormsControl(props)

// Use computed properties to make values reactive
const data = computed(() => control.value.data)
const errors = computed(() => [control.value.errors])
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
  return required.value?.value || uischema.value?.options?.required || false
})

const onChange = (value) => {
  handleChange(path.value, value) // fire onchange jsonform event
}
</script>
  