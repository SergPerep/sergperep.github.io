// https://vitepress.dev/guide/custom-theme
import Layout from './Layout.vue'
import type { Theme } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import './style.css'
import 'photoswipe/style.css'
import './scss/gallery.scss'


// Photoswipe image gallery viewer
// Targets only images that are not wrapped in a link and are inside a container with the class "gallery"
async function openViewer(e: MouseEvent) {
  const target = e.target as HTMLElement
  const gallery = target.closest('.gallery')
  if (!gallery || !target.matches('img') || target.closest('a')) return

  const images = Array.from(
    gallery.querySelectorAll<HTMLImageElement>('img')
  ).filter(img => !img.closest('a'))

  const { default: PhotoSwipe } = await import('photoswipe')

  new PhotoSwipe({
    dataSource: images.map(img => ({
      src: img.currentSrc || img.src,
      width: img.naturalWidth || 1600,
      height: img.naturalHeight || 900,
      alt: img.alt
    })),
    index: images.indexOf(target as HTMLImageElement),
    bgOpacity: 0.9
  }).init()
}

export default {
  Layout,
  enhanceApp({ app, router, siteData }) {
    // ...
  },
    setup() {
    onMounted(() => document.addEventListener('click', openViewer))
    onUnmounted(() => document.removeEventListener('click', openViewer))
  }
} satisfies Theme

