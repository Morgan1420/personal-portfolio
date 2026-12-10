<script setup>
// Cloudflare Turnstile widget (managed mode is set on the widget in the dashboard).
// The script loads only when the form comes near the viewport. Emits the token via v-model:token.
import { onBeforeUnmount, onMounted, ref } from 'vue'

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
const TEST_SITE_KEY = '1x00000000000000000000AA' // Cloudflare's "always passes" key, dev only

const siteKey =
  import.meta.env.VITE_TURNSTILE_SITE_KEY || (import.meta.env.MODE !== 'production' ? TEST_SITE_KEY : '')

const emit = defineEmits(['update:token', 'unavailable'])

const box = ref(null)
let widgetId = null
let observer = null
let unmounted = false

// One shared script load for the whole page
let scriptPromise = null
function loadScript() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  scriptPromise ??= new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.defer = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing')))
    script.onerror = () => {
      scriptPromise = null
      script.remove()
      reject(new Error('turnstile script failed'))
    }
    document.head.appendChild(script)
  })
  return scriptPromise
}

async function render() {
  if (!siteKey) {
    console.error('Turnstile: VITE_TURNSTILE_SITE_KEY is not set')
    emit('unavailable')
    return
  }
  try {
    const turnstile = await loadScript()
    if (unmounted || !box.value) return
    widgetId = turnstile.render(box.value, {
      sitekey: siteKey,
      theme: 'light',
      size: box.value.offsetWidth >= 300 ? 'normal' : 'compact',
      callback: (token) => emit('update:token', token),
      'expired-callback': () => emit('update:token', ''),
      'error-callback': () => {
        emit('update:token', '')
        return false // let Turnstile retry on its own
      },
    })
  } catch {
    emit('unavailable')
  }
}

/** Gets a fresh token after each submit (a token works only once). */
function reset() {
  emit('update:token', '')
  if (widgetId !== null) window.turnstile?.reset(widgetId)
}

defineExpose({ reset })

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect()
        observer = null
        render()
      }
    },
    { rootMargin: '600px 0px' },
  )
  observer.observe(box.value)
})

onBeforeUnmount(() => {
  unmounted = true
  observer?.disconnect()
  if (widgetId !== null) window.turnstile?.remove(widgetId)
})
</script>

<template>
  <div ref="box" class="turnstile"></div>
</template>

<style scoped>
/* Reserves the widget's size (normal: 300×73 as rendered) so nothing moves when it appears */
.turnstile {
  width: 300px;
  max-width: 100%;
  min-height: 73px;
}
</style>
