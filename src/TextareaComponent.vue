<script setup>
import { computed } from 'vue'
import { useField } from 'vee-validate'

const props = defineProps({
  value: {
    type: String,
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
  rules: {
    type: [String, Function, Object],
    default: ''
  },
  errors: {
    type: Array,
    default: () => []
  },
  rows: {
    type: Number,
    default: 4
  },
  cols: {
    type: Number,
    default: null
  },
  maxlength: {
    type: Number,
    default: null
  },
  minlength: {
    type: Number,
    default: null
  },
  resize: {
    type: String,
    default: 'vertical',
    validator: (value) => ['none', 'both', 'horizontal', 'vertical'].includes(value)
  }
})

const emit = defineEmits(['change', 'blur', 'input'])

const textareaId = computed(() => `textarea-${props.name}`)

const validationRules = computed(() => {
  let rules = props.rules || ''
  
  if (props.required) {
    rules = rules ? `required|${rules}` : 'required'
  }
  
  if (props.minlength) {
    rules = rules ? `${rules}|min:${props.minlength}` : `min:${props.minlength}`
  }
  
  if (props.maxlength) {
    rules = rules ? `${rules}|max:${props.maxlength}` : `max:${props.maxlength}`
  }
  
  return rules
})

const {
  value: textareaValue,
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

const characterCount = computed(() => {
  return textareaValue.value ? textareaValue.value.length : 0
})

const showCharacterCount = computed(() => {
  return props.maxlength && props.maxlength > 0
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
</script>

<template>
  <div class="textarea-wrapper">
    <label v-if="label" :for="textareaId" class="textarea-label">
      {{ label }}
      <span v-if="required" class="required-asterisk">*</span>
    </label>
    <textarea
      :id="textareaId"
      v-model="textareaValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      :cols="cols"
      :maxlength="maxlength"
      :minlength="minlength"
      class="textarea"
      :class="{ 
        'error': hasError, 
        'disabled': disabled,
        [`resize-${resize}`]: resize
      }"
      @blur="handleBlur"
      @input="handleInput"
    />
    <div v-if="showCharacterCount" class="character-count">
      {{ characterCount }}{{ maxlength ? `/${maxlength}` : '' }}
    </div>
    <div v-if="hasError" class="error-messages">
      <span v-for="error in errorMessages" :key="error" class="error-message">
        {{ error }}
      </span>
    </div>
    <div v-if="!hasError && description" class="textarea-description">
      {{ description }}
    </div>
  </div>
</template>

<style scoped>
.textarea-label {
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

.textarea {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  font-family: inherit;
  line-height: 1.5;
  transition: border-color 0.2s, box-shadow 0.2s;
  background-color: #ffffff;
  min-height: 80px;
}

.textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.textarea.error {
  border-color: #ef4444;
}

.textarea.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.textarea.disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.textarea:disabled {
  background-color: #f9fafb;
  color: #6b7280;
  cursor: not-allowed;
}

.resize-none {
  resize: none;
}

.resize-both {
  resize: both;
}

.resize-horizontal {
  resize: horizontal;
}

.resize-vertical {
  resize: vertical;
}

.character-count {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
  text-align: right;
}

.error-messages {
  margin-top: 4px;
  display: block;
}

.error-message {
  color: #ef4444;
  font-size: 12px;
}

.textarea-description {
  margin-top: 4px;
  font-size: 12px;
  color: #6b7280;
}
</style>
