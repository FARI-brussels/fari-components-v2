import antfu from '@antfu/eslint-config'

export default antfu({
  vue: true,
  typescript: true,
  stylistic: { indent: 2, quotes: 'single', semi: false },
  rules: {
    'vue/block-order': ['error', { order: ['script', 'template', 'style'] }],
    'vue/define-macros-order': ['error', {
      order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots'],
    }],
  },
})