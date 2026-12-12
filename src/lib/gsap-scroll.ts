import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Finds the nearest scrollable ancestor container (for Fullscreen modal or preview frame)
 * or falls back to window so GSAP ScrollTrigger always works reliably.
 */
export function getScrollScroller(el: HTMLElement | null): HTMLElement | Window {
  let node = el?.parentElement ?? null
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node)
    if (
      (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
      node.scrollHeight > node.clientHeight + 20
    ) {
      return node
    }
    node = node.parentElement
  }
  return window
}

export { gsap, ScrollTrigger }

