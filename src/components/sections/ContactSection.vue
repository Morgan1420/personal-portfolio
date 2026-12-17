<script setup>
// Section 07 — CONTACT_SECTION.md §1. The footer below shares its green.
import { t } from '../../i18n/index.js'
import ContactForm from '../contact/ContactForm.vue'
import IconArrowUpRight from '../ui/icons/IconArrowUpRight.vue'
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div class="container contact__inner">
      <div class="contact__header">
        <div class="contact__intro">
          <p class="section-label contact__label">{{ t('contact.label') }}</p>
          <h2 id="contact-title" class="contact__title">{{ t('contact.title') }}<br />{{ t('contact.titleLine2') }}</h2>
          <p class="contact__lead">
            {{ t('contact.lead') }}
          </p>
        </div>

        <div class="contact__actions">
          <a href="mailto:jan.moran.r@gmail.com" class="contact__btn contact__btn--email">
            jan.moran.r@gmail.com
            <IconArrowUpRight :size="18" />
          </a>
          <a
            href="https://linkedin.com/in/jan-moran"
            target="_blank"
            rel="noopener"
            class="contact__btn contact__btn--ghost"
          >
            {{ t('contact.linkedin') }}
            <IconArrowUpRight :size="18" />
          </a>
        </div>
      </div>

      <ContactForm />
    </div>
  </section>
</template>

<style scoped>
.contact {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.contact__inner {
  padding-top: var(--section-pad);
  padding-bottom: 40px;
}

.contact__header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 32px;
}

.contact__intro {
  flex: 1 1 480px;
  min-width: 0;
}

.contact__label {
  margin-bottom: 12px;
  color: var(--color-on-accent);
  opacity: 0.85;
}

.contact__title {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: var(--fs-contact);
  line-height: 1;
  letter-spacing: -0.02em;
}

.contact__lead {
  margin-top: 20px;
  max-width: 460px;
  font-size: 18px;
  opacity: 0.9;
}

/* Two buttons of the same width, one above the other */
.contact__actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 12px;
}

.contact__btn {
  min-height: 56px;
  padding: 0 28px;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-weight: 600;
  font-size: 17px;
  text-decoration: none;
}

.contact__btn:focus-visible {
  outline-color: var(--color-on-accent);
}

/* No hover effect, by design */
.contact__btn--email,
.contact__btn--email:hover {
  background: var(--color-on-accent);
  color: var(--color-ink);
}

.contact__btn--ghost {
  border: 1.5px solid var(--color-on-accent-strong);
  color: var(--color-on-accent);
  transition:
    background-color var(--dur) ease,
    color var(--dur) ease,
    border-color var(--dur) ease,
    transform 0.12s ease;
}

.contact__btn--ghost:hover,
.contact__btn--ghost:focus-visible {
  background: var(--color-on-accent);
  border-color: var(--color-on-accent);
  color: var(--color-ink);
}

.contact__btn--ghost:active {
  transform: scale(0.96);
}
</style>
