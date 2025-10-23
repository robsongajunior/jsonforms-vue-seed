<template>
  <div class="rating-control">
    <label v-if="label" class="rating-label">{{ label }}</label>
    <div class="stars">
      <span
        v-for="star in 5"
        :key="star"
        class="star"
        :class="{ active: star <= value, hover: star <= hoverValue }"
        @click="updateValue(star)"
        @mouseenter="hoverValue = star"
        @mouseleave="hoverValue = 0"
      >
        ★
      </span>
    </div>
    <span class="rating-value">{{ value || 0 }}/5</span>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  value: {
    type: Number,
    default: 0
  },
  label: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['update:value', 'change'])

const hoverValue = ref(0)

const updateValue = (newValue) => {
  emit('update:value', newValue)
  emit('change', newValue)
}
</script>

<style scoped>
.rating-control {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.rating-label {
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.stars {
  display: flex;
  gap: 4px;
}

.star {
  font-size: 24px;
  color: #ddd;
  cursor: pointer;
  transition: color 0.2s ease;
  user-select: none;
}

.star:hover {
  color: #ffd700;
}

.star.active {
  color: #ff6b35;
}

.star.hover {
  color: #ffd700;
}

.rating-value {
  font-size: 14px;
  color: #666;
  margin-left: 8px;
}
</style>