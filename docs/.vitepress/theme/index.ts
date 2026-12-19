import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ArticleMeta from './components/ArticleMeta.vue'
import './notebook.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ArticleMeta', ArticleMeta)
  },
} satisfies Theme
