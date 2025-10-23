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
  type: {
    type: String,
    default: 'text'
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


const inputId = computed(() => `text-input-${props.name}`)
const inputType = computed(() => {
  const typeMap = {
    email: 'email',
    password: 'password',
    number: 'number',
    tel: 'tel',
    url: 'url'
  }
  return typeMap[props.type] || 'text'
})

const validationRules = computed(() => {
  let rules = props.rules || ''
  
  if (props.required) {
    rules = rules ? `required|${rules}` : 'required'
  }
  
  if (props.type === 'email') {
    rules = rules ? `${rules}|email` : 'email'
  }
  
  return rules
})

const {
  value: inputValue,
  errorMessage,
  handleBlur: veeHandleBlur,
  handleChange,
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

const handleInput = (event) => {
  const value = event.target.value
  handleChange(value)
  emit('input', value)
}

// watch(() => props.value, (newValue) => {
  

//   if (newValue !== inputValue.value) {
//     inputValue.value = newValue
//   }
// }, { immediate: true })

// watch(inputValue, (newValue) => {
//   emit('change', newValue)
// })
</script>

<template>
  <div class="text-input-wrapper">
    <label v-if="label" :for="inputId" class="text-input-label">
      {{ label }}
      <span v-if="required" class="required-asterisk">*</span>
    </label>
    <input
      :id="inputId"
      v-model="inputValue"
      :type="inputType"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      class="text-input"
      :class="{ 'error': hasError, 'disabled': disabled }"
      @blur="handleBlur"
      @input="handleInput"
    />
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
.text-input-label {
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

.text-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.2s, box-shadow 0.2s;
  background-color: #ffffff;
}

.text-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.text-input.error {
  border-color: #ef4444;
}

.text-input.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.text-input.disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.text-input:disabled {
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
