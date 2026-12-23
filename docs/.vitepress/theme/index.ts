import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ArticleMeta from './components/ArticleMeta.vue'
import AnimatedThemeToggler from './components/AnimatedThemeToggler.vue'
import './notebook.css'

const PORTFOLIO_URL = 'https://portfolio-ten-lemon-59.vercel.app/'

const navigateToPortfolio = (event: MouseEvent) => {
  // Keep modified clicks/open-in-new-tab native, but force regular clicks to the origin root.
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  window.location.assign(new URL('/', window.location.origin).toString())
}

const Layout = {
  setup() {
    return () =>
      h(DefaultTheme.Layout, null, {
        'doc-before': () =>
          h('div', { class: 'fn-mobile-doc-nav' }, [
            h('a', { class: 'fn-mobile-back', href: '/docs/', 'aria-label': 'Back to Field Notes overview' }, [
              h('span', { 'aria-hidden': 'true' }, '‹'),
              'Overview',
            ]),
            h('a', { class: 'fn-mobile-portfolio', href: PORTFOLIO_URL, target: '_top', onClick: navigateToPortfolio, 'aria-label': 'Return to the portfolio website' }, '← Portfolio'),
            h('div', { class: 'fn-mobile-theme-slot' }, [
              h(AnimatedThemeToggler, { class: 'fn-theme-toggle fn-theme-toggle--mobile', variant: 'diamond', duration: 520 }),
            ]),
          ]),
        'nav-bar-content-after': () =>
          h('div', { class: 'fn-desktop-nav-actions' }, [
            h(AnimatedThemeToggler, { class: 'fn-theme-toggle fn-theme-toggle--desktop', variant: 'diamond', duration: 520 }),
            h('a', { class: 'fn-portfolio-link', href: PORTFOLIO_URL, target: '_top', onClick: navigateToPortfolio, 'aria-label': 'Return to portfolio' }, '← Portfolio'),
          ]),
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
