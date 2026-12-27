import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import BiliVideo from './BiliVideo.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('BiliVideo', BiliVideo)
  },
} satisfies Theme
