<script setup>
// Desktop: brand + section links + Contact + language picker. Phone (≤ 700px): frosted 60px bar with
// the brand and a menu button that opens PhoneMenu — docs/PHONE_PART1.md §1.
import { ref } from 'vue'
import { t } from '../../i18n/index.js'
import logo from '../../assets/jm-logo.svg'
import LanguagePicker from './LanguagePicker.vue'
import PhoneMenu from './PhoneMenu.vue'

// Order matches the sections on the page.
const links = [
  { href: '#about', label: t('nav.about') },
  { href: '#experience', label: t('nav.experience') },
  { href: '#projects', label: t('nav.projects') },
  { href: '#achievements', label: t('nav.achievements') },
  { href: '#skills', label: t('nav.skills') },
  // { href: '#gallery', label: 'Gallery' }, — restore when GallerySection is on the page
]

// Phone menu: the numbers match the phone section labels ("01 — About me"). No Gallery on phone, so Contact is 06
// (desktop keeps "07 — Contact" for now) — docs/PHONE_PART3.md §4
const sections = [
  { id: 'about', n: '01', label: t('nav.about') },
  { id: 'experience', n: '02', label: t('nav.experience') },
  { id: 'projects', n: '03', label: t('nav.projects') },
  { id: 'achievements', n: '04', label: t('nav.achievements') },
  { id: 'skills', n: '05', label: t('nav.skills') },
  { id: 'contact', n: '06', label: t('nav.contact') },
]
const menuOpen = ref(false)
const menuButton = ref(null)
</script>

<template>
  <header class="nav-header">
    <nav class="nav" :aria-label="t('nav.label')">
      <a href="#top" class="nav__brand" :aria-label="t('nav.home')">
        <img :src="logo" alt="" class="nav__logo" width="36" height="36" />
        <span class="nav__name">Jan Moran<span class="nav__surname"> Ricardo</span></span>
      </a>

      <button
        ref="menuButton"
        type="button"
        class="nav__menu-button"
        :aria-label="t('nav.openMenu')"
        :aria-expanded="menuOpen ? 'true' : 'false'"
        aria-controls="phone-menu"
        data-language-trigger
        @click="menuOpen = true"
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 8h16" />
          <path d="M4 16h16" />
        </svg>
      </button>

      <div class="nav__links">
        <a v-for="link in links" :key="link.href" :href="link.href" class="nav__link hover-underline">
          {{ link.label }}
        </a>
        <a href="#contact" class="nav__contact">{{ t('nav.contact') }}</a>
        <LanguagePicker />
      </div>
    </nav>
  </header>
  <PhoneMenu :open="menuOpen" :sections="sections" :return-focus="menuButton" @close="menuOpen = false" />
</template>

<style scoped>
.nav-header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--color-nav-bg);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-line);
}

.nav {
  max-width: var(--container);
  margin: 0 auto;
  padding: 14px var(--gutter);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.nav__brand {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  color: var(--color-ink);
  text-decoration: none;
}

.nav__brand:hover {
  color: var(--color-ink);
}

/* Jan's logo (src/assets/jm-logo.svg), also the favicon */
.nav__logo {
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
}

.nav__links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 22px;
  font-size: var(--fs-small);
  font-weight: 500;
}

.nav__link {
  padding: 10px 0;
  color: var(--color-ink-2);
  text-decoration: none;
}

.nav__link:hover {
  color: var(--color-ink-2);
}

.nav__contact {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 20px;
  border-radius: var(--radius-pill);
  background: var(--color-accent);
  color: var(--color-on-accent);
  font-weight: 600;
  text-decoration: none;
  transition:
    background-color var(--dur) ease,
    color var(--dur) ease,
    box-shadow var(--dur) ease,
    transform 0.12s ease;
}

.nav__contact:hover,
.nav__contact:focus-visible {
  background: transparent;
  color: var(--color-accent);
  box-shadow: inset 0 0 0 1.5px var(--color-accent);
}

.nav__contact:active {
  transform: scale(0.96);
}

/* Only on phone */
.nav__menu-button {
  display: none;
}

/* ---- Phone (≤ 700px): frosted 60px bar, brand + menu button — docs/PHONE_PART1.md §1 ---- */
@media (max-width: 700px) {
  .nav-header {
    height: 60px; /* border included */
    background: var(--color-nav-glass);
    backdrop-filter: blur(16px) saturate(1.4);
    -webkit-backdrop-filter: blur(16px) saturate(1.4);
    border-bottom-color: var(--color-nav-glass-line);
  }

  @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
    .nav-header {
      background: var(--color-nav-glass-solid);
    }
  }

  .nav {
    height: 100%;
    padding: 0 12px 0 20px;
    flex-wrap: nowrap;
  }

  .nav__brand {
    gap: 10px;
    font-family: var(--font-body);
    font-weight: 600;
    font-size: 15px;
  }

  .nav__logo {
    width: 34px;
    height: 34px;
  }

  .nav__surname,
  .nav__links {
    display: none;
  }

  .nav__menu-button {
    flex: 0 0 auto;
    width: 44px;
    height: 44px;
    margin: 0;
    padding: 0;
    border: 1.5px solid var(--color-ink);
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-ink);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
}
</style>
