<script setup>
import { computed, ref, watch } from 'vue'
import { useField } from 'vee-validate'

const props = defineProps({
  value: {
    type: [String, Number],
    default: ''
  },
  label: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    required: true
  },
  placeholder: {
    type: String,
    default: ''
  },
  required: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  readonly: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  },
  rules: {
    type: [String, Function, Object],
    default: ''
  },
  errors: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['change', 'blur', 'input'])

const inputId = computed(() => `select-input-${props.name}`)

const validationRules = computed(() => {
  let rules = props.rules || ''
  
  if (props.required) {
    rules = rules ? `required|${rules}` : 'required'
  }
  
  return rules
})

const {
  value: inputValue,
  errorMessage,
  handleBlur: veeHandleBlur,
  handleChange: veeHandleChange,
  meta
} = useField(props.name, validationRules, {
  initialValue: props.value
})

const hasError = computed(() => {
  const hasVeeError = meta.touched && !!errorMessage.value
  const hasExternalError = meta.touched && props.errors && props.errors.length > 0
  return hasVeeError || hasExternalError
})

const errorMessages = computed(() => {
  const veeErrors = (meta.touched && errorMessage.value) ? [errorMessage.value] : []
  const externalErrors = (meta.touched && props.errors) ? props.errors : []
  return [...veeErrors, ...externalErrors].filter(Boolean)
})

const handleBlur = (event) => {
  veeHandleBlur(event)
  emit('blur', event.target.value)
}

const handleChange = (event) => {
  const value = event.target.value
  veeHandleChange(value)
  emit('input', value)
}
</script>

<template>
  <div class="select-wrapper">
    <label v-if="label" :for="inputId" class="select-label">
      {{ label }}
      <span v-if="required" class="required-asterisk">*</span>
    </label>
    <select
      :id="inputId"
      v-model="inputValue"
      :disabled="disabled"
      :readonly="readonly"
      class="select-input"
      :class="{ 'error': hasError, 'disabled': disabled }"
      @blur="handleBlur"
      @change="handleChange"
    >
      <option value="" disabled>{{ placeholder || 'Select an option...' }}</option>
      <option 
        v-for="option in options" 
        :key="option.value" 
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <div v-if="hasError" class="error-messages">
      <span v-for="error in errorMessages" :key="error" class="error-message">
        {{ error }}
      </span>
    </div>
    <div v-if="!hasError && description" class="input-description">
      {{ description }}
    </div>
  </div>
</template>

<style scoped>
.select-label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #374151;
  font-size: 14px;
}

.required-asterisk {
  color: #ef4444;
  margin-left: 2px;
}

.select-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
  background-color: #ffffff;
  cursor: pointer;
}

.select-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.select-input.error {
  border-color: #ef4444;
}

.select-input.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.select-input.disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.select-input:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.error-messages {
  margin-top: 4px;
  display: block;
}

.error-message {
  color: #ef4444;
  font-size: 12px;
}

.input-description {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
}
</style>
