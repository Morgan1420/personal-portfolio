<script setup>
// Footer — CONTACT_SECTION.md §5. Same green as the contact section above it.
import cvFile from '../../assets/CV_Jan-Moran.pdf'

const year = new Date().getFullYear()

const links = [
  { label: 'Email', href: 'mailto:jan.moran.r@gmail.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jan-moran', external: true },
  { label: 'GitHub', href: 'https://github.com/Morgan1420', external: true },
  { label: 'YouTube', href: 'https://www.youtube.com/@j-moran', external: true },
  { label: 'CV', href: cvFile, download: 'CV_Jan-Moran.pdf' },
]
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__inner">
        <p>© {{ year }} Jan Moran Ricardo · with <span role="img" aria-label="love">♥</span> from Barcelona</p>
        <nav class="footer__links" aria-label="Elsewhere">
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
</style>
