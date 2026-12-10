<script setup>
// Contact form, success and failure states — CONTACT_SECTION.md §2–§3, §6.
import { nextTick, reactive, ref } from 'vue'
import { sendContact } from '../../utils/sendContact.js'
import IconSend from '../ui/icons/IconSend.vue'
import TurnstileWidget from './TurnstileWidget.vue'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const FIELDS = ['concept', 'email', 'message']

const form = ref(null)
const sentHeading = ref(null)

const values = reactive({ concept: '', email: '', message: '', website: '' })
const errors = reactive({ concept: '', email: '', message: '' })
const sending = ref(false)
const failed = ref(false)
const sent = ref(null) // { concept, email, message } once the server has confirmed
const cardHeight = ref(0) // the form's height, kept by the success screen
const turnstile = ref(null)
const token = ref('') // Turnstile token, single use
const checkMissing = ref(false) // submitted before the Turnstile check finished
const checkUnavailable = ref(false) // the Turnstile script couldn't load

function validate({ concept, email, message }) {
  errors.concept = concept ? '' : 'Give it a short title.'
  errors.email = !email || EMAIL_PATTERN.test(email) ? '' : 'That email doesn’t look right — or leave it empty.'
  errors.message = message.length >= 10 ? '' : 'A little more detail, please (10+ characters).'
  return FIELDS.find((field) => errors[field])
}

function onToken(value) {
  token.value = value
  if (value) checkMissing.value = false
}

function clearError(field) {
  errors[field] = ''
}

async function showSent(entry) {
  cardHeight.value = form.value.offsetHeight
  sent.value = entry
  await nextTick()
  sentHeading.value?.focus()
}

async function onSubmit() {
  if (sending.value) return
  const entry = {
    concept: values.concept.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  }
  failed.value = false
  checkMissing.value = false
  const firstInvalid = validate(entry)
  if (firstInvalid) {
    form.value.querySelector(`[name="${firstInvalid}"]`)?.focus()
    return
  }
  // Bots fill the hidden field: pretend it worked, send nothing
  if (values.website) {
    showSent(entry)
    return
  }

  if (!token.value) {
    checkMissing.value = true
    return
  }

  sending.value = true
  let ok = false
  try {
    ok = (await sendContact({ ...entry, website: values.website, turnstileToken: token.value })).ok
  } catch {
    ok = false
  }
  sending.value = false
  turnstile.value?.reset() // a token works only once
  if (ok) {
    showSent(entry)
  } else {
    failed.value = true
    await nextTick()
    form.value.querySelector('[type="submit"]')?.focus() // disabling it took focus away
  }
}

async function reset() {
  Object.assign(values, { concept: '', email: '', message: '', website: '' })
  sent.value = null
  cardHeight.value = 0
  await nextTick()
  form.value.querySelector('[name="concept"]')?.focus()
}
</script>

