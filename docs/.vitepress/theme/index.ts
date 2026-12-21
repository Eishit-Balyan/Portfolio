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
          h('a', { class: 'fn-mobile-back', href: '/docs/', 'aria-label': 'Back to all notes' }, [
            h('span', { 'aria-hidden': 'true' }, '‹'),
            'All notes',
          ]),
        'nav-bar-content-after': () =>
          h('a', { class: 'fn-portfolio-link', href: '/', 'aria-label': 'Return to portfolio' }, '← Portfolio'),
        'layout-bottom': () =>
          h('a', {
            class: 'fn-vitepress-credit',
            href: 'https://vitepress.dev/',
            target: '_blank',
            rel: 'noopener noreferrer',
            'aria-label': 'Powered by VitePress',
          }, [
            h('span', { class: 'fn-vitepress-mark', 'aria-hidden': 'true' }, 'V'),
            h('span', 'Powered by VitePress'),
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
