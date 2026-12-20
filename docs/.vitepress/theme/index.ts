import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ArticleMeta from './components/ArticleMeta.vue'
import './notebook.css'

const Layout = {
  setup() {
    return () =>
      h(DefaultTheme.Layout, null, {
        'doc-before': () =>
          h('a', { class: 'fn-mobile-back', href: '/', 'aria-label': 'Back to portfolio' }, [
            h('span', { 'aria-hidden': 'true' }, '‹'),
            'All notes',
          ]),
      })
  },
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ArticleMeta', ArticleMeta)
  },
} satisfies Theme