<template>
  <form
    ref="form"
    class="card"
    :class="{ 'card--sent': sent }"
    :style="sent ? { minHeight: `${cardHeight}px` } : null"
    novalidate
    aria-labelledby="contact-form-title"
    @submit.prevent="onSubmit"
  >
    <div v-if="!sent" class="card__form">
      <div class="card__top">
        <h3 id="contact-form-title" class="card__title">Or write to me right here</h3>
        <p class="card__note">Goes straight to my inbox · I usually reply within a few days</p>
      </div>

      <div class="card__grid">
        <div class="field">
          <label for="contact-concept" class="field__label">Concept</label>
          <input
            id="contact-concept"
            v-model="values.concept"
            name="concept"
            type="text"
            class="field__input"
            maxlength="120"
            required
            placeholder="Job offer, project idea, collab…"
            :aria-invalid="errors.concept ? 'true' : undefined"
            :aria-describedby="errors.concept ? 'contact-concept-error' : undefined"
            @input="clearError('concept')"
          />
          <p v-if="errors.concept" id="contact-concept-error" class="field__error">{{ errors.concept }}</p>
        </div>

        <div class="field">
          <label for="contact-email" class="field__label">
            Email <span class="field__hint">(optional — if you'd like a reply)</span>
          </label>
          <input
            id="contact-email"
            v-model="values.email"
            name="email"
            type="email"
            class="field__input"
            autocomplete="email"
            placeholder="you@example.com"
            :aria-invalid="errors.email ? 'true' : undefined"
            :aria-describedby="errors.email ? 'contact-email-error' : undefined"
            @input="clearError('email')"
          />
          <p v-if="errors.email" id="contact-email-error" class="field__error">{{ errors.email }}</p>
        </div>
      </div>

      <div class="field">
        <label for="contact-message" class="field__label">Message</label>
        <textarea
          id="contact-message"
          v-model="values.message"
          name="message"
          class="field__input field__input--area"
          rows="6"
          maxlength="5000"
          required
          placeholder="Tell me what you have in mind…"
          :aria-invalid="errors.message ? 'true' : undefined"
          :aria-describedby="errors.message ? 'contact-message-error' : undefined"
          @input="clearError('message')"
        ></textarea>
        <p v-if="errors.message" id="contact-message-error" class="field__error">{{ errors.message }}</p>
      </div>

      <!-- Honeypot: invisible to people, bots fill it in -->
      <div class="honeypot" aria-hidden="true">
        <label for="contact-website">Website</label>
        <input id="contact-website" v-model="values.website" name="website" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <!-- Fixed height: the growing button never resizes the card -->
      <div class="card__footer">
        <div class="card__check">
          <TurnstileWidget
            ref="turnstile"
            @update:token="onToken"
            @unavailable="checkUnavailable = true"
          />
          <span class="card__privacy">Your email is optional and only used to reply to you.</span>
        </div>
        <div class="send">
          <button type="submit" class="send__btn" :disabled="sending">
            {{ sending ? 'Sending…' : 'Send message' }}
            <IconSend />
          </button>
        </div>
      </div>

      <p v-if="checkUnavailable" role="alert" class="card__failure">
        The security check couldn't load, so the form can't be sent right now. Please email me at
        <a href="mailto:jan.moran.r@gmail.com">jan.moran.r@gmail.com</a>.
      </p>
      <p v-else-if="checkMissing" role="alert" class="card__failure">Please complete the security check first.</p>

      <p v-if="failed" role="alert" class="card__failure">
        Something went wrong — your message wasn't sent. Please try again or email me at
        <a href="mailto:jan.moran.r@gmail.com">jan.moran.r@gmail.com</a>.
      </p>
    </div>

    <div v-else role="status" class="sent">
      <span class="sent__check" aria-hidden="true">
        <span class="sent__ring"></span>
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path class="sent__tick" d="m5 12 5 5 9-10" pathLength="1" />
        </svg>
      </span>
      <h3 id="contact-form-title" ref="sentHeading" class="sent__title" tabindex="-1">Message sent!</h3>
      <p v-if="sent.email" class="sent__text">
        Thanks for reaching out. I'll get back to you at <strong>{{ sent.email }}</strong> as soon as I can.
      </p>
      <p v-else class="sent__text">
        Thanks for writing — it's in my inbox. You didn't leave an email, so I won't be able to reply, but I'll read
        every word.
      </p>
      <div class="recap">
        <span class="recap__label">What you sent</span>
        <span class="recap__concept">{{ sent.concept }}</span>
        <span class="recap__message">{{ sent.message }}</span>
      </div>
      <button type="button" class="sent__again" @click="reset">Send another message</button>
    </div>
  </form>
</template>

<style scoped>
.card {
  position: relative;
  margin-top: 56px;
  padding: clamp(24px, 4vw, 40px);
  border-radius: var(--radius-card);
  background: var(--color-bg);
  color: var(--color-ink);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.card__form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card__top {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px 24px;
}

.card__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 28px;
  line-height: 1.15;
}

.card__note {
  font-family: var(--font-mono);
  font-size: var(--fs-label-sm);
  color: var(--color-muted);
}

.card__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}

/* ---- Fields ---- */
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.field__label {
  font-size: var(--fs-caption);
  font-weight: 600;
}

.field__hint {
  font-weight: 400;
  color: var(--color-muted);
}

.field__input {
  width: 100%;
  min-height: 48px;
  padding: 0 14px;
  border-radius: var(--radius-lane);
  border: 1.5px solid var(--color-line);
  background: var(--color-surface);
  color: var(--color-ink);
  font: inherit;
  font-size: 16px;
  transition:
    border-color var(--dur) ease,
    box-shadow var(--dur) ease;
}

.field__input--area {
  min-height: 160px;
  padding: 12px 14px;
  line-height: 1.55;
  resize: vertical;
}

