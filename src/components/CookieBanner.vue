<template>
  <transition name="banner-slide">
    <aside
      v-if="isBannerOpen && !isLegalOpen && !isOnLegalPage"
      role="dialog"
      aria-modal="false"
      :aria-label="lang === 'it' ? 'Preferenze cookie' : 'Cookie preferences'"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-12 md:bottom-24 z-[99990] md:w-[360px] max-w-[calc(100vw-2rem)] bg-black/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 md:p-5 shadow-2xl text-white pointer-events-auto select-text"
    >
      <!-- Top row: Minimal Title + Mandatory Top-Right Close Button -->
      <div class="flex items-center justify-between gap-3 mb-2">
        <span class="font-mono text-[9px] tracking-[0.25em] uppercase text-white/45">
          {{ isPreferencesOpen
            ? (lang === 'it' ? 'Preferenze Cookie' : 'Cookie Settings')
            : (lang === 'it' ? 'Cookie & Media' : 'Cookies & Media') }}
        </span>

        <button
          type="button"
          @click="dismissWithDefault"
          :aria-label="lang === 'it' ? 'Chiudi mantenendo solo i cookie necessari' : 'Close keeping only necessary cookies'"
          class="w-6 h-6 rounded-full border border-white/10 hover:border-white/30 text-white/50 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <span class="text-[11px] leading-none">✕</span>
        </button>
      </div>

      <!-- Compact Initial View -->
      <div v-if="!isPreferencesOpen">
        <p class="font-sans text-[11px] leading-relaxed text-white/65 mb-3">
          <template v-if="lang === 'it'">
            Usiamo statistiche anonime senza cookie. Solo con il tuo consenso carichiamo <strong>YouTube</strong> per la playlist musicale (cookie di terze parti e IP verso Google). Chiudendo con <strong>✕</strong> continui senza YouTube.
          </template>
          <template v-else>
            We use cookieless anonymous analytics. Only with your consent do we load <strong>YouTube</strong> for music playback (third-party cookies &amp; IP to Google). Closing with <strong>✕</strong> keeps YouTube disabled.
          </template>
        </p>

        <div class="flex items-center gap-3 mb-3.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/40">
          <button type="button" @click="openLegal('privacy')" class="hover:text-white underline underline-offset-4 transition-colors cursor-pointer">
            Privacy
          </button>
          <span>·</span>
          <button type="button" @click="openLegal('cookies')" class="hover:text-white underline underline-offset-4 transition-colors cursor-pointer">
            Cookie
          </button>
          <span>·</span>
          <button type="button" @click="openLegal('legal')" class="hover:text-white underline underline-offset-4 transition-colors cursor-pointer">
            {{ lang === 'it' ? 'Note' : 'Legal' }}
          </button>
        </div>

        <!-- Equal-prominence monochrome buttons -->
        <div class="grid grid-cols-2 gap-2">
          <button
            type="button"
            @click="rejectAll"
            class="px-3 py-2 rounded-full border border-white/20 hover:border-white/50 bg-transparent text-white/85 hover:text-white font-mono text-[9px] tracking-[0.18em] uppercase transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Rifiuta' : 'Reject' }}
          </button>
          <button
            type="button"
            @click="acceptAll"
            class="px-3 py-2 rounded-full border border-white bg-white hover:bg-white/90 text-black font-mono text-[9px] tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Accetta' : 'Accept' }}
          </button>
        </div>

        <button
          type="button"
          @click="isPreferencesOpen = true"
          class="w-full mt-2 pt-1 text-white/40 hover:text-white/80 font-mono text-[9px] tracking-[0.2em] uppercase transition-colors cursor-pointer text-center"
        >
          {{ lang === 'it' ? 'Personalizza' : 'Customize' }}
        </button>
      </div>

      <!-- Compact Granular Preferences View -->
      <div v-else class="flex flex-col gap-2.5">
        <div class="py-2 border-t border-white/10 flex items-center justify-between gap-3">
          <div>
            <span class="font-mono text-[9px] uppercase tracking-wider text-white/85 block">
              {{ lang === 'it' ? 'Tecnici & Cookieless' : 'Necessary & Cookieless' }}
            </span>
            <span class="font-sans text-[10px] text-white/45">
              {{ lang === 'it' ? 'Consenso locale & Vercel Analytics' : 'Local choice & Vercel Analytics' }}
            </span>
          </div>
          <span class="font-mono text-[9px] uppercase tracking-widest text-white/40">ON</span>
        </div>

        <div class="py-2 border-t border-b border-white/10 flex items-center justify-between gap-3">
          <div>
            <label for="consent-media-toggle" class="font-mono text-[9px] uppercase tracking-wider text-white/85 block cursor-pointer">
              YouTube Media
            </label>
            <span class="font-sans text-[10px] text-white/45">
              {{ lang === 'it' ? 'Audio playlist e copertine' : 'Playlist audio & thumbnails' }}
            </span>
          </div>
          <button
            id="consent-media-toggle"
            type="button"
            role="switch"
            :aria-checked="localMediaToggle"
            @click="localMediaToggle = !localMediaToggle"
            class="px-3 py-1 rounded-full border font-mono text-[9px] tracking-[0.18em] uppercase transition-colors cursor-pointer shrink-0"
            :class="localMediaToggle ? 'border-white bg-white text-black font-semibold' : 'border-white/25 text-white/55 hover:border-white/50'"
          >
            {{ localMediaToggle ? 'ON' : 'OFF' }}
          </button>
        </div>

        <div class="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            @click="rejectAll"
            class="px-3 py-2 rounded-full border border-white/20 hover:border-white/50 text-white/85 font-mono text-[9px] tracking-[0.18em] uppercase transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Rifiuta' : 'Reject' }}
          </button>
          <button
            type="button"
            @click="savePreferences(localMediaToggle)"
            class="px-3 py-2 rounded-full border border-white bg-white hover:bg-white/90 text-black font-mono text-[9px] tracking-[0.18em] uppercase font-semibold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Salva' : 'Save' }}
          </button>
        </div>
      </div>
    </aside>
  </transition>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useLang } from '../composables/useLang.js'
import { useConsent } from '../composables/useConsent.js'

const route = useRoute()
const { lang } = useLang()
const {
  mediaConsent,
  isBannerOpen,
  isPreferencesOpen,
  isLegalOpen,
  acceptAll,
  rejectAll,
  dismissWithDefault,
  savePreferences,
  openLegal
} = useConsent()

const isOnLegalPage = computed(() => ['/privacy', '/cookies', '/legal'].includes(route.path))
const localMediaToggle = ref(mediaConsent.value)

watch(isBannerOpen, (open) => {
  if (open) {
    localMediaToggle.value = mediaConsent.value
  }
})

watch(mediaConsent, (val) => {
  localMediaToggle.value = val
})
</script>

<style scoped>
.banner-slide-enter-active,
.banner-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.banner-slide-enter-from,
.banner-slide-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
</style>
