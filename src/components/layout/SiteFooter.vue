<script setup>
// Footer — CONTACT_SECTION.md §5. Same green as the contact section above it.
import { t } from '../../i18n/index.js'
import { cvFile, cvName } from '../../i18n/cv.js'

const year = new Date().getFullYear()

const links = [
  { label: t('footer.email'), href: 'mailto:jan.moran.r@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jan-moran', external: true },
  { label: 'GitHub', href: 'https://github.com/Morgan1420', external: true },
  { label: 'YouTube', href: 'https://www.youtube.com/@j-moran', external: true },
  { label: 'CV', href: cvFile, download: cvName },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <p class="footer__copy">© {{ year }} Jan Moran Ricardo · {{ t('footer.madeWith') }} <span class="footer__heart" role="img" :aria-label="t('footer.love')">♥</span> {{ t('footer.from') }}</p>
        <nav class="footer__links" :aria-label="t('footer.elsewhere')">
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            :target="link.external ? '_blank' : undefined"
            :rel="link.external ? 'noopener noreferrer' : undefined"
            :download="link.download"
            class="footer__link"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-accent);
  color: var(--color-on-accent);
}

.footer .container {
  padding-bottom: 40px;
}

.footer__inner {
  padding-top: 24px;
  border-top: 1px solid var(--color-on-accent-rule);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-family: var(--font-mono);
  font-size: var(--fs-label);
}

.footer__links {
  display: flex;
  flex-wrap: wrap;
  column-gap: 20px;
}

.footer__link {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  color: var(--color-on-accent);
}

.footer__link:hover {
  color: var(--color-on-accent);
  text-decoration-thickness: 2px;
}

.footer__link:focus-visible {
  outline-color: var(--color-on-accent);
}

/* ---- Phone (≤ 700px): cream, centred; links first, then the copyright — docs/PHONE_PART4_CONTACT.md §2 ---- */
@media (max-width: 700px) {
  .footer {
    background: var(--color-bg);
    color: var(--color-ink);
  }

  .footer .container {
    padding: 0;
  }

  .footer__inner {
    padding: 28px 20px 36px;
    border-top-color: var(--color-line);
    flex-direction: column-reverse;
    gap: 16px;
    font-family: var(--font-body);
    font-size: 15px;
    text-align: center;
  }

  .footer__links {
    justify-content: center;
    gap: 4px 18px;
  }

  .footer__link,
  .footer__link:hover {
    color: var(--color-ink);
    font-weight: 500;
    text-decoration: none;
  }

  .footer__link:hover,
  .footer__link:focus-visible {
    text-decoration: underline;
    text-underline-offset: 4px;
  }

  .footer__link:focus-visible {
    outline-color: var(--color-accent);
  }

  .footer__copy {
    font-size: 13px;
    color: var(--color-muted);
  }

  .footer__heart {
    color: var(--color-heart);
  }
}
</style>