.field__input::placeholder {
  color: var(--color-placeholder);
}

.field__input:focus {
  outline: none;
  border-color: var(--color-accent);
  box-shadow: var(--shadow-focus-ring);
}

.field__input[aria-invalid='true'] {
  border-color: var(--color-error);
}

.field__error {
  font-size: var(--fs-label);
  color: var(--color-error);
}

.honeypot {
  position: absolute;
  left: -9999px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

/* ---- Footer row ---- */
.card__footer {
  min-height: 73px; /* Turnstile widget height (measured 300×73); the 58px hovered button fits too */
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.card__check {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}

.card__privacy {
  font-size: var(--fs-label);
  color: var(--color-muted);
}

/* Hero-style button. It grows into margins it already reserves,
   so its outer width never changes and the row can't wrap differently on hover. */
.send {
  min-height: 58px;
  display: flex;
  align-items: center;
}

.send__btn {
  margin: 0 6px;
  min-height: 52px;
  padding: 0 26px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--color-accent);
  background: var(--color-accent);
  color: var(--color-on-accent);
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition:
    margin var(--dur) ease,
    padding var(--dur) ease,
    min-height var(--dur) ease,
    box-shadow var(--dur) ease,
    transform 0.12s ease;
}

.send__btn:hover:not(:disabled),
.send__btn:focus-visible:not(:disabled) {
  margin: 0;
  min-height: 58px;
  padding: 0 32px;
  box-shadow: var(--shadow-button-hover);
}

.send__btn:active:not(:disabled) {
  transform: scale(0.96);
}

.send__btn:disabled {
  opacity: 0.7;
  cursor: progress;
}

.card__failure {
  margin-top: -8px;
  font-size: var(--fs-caption);
  color: var(--color-error);
}

.card__failure a {
  color: inherit;
}

/* ---- Success ---- */
.sent {
  padding: 8px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  text-align: center;
}

.sent__check {
  position: relative;
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: var(--color-accent);
  color: var(--color-on-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  animation: pop 0.45s var(--ease-spring) both;
}

.sent__ring {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid var(--color-accent);
  opacity: 0;
  animation: ripple 0.9s ease-out 0.25s backwards;
}

/* End states are the base styles, so reduced motion (no animations) still shows the tick */
.sent__tick {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: draw 0.35s ease-out 0.3s backwards;
}

.sent > :not(.sent__check) {
  animation: rise 0.4s var(--ease-out) backwards;
}

.sent__title {
  margin-top: 4px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(30px, 3.4vw, 40px);
  line-height: 1.1;
  animation-delay: 0.35s !important;
}

.sent__title:focus-visible {
  outline-offset: 6px;
}

.sent__text {
  max-width: 460px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-ink-2);
  animation-delay: 0.45s !important;
}

.recap {
  width: 100%;
  max-width: 520px;
  margin-top: 4px;
  padding: 16px 20px;
  border-radius: var(--radius-sm);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  animation-delay: 0.55s !important;
}

.recap__label {
  font-family: var(--font-mono);
  font-size: var(--fs-micro);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-muted);
}

.recap__concept {
  font-weight: 600;
  font-size: 16px;
  overflow-wrap: anywhere;
}

.recap__message {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  font-size: var(--fs-caption);
  line-height: 1.55;
  color: var(--color-ink-2);
  overflow-wrap: anywhere;
}

.sent__again {
  margin-top: 4px;
  min-height: 44px;
  padding: 0 22px;
  border-radius: var(--radius-pill);
  border: 1.5px solid var(--color-ink);
  background: transparent;
  color: var(--color-ink);
  font-weight: 600;
  font-size: var(--fs-small);
  cursor: pointer;
  animation-delay: 0.65s !important;
  transition:
    background-color var(--dur) ease,
    color var(--dur) ease,
    transform 0.12s ease;
}

.sent__again:hover,
.sent__again:focus-visible {
  background: var(--color-ink);
  color: var(--color-on-accent);
}

.sent__again:active {
  transform: scale(0.96);
}

@keyframes pop {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
}

@keyframes ripple {
  from {
    transform: scale(1);
    opacity: 0.6;
  }
  to {
    transform: scale(1.9);
    opacity: 0;
  }
}

@keyframes draw {
  from {
    stroke-dashoffset: 1;
  }
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
