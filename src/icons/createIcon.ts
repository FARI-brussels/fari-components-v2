import type { Component } from 'vue'
import { defineComponent, h } from 'vue'
import Icon from './Icon.vue'

export function createIcon(iconName: string): Component {
  return defineComponent({
    name: `Icon${iconName.split(':').pop()}`,
    props: {
      size: { type: String, default: 'md' },
      class: { type: String, default: undefined },
      label: { type: String, default: undefined },
    },
    setup(props) {
      return () => h(Icon, { name: iconName, ...props } as InstanceType<typeof Icon>['$props'])
    },
  })
}