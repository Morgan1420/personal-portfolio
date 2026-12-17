// The phone layout breakpoint (≤ 700px), shared: the same value as the CSS @media rules.
import { readonly, ref } from 'vue'

const query = window.matchMedia('(max-width: 700px)')
const phone = ref(query.matches)
query.addEventListener('change', (event) => (phone.value = event.matches))

/** Reactive: true while the window is phone-sized. */
export const isPhone = readonly(phone)
