<template>
  <div class="json-forms-select-control">
    <SelectComponent
      :value="data"
      :label="label"
      :name="path"
      :description="description"
      :placeholder="computedPlaceholder"
      :required="computedRequired"
      :options="selectOptions"
      :errors="errors"
      @input="onChange"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import SelectComponent from './SelectComponent.vue'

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
  return uischema.value?.options?.placeholder || 'Select an option...'
})

const computedRequired = computed(() => {
  return required.value?.value || uischema.value?.options?.required || false
})

// Convert enum values to options format
const selectOptions = computed(() => {
  const enumValues = schema.value?.enum || []
  return enumValues.map(value => ({
    value: value,
    label: value // You can customize this to use titles or other labels
  }))
})

const onChange = (value) => {
  handleChange(path.value, value)
}
</script>

<style scoped>
.json-forms-select-control {
  margin-bottom: 16px;
}
</style>
