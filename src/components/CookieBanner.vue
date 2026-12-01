<template>
  <transition name="banner-slide">
    <aside
      v-if="isBannerOpen && (!isOnLegalPage || isPreferencesOpen)"
      role="dialog"
      aria-modal="false"
      :aria-label="lang === 'it' ? 'Gestione cookie e privacy' : 'Cookie and privacy preferences'"
      class="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:bottom-24 z-[99990] md:w-[440px] max-w-[calc(100vw-2rem)] bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/15 rounded-2xl p-5 md:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.9)] text-white pointer-events-auto select-text"
    >
      <!-- Header + Required Top-Right Close Button (maintains default: necessary only) -->
      <div class="flex items-start justify-between gap-4 mb-3">
        <div class="flex flex-col gap-1">
          <span class="font-mono text-[10px] tracking-[0.25em] uppercase text-[#e4ef39]">
            {{ lang === 'it' ? 'Privacy & Cookie' : 'Privacy & Cookies' }}
          </span>
          <h2 class="font-archivo text-base md:text-lg uppercase tracking-tight leading-tight">
            {{ isPreferencesOpen
              ? (lang === 'it' ? 'Personalizza preferenze' : 'Customize preferences')
              : (lang === 'it' ? 'Preferenze sui cookie' : 'Cookie preferences') }}
          </h2>
        </div>

        <button
          type="button"
          @click="dismissWithDefault"
          :aria-label="lang === 'it' ? 'Chiudi mantenendo solo i cookie necessari' : 'Close keeping only necessary cookies'"
          :title="lang === 'it' ? 'Chiudi (solo necessari)' : 'Close (necessary only)'"
          class="w-8 h-8 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 text-white/70 hover:text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
        >
          <span class="text-sm leading-none">✕</span>
        </button>
      </div>

      <!-- Default Summary View -->
      <div v-if="!isPreferencesOpen">
        <p class="font-varela text-xs leading-relaxed text-white/75 mb-4">
          <template v-if="lang === 'it'">
            Questo portfolio utilizza archiviazione tecnica necessaria per ricordare la tua scelta e statistiche anonime <em>cookieless</em> (Vercel Analytics). Solo con il tuo consenso attiviamo <strong>YouTube</strong> per la musica e le copertine della playlist (Google LLC, possibili cookie di terze parti e trasmissione IP). Chiudendo con <strong>✕</strong> o rifiutando continuerai senza YouTube.
          </template>
          <template v-else>
            This portfolio uses necessary local storage for your choice and anonymous <em>cookieless</em> metrics (Vercel Analytics). Only with your consent do we load <strong>YouTube</strong> for music playback and playlist thumbnails (Google LLC, third-party cookies &amp; IP transfer). Closing with <strong>✕</strong> or rejecting keeps YouTube disabled.
          </template>
        </p>

        <div class="flex flex-wrap items-center gap-x-4 gap-y-1 mb-4 font-mono text-[10px] uppercase tracking-[0.15em]">
          <router-link to="/privacy" class="text-white/60 hover:text-[#e4ef39] underline underline-offset-4 transition-colors">
            Privacy Policy
          </router-link>
          <router-link to="/cookies" class="text-white/60 hover:text-[#e4ef39] underline underline-offset-4 transition-colors">
            Cookie Policy
          </router-link>
          <router-link to="/legal" class="text-white/60 hover:text-[#e4ef39] underline underline-offset-4 transition-colors">
            {{ lang === 'it' ? 'Note Legali' : 'Legal Notice' }}
          </router-link>
        </div>

        <!-- Equal-prominence action buttons (Garante Privacy compliant) -->
        <div class="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            @click="rejectAll"
            class="px-3 py-2.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 text-white font-mono text-[10px] tracking-[0.15em] uppercase font-semibold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Rifiuta tutto' : 'Reject all' }}
          </button>
          <button
            type="button"
            @click="acceptAll"
            class="px-3 py-2.5 rounded-full border border-white bg-white hover:bg-[#e4ef39] hover:border-[#e4ef39] text-black font-mono text-[10px] tracking-[0.15em] uppercase font-bold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Accetta tutto' : 'Accept all' }}
          </button>
        </div>

        <button
          type="button"
          @click="isPreferencesOpen = true"
          class="w-full mt-2.5 px-3 py-2 rounded-full border border-white/10 hover:border-white/30 text-white/70 hover:text-white font-mono text-[10px] tracking-[0.18em] uppercase transition-all cursor-pointer text-center"
        >
          {{ lang === 'it' ? 'Personalizza scelte' : 'Customize choices' }}
        </button>
      </div>

      <!-- Granular Preferences Panel -->
      <div v-else class="flex flex-col gap-3">
        <!-- Category 1: Strictly Necessary -->
        <div class="p-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
          <div class="flex items-center justify-between gap-2 mb-1">
            <span class="font-mono text-[11px] uppercase tracking-wider font-bold text-white">
              {{ lang === 'it' ? 'Tecnici & Analisi Cookieless' : 'Technical & Cookieless Metrics' }}
            </span>
            <span class="font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/10 text-white/70">
              {{ lang === 'it' ? 'Sempre attivi' : 'Always active' }}
            </span>
          </div>
          <p class="font-varela text-[11px] text-white/60 leading-relaxed">
            {{ lang === 'it'
              ? 'Memorizza lo stato del tuo consenso in locale e permette statistiche aggregate prive di cookie tramite Vercel Web Analytics.'
              : 'Stores your consent choice locally and supports cookie-free aggregated metrics via Vercel Web Analytics.' }}
          </p>
        </div>

        <!-- Category 2: External Media (YouTube) -->
        <div class="p-3.5 rounded-xl border border-white/10 bg-white/[0.03]">
          <div class="flex items-center justify-between gap-3 mb-1">
            <label for="consent-media-toggle" class="font-mono text-[11px] uppercase tracking-wider font-bold text-white cursor-pointer">
              {{ lang === 'it' ? 'Media esterni (YouTube)' : 'External Media (YouTube)' }}
            </label>
            <button
              id="consent-media-toggle"
              type="button"
              role="switch"
              :aria-checked="localMediaToggle"
              @click="localMediaToggle = !localMediaToggle"
              class="relative w-11 h-6 rounded-full border transition-colors cursor-pointer shrink-0"
              :class="localMediaToggle ? 'bg-[#e4ef39] border-[#e4ef39]' : 'bg-white/10 border-white/25'"
            >
              <span
                class="block w-4 h-4 rounded-full transition-transform"
                :class="localMediaToggle ? 'translate-x-5 bg-black' : 'translate-x-1 bg-white'"
              ></span>
            </button>
          </div>
          <p class="font-varela text-[11px] text-white/60 leading-relaxed">
            {{ lang === 'it'
              ? 'Abilita il player YouTube (youtube-nocookie.com) e le anteprime della playlist. Comporta connessione a Google LLC (USA) e possibili cookie di terze parti.'
              : 'Enables the YouTube player (youtube-nocookie.com) and playlist thumbnails. Involves connecting to Google LLC (US) and possible third-party cookies.' }}
          </p>
        </div>

        <div class="grid grid-cols-2 gap-2.5 mt-1">
          <button
            type="button"
            @click="rejectAll"
            class="px-3 py-2.5 rounded-full border border-white/25 bg-white/5 hover:bg-white/15 text-white font-mono text-[10px] tracking-[0.15em] uppercase font-semibold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Rifiuta tutto' : 'Reject all' }}
          </button>
          <button
            type="button"
            @click="savePreferences(localMediaToggle)"
            class="px-3 py-2.5 rounded-full border border-white bg-white hover:bg-[#e4ef39] hover:border-[#e4ef39] text-black font-mono text-[10px] tracking-[0.15em] uppercase font-bold transition-all cursor-pointer text-center"
          >
            {{ lang === 'it' ? 'Salva scelte' : 'Save choices' }}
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
  acceptAll,
  rejectAll,
  dismissWithDefault,
  savePreferences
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
  transition: opacity 0.35s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.banner-slide-enter-from,
.banner-slide-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
