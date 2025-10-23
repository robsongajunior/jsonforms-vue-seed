<template>
  <div class="json-forms-rating-control">
    <RatingComponent
      :value="data"
      :label="computedLabel"
      @change="onChange"
    />
    <div v-if="errors && errors.length > 0" class="error-messages">
      <span v-for="error in errors" :key="error" class="error-message">
        {{ error }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useJsonFormsControl, rendererProps } from '@jsonforms/vue'
import RatingComponent from './RatingComponent.vue'

const props = defineProps(rendererProps())

const control = useJsonFormsControl(props)

// Desestruture com fallbacks seguros
const {
  data,
  errors = [],
  label,
  path,
  handleChange
} = control

const computedLabel = computed(() => {
  return label?.value || props.uischema?.label || 'Rating'
})

const onChange = (value) => {
  if (handleChange && path?.value) {
    handleChange(path.value, value)
  }
}
</script>

<style scoped>
.json-forms-rating-control {
  margin-bottom: 16px;
}

.error-messages {
  margin-top: 4px;
}

.error-message {
  color: #f44336;
  font-size: 12px;
  display: block;
}
</style>