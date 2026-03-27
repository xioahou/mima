import type { Directive } from 'vue';
export const lazy: Directive = {
  mounted(el: HTMLImageElement, binding) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInterval(() => {
          el.src = binding.value
          observer.disconnect()
        }, 500);

      }
    })
    observer.observe(el)
  }
}