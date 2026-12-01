import { ref } from 'vue'

const CONSENT_STORAGE_KEY = 'blustoodio_cookie_consent_v1'
// Garante Privacy 2021 Guidelines: re-prompt consent after 6 months (180 days)
const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000

const hasDecided = ref(false)
const mediaConsent = ref(false)
const isBannerOpen = ref(false)
const isPreferencesOpen = ref(false)

// Legal / Colophon modal state
const isLegalOpen = ref(false)
const activeLegalTab = ref('privacy') // 'privacy' | 'cookies' | 'legal'

function loadStoredConsent() {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY)
    if (!raw) {
      hasDecided.value = false
      mediaConsent.value = false
      isBannerOpen.value = true
      return
    }
    const parsed = JSON.parse(raw)
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      parsed.version === 1 &&
      typeof parsed.timestamp === 'number' &&
      Date.now() - parsed.timestamp < CONSENT_MAX_AGE_MS
    ) {
      hasDecided.value = true
      mediaConsent.value = Boolean(parsed.media)
      isBannerOpen.value = false
    } else {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY)
      hasDecided.value = false
      mediaConsent.value = false
      isBannerOpen.value = true
    }
  } catch {
    hasDecided.value = false
    mediaConsent.value = false
    isBannerOpen.value = true
  }
}

function persistConsent(allowMedia) {
  hasDecided.value = true
  mediaConsent.value = Boolean(allowMedia)
  isBannerOpen.value = false
  isPreferencesOpen.value = false

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({
          version: 1,
          media: mediaConsent.value,
          timestamp: Date.now()
        })
      )
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    window.dispatchEvent(
      new CustomEvent('consent-updated', { detail: { media: mediaConsent.value } })
    )
  }
}

loadStoredConsent()

export function useConsent() {
  const acceptAll = () => {
    persistConsent(true)
  }

  const rejectAll = () => {
    persistConsent(false)
  }

  // Closing the banner via "X" preserves default settings (strictly necessary only)
  const dismissWithDefault = () => {
    persistConsent(false)
  }

  const savePreferences = (allowMedia) => {
    persistConsent(Boolean(allowMedia))
  }

  const openPreferences = () => {
    isPreferencesOpen.value = true
    isBannerOpen.value = true
  }

  const closeBanner = () => {
    isBannerOpen.value = false
    isPreferencesOpen.value = false
  }

  const openLegal = (tab = 'privacy') => {
    activeLegalTab.value = ['privacy', 'cookies', 'legal'].includes(tab) ? tab : 'privacy'
    isLegalOpen.value = true
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('modal-open'))
    }
  }

  const closeLegal = () => {
    isLegalOpen.value = false
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('modal-close'))
    }
  }

  return {
    hasDecided,
    mediaConsent,
    isBannerOpen,
    isPreferencesOpen,
    isLegalOpen,
    activeLegalTab,
    acceptAll,
    rejectAll,
    dismissWithDefault,
    savePreferences,
    openPreferences,
    closeBanner,
    openLegal,
    closeLegal
  }
}
