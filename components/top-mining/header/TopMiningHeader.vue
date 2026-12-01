<template>
  <div
    class="top-mining__header-shell"
    :style="headerShellStyle"
  >
    <div
      class="top-mining__consulting-backdrop"
      aria-hidden="true"
    />
    <header
      ref="headerRef"
      :class="[
        'top-mining__header',
        { 'top-mining__header--menu-open': isMobileMenuSurfaceOpen },
        { 'top-mining__header--menu-closing': isMobileMenuLeaving },
        { 'top-mining__header--tablet-menu': isTabletMenuOpen },
        {
          'top-mining__header--simple-menu':
            (isSimpleMenuPage || isPhoneViewport) && !isMobileMenuSurfaceOpen,
        },
        {
          'top-mining__header--sticky':
            isCompactHeader
            && !isMobileMenuSurfaceOpen,
        },
      ]"
    >
      <div class="top-mining__header-inner">
      <nuxt-link to="/" class="top-mining__logo" :aria-label="t('header.brandAria')" @click="onLogoClick">
        <img
          class="top-mining__logo-mark"
          :src="logoMark" alt=""
        />
        <span class="top-mining__logo-text">
          <strong class="top-mining__logo-title">{{ t('header.brandTop') }}</strong>
          <small class="top-mining__logo-subtitle">{{ t('header.brandMining') }}</small>
        </span>
      </nuxt-link>

      <button
        type="button"
        class="top-mining__menu-toggle"
        :aria-label="mobileMenuToggleAriaLabel"
        :aria-expanded="isMobileMenuSurfaceOpen"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span />
        <span />
        <span />
      </button>

      <Transition name="tm-mobile-menu-title">
        <top-mining-brand-title
          v-if="isMobileMenuOpen && isPhoneViewport"
          variant="menu"
          class="top-mining__mobile-menu-title"
        />
      </Transition>

      <nav
        class="top-mining__nav top-mining__nav--desktop"
        :aria-label="t('header.navAria')"
      >
        <top-mining-header-desktop-nav
          :is-nav-column-expanded="isNavColumnExpanded"
          :nav-column-toggle-labels="navColumnToggleLabels"
          @toggle-column="toggleNavColumn"
          @nav-link-click="onNavLinkClick"
        />

        <top-mining-header-compact-nav @nav-link-click="onNavLinkClick" />
      </nav>

      <top-mining-header-mobile-menu
        :open="isMobileMenuOpen"
        :is-phone-viewport="isPhoneViewport"
        :is-nav-column-expanded="isNavColumnExpanded"
        :nav-column-toggle-labels="navColumnToggleLabels"
        @toggle-column="toggleNavColumn"
        @nav-link-click="onNavLinkClick"
        @before-leave="onMobileMenuBeforeLeave"
        @after-leave="onMobileMenuAfterLeave"
      />

      <div class="top-mining__header-actions">
        <top-mining-locale-switcher class="top-mining__locale-switcher" />

        <div class="top-mining__consulting-wrap">
          <top-mining-button
            class="top-mining-button--consulting"
            href="/consulting/"
            variant="primary"
            size="big"
            surface="dark"
            bg-color="var(--orange-color)"
            color="var(--white-color)"
          >
            <span class="top-mining-button__consulting-label">
              {{ t('header.consulting') }}
            </span>
          </top-mining-button>

          <div
            class="top-mining__consulting-panel"
            role="menu"
            :aria-label="t('header.consultingMenu')"
          >
              <nuxt-link
                v-for="item in dropdownItems"
                :key="item.label"
                :to="item.href"
                class="top-mining__consulting-panel-link"
                role="menuitem"
              >
                <img
                  alt=""
                  aria-hidden="true"
                  class="top-mining__consulting-panel-link-icon"
                  :src="consultingServiceIcon"
                />
                <span>{{ tNavItem(item.label) }}</span>
              </nuxt-link>

            <div class="top-mining__consulting-panel-contacts">
              <div class="top-mining__consulting-panel-compact-contacts">
                <div class="top-mining__consulting-panel-compact-icons">
                  <a
                    class="top-mining__consulting-panel-compact-icon"
                    target="_blank"
                    rel="noopener noreferrer"  
                    :href="TOP_MINING_CONTACT_TELEGRAM.href"
                    :aria-label="TOP_MINING_CONTACT_TELEGRAM.handle"
                  >
                    <Icon name="mdi:telegram" />
                  </a>

                  <a
                    class="top-mining__consulting-panel-compact-icon"
                    :href="TOP_MINING_CONTACT_PHONE.href"
                    :aria-label="TOP_MINING_CONTACT_PHONE.label"
                  >
                    <Icon name="mdi:phone" />
                  </a>
                </div>

                <a
                  class="top-mining__consulting-panel-compact-phone"
                  :href="TOP_MINING_CONTACT_PHONE.href"
                >
                  {{ TOP_MINING_CONTACT_PHONE.label }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </header>
  </div>
</template>

<script setup lang="ts">
  import {
    TOP_MINING_NAV_COLUMNS,
  } from '~/common/modules/top-mining'
  import {
    TOP_MINING_CONTACT_PHONE,
    TOP_MINING_CONTACT_TELEGRAM,
  } from '~/common/modules/top-mining/layout/contact-section'
  import { INCREASE_INCOME_PAGE_PATH } from '~/common/modules/top-mining/pages/increase-income'
  import logoMark from '~/assets/images/top-mining/logo-mark.png'
  import consultingServiceIcon from '~/assets/images/top-mining/consulting-service-icon.png'
  import TopMiningHeaderDesktopNav from '~/components/top-mining/header/TopMiningHeaderDesktopNav.vue'
  import TopMiningHeaderCompactNav from '~/components/top-mining/header/TopMiningHeaderCompactNav.vue'
  import TopMiningHeaderMobileMenu from '~/components/top-mining/header/TopMiningHeaderMobileMenu.vue'
  import TopMiningLocaleSwitcher from '~/components/top-mining/header/TopMiningLocaleSwitcher.vue'

  // Инициализирует cookie локали и html[lang] на всех страницах с хедером.
  useTopMiningLocale()
  const { t, tNavItem } = useT()
  const { dropdownItems } = useConsultingPage()

  const props = withDefaults(
    defineProps<{
      forceCompact?: boolean
    }>(),
    {
      forceCompact: false,
    },
  )

  const route = useRoute()
  const expandedNavColumns = ref<string[]>([])
  const isMobileMenuOpen = ref(false)
  const isMobileMenuLeaving = ref(false)
  const isMobileMenuSurfaceOpen = computed(
    () => isMobileMenuOpen.value || isMobileMenuLeaving.value,
  )
  const isSimpleMenuPage = computed(() => {
    const path = route.path.replace(/\/$/, '')
    return path.startsWith(INCREASE_INCOME_PAGE_PATH.replace(/\/$/, ''))
  })
  const isHeaderSticky = ref(props.forceCompact || isSimpleMenuPage.value)
  const headerRef = ref<HTMLElement | null>(null)
  const headerShellHeight = ref(0)

  const HEADER_STICKY_OFFSET = 80
  const MOBILE_HEADER_MAX_PLACEHOLDER = 120
  const MOBILE_HEADER_BREAKPOINT = 900
  const PHONE_BREAKPOINT = 560

  const { isMobileViewport, isPhoneViewport } = useViewportBreakpoint({
    mobile: MOBILE_HEADER_BREAKPOINT,
    phone: PHONE_BREAKPOINT,
  })
  let savedScrollY = 0

  const isCompactHeader = computed(
    () =>
      props.forceCompact
      || isHeaderSticky.value
      || isSimpleMenuPage.value
      || isPhoneViewport.value,
  )

  const headerShellStyle = computed(() => {
    if (
      !isMobileMenuSurfaceOpen.value
      && isCompactHeader.value
      && headerShellHeight.value > 0
    ) {
      return { minHeight: `${headerShellHeight.value}px` }
    }

    return undefined
  })

  const isTabletViewport = computed(
    () => isMobileViewport.value && !isPhoneViewport.value,
  )

  const isTabletMenuOpen = computed(
    () =>
      isMobileMenuSurfaceOpen.value
      && (isTabletViewport.value
        || (isSimpleMenuPage.value && !isPhoneViewport.value)),
  )

  const mobileMenuToggleAriaLabel = computed(() =>
    isMobileMenuSurfaceOpen.value ? t('header.closeMenu') : t('header.openMenu'),
  )

  function lockMobileMenuBody() {
    document.body.classList.add('is-mobile-menu-open')
    savedScrollY = window.scrollY
    document.body.style.position = 'fixed'
    document.body.style.top = `-${savedScrollY}px`
    document.body.style.left = '0'
    document.body.style.right = '0'
    document.body.style.width = '100%'
  }

  function unlockMobileMenuBody() {
    document.body.classList.remove('is-mobile-menu-open')
    document.body.style.position = ''
    document.body.style.top = ''
    document.body.style.left = ''
    document.body.style.right = ''
    document.body.style.width = ''
    window.scrollTo(0, savedScrollY)
  }

  function onMobileMenuBeforeLeave() {
    isMobileMenuLeaving.value = true
  }

  function onMobileMenuAfterLeave() {
    if (!isMobileMenuLeaving.value && !isMobileMenuOpen.value) {
      return
    }

    isMobileMenuLeaving.value = false
    if (import.meta.server || isMobileMenuOpen.value) {
      return
    }

    unlockMobileMenuBody()
    expandedNavColumns.value = []
    syncHeaderStickyState()
    nextTick(updateHeaderShellHeight)
  }

  const navColumnToggleLabels = computed(() =>
    Object.fromEntries(
      TOP_MINING_NAV_COLUMNS.map((column) => [
        column.title,
        expandedNavColumns.value.includes(column.title)
          ? t('header.hideMore')
          : t('header.showMore'),
      ]),
    ),
  )

  watch(isMobileMenuOpen, (isOpen) => {
    if (import.meta.server) {
      return
    }

    if (isOpen) {
      isMobileMenuLeaving.value = false
      lockMobileMenuBody()
      return
    }

    // Keep overlay mounted until leave transition finishes.
    isMobileMenuLeaving.value = true
    window.setTimeout(() => {
      if (!isMobileMenuOpen.value && isMobileMenuLeaving.value) {
        onMobileMenuAfterLeave()
      }
    }, 420)
  })

  watch(isPhoneViewport, () => {
    if (import.meta.server || isMobileMenuOpen.value) {
      return
    }

    syncHeaderStickyState()
    nextTick(updateHeaderShellHeight)
  })

  function onLogoClick() {
    isMobileMenuOpen.value = false
  }

  function onNavLinkClick() {
    isMobileMenuOpen.value = false
  }

  function syncHeaderStickyState() {
    const wasSticky = isHeaderSticky.value

    if (!isMobileMenuSurfaceOpen.value) {
      isHeaderSticky.value =
        props.forceCompact
        || isSimpleMenuPage.value
        || isPhoneViewport.value
        || window.scrollY > HEADER_STICKY_OFFSET
    }

    if (wasSticky !== isHeaderSticky.value) {
      nextTick(updateHeaderShellHeight)
    }
  }

  function updateHeaderShellHeight() {
    if (import.meta.server || !headerRef.value || isMobileMenuSurfaceOpen.value) {
      return
    }

    const inner = headerRef.value.querySelector('.top-mining__header-inner') as HTMLElement | null
    const isMobile = window.innerWidth <= 900
    let height = isMobile && inner ? inner.offsetHeight : headerRef.value.offsetHeight

    if (isMobile) {
      height = Math.min(height, MOBILE_HEADER_MAX_PLACEHOLDER)
    }

    headerShellHeight.value = height
  }

  onMounted(() => {
    if (import.meta.server) {
      return
    }

    updateHeaderShellHeight()
    syncHeaderStickyState()

    const onScroll = () => {
      syncHeaderStickyState()
    }

    window.addEventListener('scroll', onScroll, { passive: true })

    onBeforeUnmount(() => {
      window.removeEventListener('scroll', onScroll)
      isMobileMenuLeaving.value = false
      isMobileMenuOpen.value = false
      document.body.classList.remove('is-mobile-menu-open')
      document.body.style.position = ''
      document.body.style.top = ''
      document.body.style.left = ''
      document.body.style.right = ''
      document.body.style.width = ''
    })
  })

  useWindowResize(() => {
    updateHeaderShellHeight()
    syncHeaderStickyState()
  })

  function isNavColumnExpanded(title: string) {
    return expandedNavColumns.value.includes(title)
  }

  function toggleNavColumn(title: string) {
    expandedNavColumns.value = isNavColumnExpanded(title)
      ? expandedNavColumns.value.filter((columnTitle) => columnTitle !== title)
      : [...expandedNavColumns.value, title]
  }
</script>

<style>
  .top-mining {
    background: var(--tm-white);
    color: var(--tm-text-primary);
    font-family:
      'Segoe UI',
      system-ui,
      -apple-system,
      sans-serif;
    overflow: hidden;
  }

  .top-mining__header-shell {
    position: relative;
    z-index: 100;
  }

  .top-mining__consulting-backdrop {
    position: fixed;
    inset: 0;
    z-index: 95;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    background: rgba(15, 15, 15, 0.44);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    transition:
      opacity 0.22s ease,
      visibility 0.22s ease;
  }

  .top-mining__header-shell:has(.top-mining__consulting-wrap:hover) .top-mining__consulting-backdrop,
  .top-mining__header-shell:has(.top-mining__consulting-wrap:focus-within)
    .top-mining__consulting-backdrop,
  .top-mining__header-shell:has(.top-mining__nav-compact-wrap:hover) .top-mining__consulting-backdrop,
  .top-mining__header-shell:has(.top-mining__nav-compact-wrap:focus-within)
    .top-mining__consulting-backdrop {
    opacity: 1;
    visibility: visible;
  }

  .top-mining__consulting-wrap {
    position: relative;
    z-index: 110;
  }

  .top-mining__consulting-panel {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    z-index: 120;
    box-sizing: border-box;
    width: max-content;
    min-width: 300px;
    max-width: min(360px, calc(100vw - 32px));
    padding: 18px 20px 16px;
    border-radius: 20px;
    background: var(--tm-white);
    box-shadow: 0 18px 48px rgba(0, 0, 0, 0.18);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(-6px);
    transition:
      opacity 0.2s ease,
      visibility 0.2s ease,
      transform 0.2s ease;
  }

  .top-mining__consulting-panel::before {
    content: '';
    position: absolute;
    top: -12px;
    right: 0;
    left: 0;
    height: 12px;
  }

  .top-mining__consulting-wrap:hover .top-mining__consulting-panel,
  .top-mining__consulting-wrap:focus-within .top-mining__consulting-panel {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
  }

  .top-mining__consulting-panel-link {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 7px 0;
    color: var(--tm-text-secondary);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    transition: color 0.18s ease;
  }

  .top-mining__consulting-panel-link-icon {
    flex: 0 0 auto;
    width: 18px;
    height: 18px;
    margin-top: 1px;
    object-fit: contain;
  }

  @media (hover: hover) {
    .top-mining__consulting-panel-link:hover,
    .top-mining__consulting-panel-link:focus-visible {
      color: var(--tm-orange-hover);
    }
  }

  .top-mining__consulting-panel-contacts {
    margin-top: 12px;
    padding-top: 14px;
    border-top: 1px solid var(--tm-border);
  }

  .top-mining__consulting-panel-compact-contacts {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
  }

  .top-mining__consulting-panel-compact-icons {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    flex: 0 0 auto;
  }

  .top-mining__consulting-panel-compact-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: linear-gradient(94.62deg, #ec5100 2.06%, #ff741f 93.25%);
    color: var(--tm-white);
    text-decoration: none;
  }

  .top-mining__consulting-panel-compact-icon svg {
    width: 18px;
    height: 18px;
  }

  .top-mining__consulting-panel-compact-phone {
    color: #141414;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
    text-decoration: none;
    white-space: nowrap;
  }

  .top-mining__header-inner {
    display: contents;
  }

  .top-mining__header {
    position: relative;
    z-index: 101;
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: clamp(24px, 3vw, 44px);
    align-items: start;
    width: 100%;
    margin: 0 auto;
    padding: 28px clamp(24px, 4vw, 68px) 32px;
    background: var(--tm-white);
    transition:
      background-color 0.25s ease,
      box-shadow 0.25s ease,
      padding 0.25s ease;
  }

  .top-mining__header--sticky {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 200;
    display: flex;
    justify-content: center;
    align-items: center;
    max-width: none;
    padding: 14px clamp(16px, 3vw, 32px);
    background: transparent;
    box-shadow: none;
  }

  .top-mining__header--sticky .top-mining__header-inner {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: clamp(16px, 2.5vw, 36px);
    width: 100%;
    max-width: 1440px;
    min-height: 58px;
    padding: 8px 14px 8px 18px;
    border-radius: 999px;
    background: var(--tm-white);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.22);
  }

  .top-mining__header--sticky .top-mining__logo-mark {
    width: 36px;
    height: 36px;
  }

  .top-mining__header--sticky .top-mining__logo-title {
    color: var(--tm-text-primary);
    font-size: clamp(24px, 2.2vw, 30px);
  }

  .top-mining__header--sticky .top-mining__nav-column {
    display: none;
  }

  .top-mining__header--sticky .top-mining__nav {
    display: flex;
    align-items: center;
    justify-content: center;
    grid-template-columns: unset;
  }

  .top-mining__header--sticky .top-mining__mobile-menu-footer {
    display: none;
  }

  .top-mining__header--sticky .top-mining__header-actions {
    align-self: center;
  }

  .top-mining__nav-compact {
    display: none;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: clamp(12px, 2vw, 32px);
  }

  .top-mining__header--sticky .top-mining__nav-compact {
    display: flex;
  }

  .top-mining__nav-compact-wrap {
    position: relative;
    z-index: 110;
  }

  .top-mining__nav-compact-link {
    display: inline-block;
    color: var(--tm-black);
    font-size: clamp(12px, 1.05vw, 14px);
    font-weight: 600;
    line-height: 1.2;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.18s ease;
  }

  .top-mining__nav-compact-panel {
    position: absolute;
    top: calc(100% + 12px);
    left: 50%;
    z-index: 120;
    box-sizing: border-box;
    width: max-content;
    min-width: 220px;
    max-width: min(320px, calc(100vw - 32px));
    padding: 14px 16px;
    border-radius: 18px;
    background: #f4f4f4;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.14);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translate(-50%, -6px);
    transition:
      opacity 0.2s ease,
      visibility 0.2s ease,
      transform 0.2s ease;
  }

  .top-mining__nav-compact-panel::before {
    content: '';
    position: absolute;
    top: -12px;
    right: 0;
    left: 0;
    height: 12px;
  }

  .top-mining__nav-compact-wrap:hover .top-mining__nav-compact-panel,
  .top-mining__nav-compact-wrap:focus-within .top-mining__nav-compact-panel {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translate(-50%, 0);
  }

  .top-mining__nav-compact-panel-link {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 7px 0;
    color: var(--tm-text-secondary);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.25;
    text-decoration: none;
    transition: color 0.18s ease;
  }

  .top-mining__nav-compact-panel-icon {
    flex: 0 0 auto;
    width: 17px;
    height: 17px;
    margin-top: 1px;
    color: var(--tm-text-subtle);
    transition: color 0.18s ease;
  }

  .top-mining__nav-compact-panel-icon--image {
    object-fit: contain;
  }

  .top-mining__nav-compact-panel-icon--ratings {
    width: 20px;
    height: 20px;
  }

  .top-mining__nav-compact-panel-divider {
    margin: 6px 0;
    border: 0;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
  }

  @media (hover: hover) {
    .top-mining__nav-compact-link:hover,
    .top-mining__nav-compact-link:focus-visible {
      color: var(--tm-orange-hover);
    }

    .top-mining__nav-compact-panel-link:hover,
    .top-mining__nav-compact-panel-link:focus-visible {
      color: var(--tm-orange-hover);
    }

    .top-mining__nav-compact-panel-link:hover .top-mining__nav-compact-panel-icon,
    .top-mining__nav-compact-panel-link:focus-visible .top-mining__nav-compact-panel-icon {
      color: var(--tm-orange-hover);
    }
  }

  .top-mining__header-actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    align-self: start;
    gap: 12px;
    overflow: visible;
  }

  .top-mining__header:not(.top-mining__header--sticky) .top-mining__consulting-wrap {
    display: none;
  }

  .top-mining__header--sticky .top-mining__header-actions {
    display: flex;
  }

  .top-mining__header-actions .top-mining-button--consulting {
    flex-shrink: 0;
    width: max-content !important;
    min-width: max-content !important;
    max-width: none !important;
    height: 42px !important;
    min-height: 42px !important;
    padding: 0 22px !important;
    border: 0 !important;
    border-radius: 999px !important;
    background: var(--tm-orange) !important;
    box-shadow: none !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    line-height: 1 !important;
    letter-spacing: 0.02em !important;
    white-space: nowrap !important;
    justify-content: center !important;
  }

  .top-mining__header-actions .top-mining-button--consulting .top-mining-button__inner {
    flex: 0 0 auto;
    justify-content: center;
  }

  .top-mining__header-actions .top-mining-button--consulting .top-mining-button__inner span,
  .top-mining__header-actions .top-mining-button--consulting .top-mining-button__inner div {
    justify-content: center;
    text-align: center;
  }

  .top-mining__header-actions .top-mining-button__inner {
    justify-content: center;
  }

  .top-mining__header-actions .top-mining-button__consulting-label {
    display: inline-block;
    line-height: 1;
    text-align: center;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .top-mining__header-actions .top-mining-button--consulting:hover,
  .top-mining__header-actions .top-mining-button--consulting:focus-visible {
    background: var(--tm-orange-dark) !important;
    border-color: var(--tm-orange-dark) !important;
    color: var(--tm-white) !important;
  }

  @media (hover: hover) {
    .top-mining__consulting-wrap:hover .top-mining-button--consulting,
    .top-mining__consulting-wrap:focus-within .top-mining-button--consulting {
      background: var(--tm-white) !important;
      border: 1px solid var(--tm-orange) !important;
      color: var(--tm-orange) !important;
      box-shadow: none !important;
    }

    .top-mining__consulting-wrap:hover .top-mining-button--consulting .top-mining-button__inner,
    .top-mining__consulting-wrap:hover .top-mining-button--consulting .top-mining-button__label,
    .top-mining__consulting-wrap:focus-within .top-mining-button--consulting .top-mining-button__inner,
    .top-mining__consulting-wrap:focus-within .top-mining-button--consulting .top-mining-button__label {
      color: var(--tm-orange) !important;
    }
  }

  .top-mining__logo {
    display: inline-flex;
    align-items: center;
    gap: 11px;
    color: var(--tm-text-primary);
    text-decoration: none;
  }

  .top-mining__logo-mark {
    width: 42px;
    height: 42px;
    object-fit: contain;
  }

  .top-mining__logo-text {
    display: grid;
    line-height: 0.85;
    text-transform: uppercase;
  }

  .top-mining__logo-title {
    color: var(--tm-text-primary);
    font-size: 36px;
    font-weight: 900;
    letter-spacing: -0.05em;
  }

  .top-mining__logo-subtitle {
    color: var(--tm-orange-dark);
    font-size: 14px;
    font-weight: 900;
    letter-spacing: -0.03em;
  }

  .top-mining__menu-toggle,
  .top-mining__mobile-menu-title,
  .top-mining__mobile-telegram {
    display: none;
  }

  .top-mining__header--simple-menu {
    position: fixed !important;
    top: 0;
    left: 0;
    right: 0;
    z-index: 300;
    display: flex !important;
    justify-content: center;
    align-items: center;
    max-width: none;
    padding: 0 12px;
    background: transparent !important;
    box-shadow: none;
  }

  .top-mining__header--simple-menu .top-mining__header-inner {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto !important;
    grid-template-areas: 'logo menu' !important;
    align-items: center;
    gap: 12px;
    width: 100%;
    max-width: none;
    min-height: 56px;
    padding: 12px 16px;
    border-radius: 0 0 22px 22px;
    background: var(--tm-white);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }

  .top-mining__header--simple-menu .top-mining__logo {
    grid-area: logo;
  }

  .top-mining__header--simple-menu .top-mining__menu-toggle {
    grid-area: menu;
    position: relative;
    z-index: 2;
    display: grid !important;
    align-content: center;
    gap: 6px;
    flex-shrink: 0;
    width: 28px;
    height: 28px;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: pointer;
    align-self: center;
  }

  .top-mining__header--simple-menu .top-mining__menu-toggle span {
    display: block;
    width: 28px;
    height: 2px;
    background: var(--tm-black);
  }

  .top-mining__header--simple-menu .top-mining__nav,
  .top-mining__header--simple-menu .top-mining__nav--desktop,
  .top-mining__header--simple-menu .top-mining__nav-compact,
  .top-mining__header--simple-menu .top-mining__header-actions,
  .top-mining__header--simple-menu .top-mining__mobile-menu-title,
  .top-mining__header--simple-menu .top-mining__mobile-nav,
  .top-mining__header--simple-menu .top-mining__nav-column {
    display: none !important;
  }

  .top-mining__header-shell:has(.top-mining__header--simple-menu) {
    position: relative;
    z-index: 300;
    background: transparent;
  }

  @media (min-width: 901px) {
    .top-mining__header--menu-open.top-mining__header--tablet-menu {
      position: fixed;
      inset: 0;
      z-index: 300;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      width: 100%;
      height: 100dvh;
      max-height: 100dvh;
      margin: 0;
      padding: 24px 40px 32px;
      border-radius: 0;
      background: var(--tm-white);
      overflow: hidden;
      overscroll-behavior: none;
      box-shadow: none;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__header-inner {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-template-areas:
        'logo . toggle'
        'nav nav nav';
      align-items: start;
      gap: 24px 32px;
      width: 100%;
      height: 100%;
      min-height: 0;
      max-height: 100%;
      padding: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__logo {
      grid-area: logo;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__menu-toggle {
      grid-area: toggle;
      position: relative;
      display: grid;
      place-items: center;
      width: 30px;
      height: 30px;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__menu-toggle span {
      display: block;
      position: absolute;
      top: 14px;
      left: 0;
      width: 30px;
      height: 2px;
      background: var(--tm-black);
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu
      .top-mining__menu-toggle
      span:first-child {
      transform: rotate(45deg);
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu
      .top-mining__menu-toggle
      span:nth-child(2) {
      opacity: 0;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu
      .top-mining__menu-toggle
      span:last-child {
      transform: rotate(-45deg);
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__mobile-nav {
      display: block !important;
      grid-area: nav;
      width: 100%;
      min-height: 0;
      overflow: auto;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__nav,
    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__nav--desktop,
    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__nav-compact,
    .top-mining__header--menu-open.top-mining__header--tablet-menu .top-mining__header-actions {
      display: none !important;
    }
  }

  .top-mining__mobile-menu-footer {
    display: none;
  }

  .top-mining__mobile-menu-locale {
    display: flex;
    justify-content: flex-start;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
  }

  .top-mining__nav {
    display: grid;
    grid-template-columns: 1.2fr 1fr 0.95fr 0.9fr 1.05fr;
    gap: clamp(20px, 2.5vw, 36px);
    min-width: 0;
  }

  .top-mining__nav-heading--consulting {
    margin-bottom: 18px;
  }

  .top-mining__consulting-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    max-width: 100%;
    padding: 5px 16px 5px 5px;
    border-radius: 999px;
    background: var(--tm-orange);
    color: var(--tm-white);
  }

  .top-mining__consulting-pill-badge {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: var(--tm-white);
  }

  .top-mining__consulting-pill-icon {
    width: 17px;
    height: 17px;
    object-fit: contain;
  }

  .top-mining__consulting-pill-label {
    font-size: 11px;
    font-weight: 800;
    line-height: 1;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  .top-mining__consulting-pill--panel {
    align-self: flex-start;
    margin-bottom: 14px;
    border: 1px solid var(--tm-orange);
    background: var(--tm-white);
    color: #303030;
    text-decoration: none;
  }

  .top-mining__nav-column--consulting .top-mining__nav-link {
    gap: 8px;
    margin-bottom: 10px;
    color: #303030;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.3;
  }

  .top-mining__nav-column--consulting .top-mining__nav-link-text {
    min-width: 0;
  }

  @media (hover: hover) {
    .top-mining__nav-column--consulting .top-mining__nav-link:hover,
    .top-mining__nav-column--consulting .top-mining__nav-link:focus-visible {
      color: var(--tm-orange-hover);
    }
  }

  .top-mining__nav-column-contacts {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px 12px;
    margin-top: 18px;
  }

  .top-mining__nav-contact-icons {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .top-mining__nav-contact-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: var(--tm-orange);
    color: var(--tm-white);
    text-decoration: none;
    transition: background-color 0.18s ease;
  }

  .top-mining__nav-contact-btn svg {
    width: 17px;
    height: 17px;
  }

  @media (hover: hover) {
    .top-mining__nav-contact-btn:hover,
    .top-mining__nav-contact-btn:focus-visible {
      background: var(--tm-orange-dark);
    }
  }

  .top-mining__nav-contact-phone {
    color: #141414;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -0.01em;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.18s ease;
  }

  @media (hover: hover) {
    .top-mining__nav-contact-phone:hover,
    .top-mining__nav-contact-phone:focus-visible {
      color: var(--tm-orange-hover);
    }
  }

  .top-mining__nav-heading {
    margin: 0 0 14px;
    color: var(--tm-text-primary);
    font-size: 15px;
    font-weight: 800;
    line-height: 1.15;
  }

  .top-mining__nav-heading-text {
    line-height: 1.15;
  }

  .top-mining__nav-heading-link {
    display: block;
    color: inherit;
    text-decoration: none;
    line-height: inherit;
  }

  .top-mining__nav-heading-arrow {
    display: none;
  }

  .top-mining__nav-link-icon--consulting {
    width: 20px;
    height: 20px;
    object-fit: contain;
  }

  .top-mining__mobile-menu-contacts {
    display: none;
  }

  .top-mining__nav-link {
    display: flex;
    align-items: flex-start;
    gap: 7px;
    margin-bottom: 8px;
    color: var(--tm-text-muted);
    font-size: 13px;
    font-weight: 500;
    line-height: 1.15;
    text-decoration: none;
    transition: color 0.18s ease;
  }

  .top-mining__nav-link-icon,
  .top-mining__nav-column svg {
    flex: 0 0 auto;
    width: 17px;
    height: 17px;
    color: var(--tm-text-subtle);
    transition: color 0.18s ease;
  }

  @media (hover: hover) {
    .top-mining__nav-link:hover,
    .top-mining__nav-link:focus-visible {
      color: var(--tm-orange-hover);
    }

    .top-mining__nav-link:hover :is(svg, .top-mining__nav-link-icon),
    .top-mining__nav-link:focus-visible :is(svg, .top-mining__nav-link-icon) {
      color: var(--tm-orange-hover);
    }
  }

  .top-mining__nav-link:active {
    color: var(--tm-orange-hover);
  }

  .top-mining__nav-link:active :is(svg, .top-mining__nav-link-icon) {
    color: var(--tm-orange-hover);
  }

  .top-mining__nav-telegram-icon {
    flex: 0 0 auto;
    width: 17px;
    height: 17px;
    object-fit: contain;
  }

  .top-mining__nav-top-icon {
    flex: 0 0 auto;
    width: 22px;
    height: 22px;
    object-fit: contain;
  }

  .top-mining__nav-link--group-start {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 1px solid var(--tm-border-dark);
  }

  .top-mining__nav-more {
    display: none !important;
  }

  @media (max-width: 1200px) {
    .top-mining__header {
      gap: 20px;
      padding: 24px 24px 28px;
    }

    .top-mining__logo {
      gap: 9px;
    }

    .top-mining__logo-mark {
      width: 36px;
      height: 36px;
    }

    .top-mining__logo-title {
      font-size: 30px;
    }

    .top-mining__logo-subtitle {
      font-size: 12px;
    }

    .top-mining__nav {
      grid-template-columns: 1.1fr 0.95fr 0.9fr 0.85fr 1fr;
      gap: 18px;
      min-width: 0;
    }

    .top-mining__nav-heading {
      margin-bottom: 12px;
      font-size: 14px;
      line-height: 1.15;
    }

    .top-mining__nav-link {
      gap: 6px;
      margin-bottom: 7px;
      font-size: 12px;
      line-height: 1.15;
    }

    .top-mining__nav-link-icon,
    .top-mining__nav-column svg,
    .top-mining__nav-telegram-icon {
      width: 15px;
      height: 15px;
    }

    .top-mining__nav-top-icon {
      width: 20px;
      height: 20px;
    }
  }

  @media (max-width: 900px) {
    .top-mining__consulting-backdrop,
    .top-mining__consulting-panel {
      display: none !important;
    }

    .top-mining__header-shell {
      width: 100%;
      background: transparent;
    }

    .top-mining__header-shell:has(.top-mining__header--sticky:not(.top-mining__header--menu-open)) {
      background: transparent;
    }

    .top-mining__header-shell:has(.top-mining__header--menu-open) {
      background: var(--tm-white);
    }

    .top-mining__header {
      position: relative;
      z-index: 20;
      display: flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      padding: 0 12px;
      background: transparent;
      box-sizing: border-box;
    }

    .top-mining__header--simple-menu,
    .top-mining__header--sticky.top-mining__header--simple-menu {
      position: fixed !important;
      top: 0;
      left: 0;
      right: 0;
      z-index: 300;
    }

    .top-mining__header-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas: 'logo menu';
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 56px;
      padding: 12px 16px;
      border-radius: 0 0 22px 22px;
      background: var(--tm-white);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
      box-sizing: border-box;
    }

    .top-mining__logo {
      grid-area: logo;
      min-width: 0;
    }

    .top-mining__logo-mark {
      width: 38px;
      height: 38px;
    }

    .top-mining__logo-title {
      font-size: 30px;
    }

    .top-mining__menu-toggle {
      grid-area: menu;
      position: relative;
      z-index: 2;
      display: grid;
      flex-shrink: 0;
      gap: 5px;
      width: 32px;
      height: 32px;
      margin-right: 0;
      padding: 0;
      border: 0;
      background: transparent;
      cursor: pointer;
      justify-self: end;
      align-self: center;
    }

    .top-mining__menu-toggle span {
      display: block;
      width: 28px;
      height: 2px;
      background: var(--tm-black);
      transition:
        transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
        opacity 0.2s ease;
    }

    .top-mining__mobile-menu-more-icon {
      width: 16px;
      height: 16px;
      transition: transform 0.2s ease;
    }

    .top-mining__mobile-menu-more-icon--open {
      transform: rotate(180deg);
    }

    .top-mining__mobile-menu-title,
    .top-mining__mobile-nav,
    .top-mining__header-actions,
    .top-mining__nav-compact,
    .top-mining__nav--desktop {
      display: none !important;
    }

    .top-mining__mobile-menu-locale {
      display: flex;
      justify-content: flex-start;
      margin-top: 16px;
      padding-top: 14px;
      border-top: 1px solid rgba(0, 0, 0, 0.08);
      flex-shrink: 0;
    }

    .top-mining__header--sticky {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 200;
      display: flex;
      justify-content: center;
      padding: 0 12px;
      background: transparent;
      box-shadow: none;
    }

    .top-mining__header--sticky .top-mining__header-inner {
      display: grid !important;
      grid-template-columns: minmax(0, 1fr) auto !important;
      grid-template-areas: 'logo menu' !important;
      align-items: center;
      gap: 12px;
      width: 100%;
      max-width: none;
      min-height: 56px;
      padding: 12px 16px;
      border-radius: 0 0 22px 22px;
      background: var(--tm-white);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    }

    .top-mining__header--sticky .top-mining__nav,
    .top-mining__header--sticky .top-mining__nav--desktop,
    .top-mining__header--sticky .top-mining__nav-compact,
    .top-mining__header--sticky .top-mining__header-actions,
    .top-mining__header--sticky .top-mining__mobile-menu-title,
    .top-mining__header--sticky .top-mining__mobile-nav,
    .top-mining__header--sticky .top-mining__nav-column {
      display: none !important;
    }

    .top-mining__header--menu-open {
      position: fixed;
      inset: 0;
      z-index: 300;
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100dvh;
      max-height: 100dvh;
      margin: 0;
      padding: 14px 18px 18px;
      border-radius: 0;
      background: var(--tm-white);
      overflow: hidden;
      overscroll-behavior: none;
      box-shadow: none;
      animation: top-mining-menu-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .top-mining__header--menu-open.top-mining__header--menu-closing {
      animation: top-mining-menu-out 0.28s cubic-bezier(0.4, 0, 0.2, 1) both;
    }

    .top-mining__header--menu-open .top-mining__header-inner {
      display: flex;
      flex-direction: column;
      flex: 1 1 auto;
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 0;
      max-height: 100%;
      padding: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
    }

    .top-mining__header--menu-open .top-mining__logo {
      position: sticky;
      top: 0;
      z-index: 3;
      align-self: flex-start;
      width: auto;
      flex-shrink: 0;
      padding-bottom: 8px;
      background: var(--tm-white);
    }

    .top-mining__header--menu-open .top-mining__logo-mark {
      width: 28px;
      height: 28px;
    }

    .top-mining__header--menu-open .top-mining__logo-title {
      font-size: 22px;
    }

    .top-mining__header--menu-open .top-mining__logo-subtitle {
      font-size: 9px;
    }

    .top-mining__header--menu-open .top-mining__menu-toggle {
      position: fixed;
      top: 14px;
      right: 16px;
      z-index: 400;
      width: 26px;
      height: 26px;
      gap: 0;
    }

    .top-mining__header--menu-open .top-mining__menu-toggle span {
      position: absolute;
      top: 12px;
      left: 0;
      width: 26px;
      height: 2px;
      background: var(--tm-black);
    }

    .top-mining__header--menu-open .top-mining__menu-toggle span:first-child {
      transform: rotate(45deg);
    }

    .top-mining__header--menu-open .top-mining__menu-toggle span:nth-child(2) {
      opacity: 0;
    }

    .top-mining__header--menu-open .top-mining__menu-toggle span:last-child {
      transform: rotate(-45deg);
    }

    .top-mining__header--menu-open .top-mining__mobile-menu-title {
      display: block !important;
      width: 100%;
      margin: 22px 0 0;
      padding: 0;
      margin-block-end: 0;
      opacity: 1;
      transform: none;
      pointer-events: auto;
      flex-shrink: 0;
    }

    .top-mining__header--menu-open .top-mining__mobile-nav {
      display: flex !important;
      flex-direction: column;
      flex: 1 1 auto;
      min-height: 0;
      width: calc(100% + 36px);
      margin: 0 -18px;
      padding: 14px 18px 0;
      border-top: 1px solid var(--tm-black);
      border-radius: 22px 22px 0 0;
      background: var(--tm-white);
      overflow: hidden;
      box-sizing: border-box;
      will-change: transform, opacity;
    }

    .tm-mobile-nav-enter-active {
      transition:
        opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .tm-mobile-nav-leave-active {
      transition:
        opacity 0.26s cubic-bezier(0.4, 0, 0.2, 1),
        transform 0.26s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .tm-mobile-nav-enter-from,
    .tm-mobile-nav-leave-to {
      opacity: 0;
      transform: translateY(18px);
    }

    .tm-mobile-nav-enter-to,
    .tm-mobile-nav-leave-from {
      opacity: 1;
      transform: translateY(0);
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item,
    .tm-mobile-nav-enter-active .top-mining__mobile-menu-locale {
      animation: top-mining-menu-content-in 0.42s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item:nth-child(1) {
      animation-delay: 0.04s;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item:nth-child(2) {
      animation-delay: 0.09s;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item:nth-child(3) {
      animation-delay: 0.14s;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item:nth-child(4) {
      animation-delay: 0.19s;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-item:nth-child(5) {
      animation-delay: 0.24s;
    }

    .tm-mobile-nav-enter-active .top-mining__mobile-menu-locale {
      animation-delay: 0.3s;
    }

    .tm-mobile-menu-title-enter-active,
    .tm-mobile-menu-title-leave-active {
      transition:
        opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
        transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .tm-mobile-menu-title-enter-from,
    .tm-mobile-menu-title-leave-to {
      opacity: 0;
      transform: translateY(10px) scale(0.98);
    }

    .tm-mobile-menu-title-enter-to,
    .tm-mobile-menu-title-leave-from {
      opacity: 1;
      transform: translateY(0) scale(1);
    }

    @media (prefers-reduced-motion: reduce) {
      .top-mining__header--menu-open,
      .top-mining__header--menu-open.top-mining__header--menu-closing,
      .tm-mobile-nav-enter-active,
      .tm-mobile-nav-leave-active,
      .tm-mobile-menu-title-enter-active,
      .tm-mobile-menu-title-leave-active,
      .tm-mobile-nav-enter-active .top-mining__mobile-menu-item,
      .tm-mobile-nav-enter-active .top-mining__mobile-menu-locale {
        animation: none !important;
        transition: none !important;
      }
    }

    .top-mining__mobile-menu-scroll {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior: contain;
    }

    .top-mining__mobile-menu-list {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .top-mining__mobile-menu-item {
      flex-shrink: 1;
    }

    .top-mining__mobile-menu-section-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin: 0 0 6px;
      color: #141414;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.15;
      letter-spacing: -0.02em;
      text-decoration: none;
      text-transform: uppercase;
    }

    .top-mining__mobile-menu-section-arrow {
      flex-shrink: 0;
      width: 14px;
      height: 14px;
      object-fit: contain;
      display: block;
    }

    .top-mining__mobile-menu-wrap {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      column-gap: 20px;
      row-gap: 2px;
      align-items: start;
    }

    .top-mining__mobile-menu-wrap--phone-columns {
      display: flex;
      align-items: flex-start;
      gap: 20px;
    }

    .top-mining__mobile-menu-wrap--single {
      display: block;
    }

    .top-mining__mobile-menu-column {
      display: flex;
      flex: 1 1 0;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .top-mining__mobile-menu-group {
      display: contents;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .top-mining__mobile-menu-group-item {
      margin: 0;
      min-width: 0;
    }

    .top-mining__mobile-menu-item--consulting .top-mining__mobile-menu-wrap,
    .top-mining__mobile-menu-wrap--single {
      display: block;
    }

    .top-mining__mobile-menu-item--consulting .top-mining__mobile-menu-column,
    .top-mining__mobile-menu-wrap--single .top-mining__mobile-menu-column {
      flex: none;
      width: 100%;
    }

    .top-mining__mobile-menu-link {
      display: flex;
      align-items: flex-start;
      gap: 7px;
      margin: 0;
      padding: 2px 0;
      color: var(--tm-text-secondary);
      font-size: 13px;
      font-weight: 500;
      line-height: 1.2;
      letter-spacing: -0.01em;
      text-decoration: none;
    }

    .top-mining__mobile-menu-link span {
      min-width: 0;
    }

    .top-mining__mobile-menu-link-icon {
      flex-shrink: 0;
      width: 16px;
      height: 16px;
      color: var(--tm-text-subtle);
    }

    .top-mining__mobile-menu-link-icon--image {
      width: 17px;
      height: 17px;
      object-fit: contain;
    }

    .top-mining__mobile-menu-link-icon--consulting {
      width: 17px;
      height: 17px;
      object-fit: contain;
    }

    .top-mining__mobile-menu-more {
      display: none;
    }

    .top-mining__mobile-menu-contacts {
      display: block;
      margin-top: 12px;
      width: 100%;
    }

    .top-mining__mobile-menu-contacts--consulting {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 14px;
      padding-top: 12px;
      border-top: 1px solid #d9d9d9;
    }

    .top-mining__mobile-menu-contact-icons {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }

    .top-mining__mobile-menu-contact-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: linear-gradient(94.62deg, #ec5100 2.06%, #ff741f 93.25%);
      color: #fff;
      text-decoration: none;
    }

    .top-mining__mobile-menu-contact-btn svg {
      width: 20px;
      height: 20px;
    }

    .top-mining__mobile-menu-contact-phone {
      color: #303030;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
      text-decoration: none;
      white-space: nowrap;
    }

    @media (hover: hover) {
      .top-mining__header--menu-open .top-mining__mobile-menu-link:hover,
      .top-mining__header--menu-open .top-mining__mobile-menu-link:focus-visible {
        color: var(--tm-orange-hover);
      }
    }

    @keyframes top-mining-menu-in {
      from {
        opacity: 0;
        transform: translateY(-12px) scale(0.985);
      }

      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }

    @keyframes top-mining-menu-out {
      from {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      to {
        opacity: 0;
        transform: translateY(-10px) scale(0.985);
      }
    }

    @keyframes top-mining-menu-content-in {
      from {
        opacity: 0;
        transform: translateY(14px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .top-mining__header-shell:has(.top-mining__header--tablet-menu) {
      background: transparent;
    }

    .top-mining__header--menu-open.top-mining__header--tablet-menu {
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: stretch;
      width: 100%;
      height: 100dvh;
      max-height: 100dvh;
      padding: 12px 16px 18px;
      background: rgba(0, 0, 0, 0.58);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior: contain;
      box-shadow: none;
    }

    .top-mining__header--tablet-menu .top-mining__header-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-rows: auto auto;
      grid-template-areas:
        'logo toggle'
        'nav nav';
      gap: 10px;
      align-content: start;
      width: 100%;
      height: auto;
      min-height: 0;
      max-height: none;
      padding: 0;
      background: transparent;
      box-shadow: none;
    }

    .top-mining__header--tablet-menu .top-mining__header-inner::before {
      content: '';
      grid-column: 1 / -1;
      grid-row: 1;
      z-index: 0;
      min-height: 58px;
      border-radius: 999px;
      background: var(--tm-white);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
    }

    .top-mining__header--tablet-menu .top-mining__nav--desktop,
    .top-mining__header--tablet-menu .top-mining__header-actions {
      display: none !important;
    }

    .top-mining__header--tablet-menu .top-mining__logo {
      position: relative;
      z-index: 1;
      grid-area: logo;
      grid-row: 1;
      align-self: center;
      margin: 0;
      padding: 10px 0 10px 20px;
      background: transparent;
    }

    .top-mining__header--tablet-menu .top-mining__logo-mark {
      width: 34px;
      height: 34px;
    }

    .top-mining__header--tablet-menu .top-mining__logo-title {
      font-size: 28px;
    }

    .top-mining__header--tablet-menu .top-mining__logo-subtitle {
      font-size: 11px;
    }

    .top-mining__header--tablet-menu .top-mining__menu-toggle {
      position: relative;
      top: auto;
      right: auto;
      z-index: 1;
      grid-area: toggle;
      grid-row: 1;
      justify-self: end;
      align-self: center;
      width: 50px;
      height: 30px;
      margin: 0;
      padding: 10px 20px 10px 0;
    }

    .top-mining__header--tablet-menu .top-mining__menu-toggle span {
      top: 14px;
      width: 30px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-nav {
      display: block !important;
      grid-area: nav;
      flex: none;
      width: 100%;
      min-height: 0;
      max-height: calc(100dvh - 96px);
      margin: 0;
      padding: 24px 28px 28px;
      border: 0;
      border-radius: 28px;
      background: var(--tm-surface-light);
      overflow-x: hidden;
      overflow-y: auto;
      box-sizing: border-box;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-scroll {
      flex: none;
      min-height: 0;
      overflow: visible;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      height: auto;
      justify-content: flex-start;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-item {
      padding: 12px 0 14px;
      border-bottom: 1px solid #d9d9d9;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-item:last-child {
      padding-bottom: 0;
      border-bottom: 0;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-section-title {
      margin: 0 0 10px;
      padding-bottom: 10px;
      border-bottom: 1px solid #d4d4d4;
      color: var(--tm-black);
      font-family: 'Unbounded', 'Segoe UI', system-ui, sans-serif;
      font-size: clamp(18px, 2.6vw, 24px);
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.05em;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-section-arrow {
      width: 16px;
      height: 16px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-wrap {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      column-gap: 24px;
      row-gap: 8px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-item--ratings .top-mining__mobile-menu-wrap,
    .top-mining__header--tablet-menu .top-mining__mobile-menu-item--articles .top-mining__mobile-menu-wrap {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-item--calculator .top-mining__mobile-menu-wrap {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-item--consulting .top-mining__mobile-menu-wrap {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      row-gap: 8px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-link {
      gap: 8px;
      font-size: 14px;
      line-height: 1.24;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-contacts {
      margin-top: 14px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-contacts--consulting {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      width: auto;
      margin-top: 18px;
      padding-top: 0;
      border-top: 0;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-contact-btn {
      width: 48px;
      height: 48px;
    }

    .top-mining__header--tablet-menu .top-mining__mobile-menu-contact-phone {
      font-size: 18px;
    }
  }

  @media (max-width: 560px) {
    .top-mining {
      --mobile-frame-width: 100%;
      background: var(--tm-white);
    }

    .top-mining__header {
      width: 100%;
      min-height: auto;
      margin: 0;
      border-radius: 0;
      background: transparent;
    }

    .top-mining__header--sticky {
      background: transparent;
    }

    .top-mining__header-inner {
      min-height: 52px;
      padding: 10px 14px;
      border-radius: 0 0 22px 22px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    }

    .top-mining__header--sticky .top-mining__header-inner {
      border-radius: 0 0 22px 22px;
    }

    .top-mining__header--menu-open {
      padding: 10px 16px 10px;
      background: var(--tm-white);
    }

    .top-mining__header-shell:has(.top-mining__header--menu-open) {
      background: var(--tm-white);
    }

    .top-mining__header--menu-open .top-mining__header-inner {
      min-height: 0;
      height: 100%;
      max-height: 100%;
      padding: 0;
      border-radius: 0;
      background: transparent;
    }

    .top-mining__header--menu-open .top-mining__menu-toggle {
      top: 12px;
      right: 14px;
    }

    .top-mining__header--menu-open .top-mining__mobile-menu-more {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 8px 0 0;
      padding: 0;
      border: 0;
      background: transparent;
      color: var(--tm-text-secondary);
      font-family: inherit;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      cursor: pointer;
    }

    .top-mining__header--menu-open .top-mining__mobile-menu-title {
      margin: 18px 0 0;
      position: relative;
      padding: 0;
      top: 17px;
    }

    @media (max-height: 740px) {
      .top-mining__header--menu-open .top-mining__mobile-menu-title {
        margin: 14px 0 0;
      }

      .top-mining__header--menu-open .top-mining__mobile-nav {
        padding-top: 8px;
      }

      .top-mining__mobile-menu-section-title {
        margin-bottom: 4px;
        font-size: 13px;
      }

      .top-mining__mobile-menu-link {
        font-size: 12px;
        line-height: 1.15;
        padding: 1px 0;
      }

      .top-mining__mobile-menu-wrap {
        column-gap: 16px;
        row-gap: 1px;
      }

      .top-mining__mobile-menu-contacts {
        margin-top: 8px;
      }

      .top-mining__mobile-menu-contacts--consulting {
        gap: 8px;
      }
    }

    .top-mining__logo {
      gap: 9px;
      margin-bottom: 0;
    }

    .top-mining__logo-mark {
      width: 31px;
      height: 31px;
    }

    .top-mining__logo-title {
      font-size: 27px;
    }

    .top-mining__logo-subtitle {
      font-size: 10px;
    }

    .top-mining__menu-toggle {
      position: relative;
      top: auto;
      right: auto;
      margin-right: 2px;
    }
  }
</style>
