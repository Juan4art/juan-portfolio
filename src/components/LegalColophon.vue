<template>
  <transition name="colophon-fade">
    <div
      v-if="isVisible"
      class="fixed inset-0 z-[99995] bg-[#050505]/95 backdrop-blur-md text-white overflow-y-auto overscroll-contain custom-scrollbar select-text"
      @click.self="handleClose"
    >
      <div class="w-full max-w-2xl mx-auto px-6 md:px-10 py-10 md:py-16 min-h-screen flex flex-col" @click.self="handleClose">

        <!-- Minimal Top Bar -->
        <div class="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div class="flex items-center gap-4">
            <span class="font-mono text-[10px] tracking-[0.28em] uppercase text-white/40">
              Colophon // Blu Stoodio
            </span>
          </div>

          <div class="flex items-center gap-6">
            <button
              type="button"
              @click="toggleLang"
              class="font-mono text-[10px] tracking-[0.22em] uppercase text-white/40 hover:text-white transition-colors cursor-pointer"
            >
              <span :class="lang === 'it' ? 'text-white underline underline-offset-4' : ''">IT</span>
              <span class="mx-1.5 opacity-40">/</span>
              <span :class="lang === 'en' ? 'text-white underline underline-offset-4' : ''">EN</span>
            </button>

            <button
              type="button"
              @click="handleClose"
              class="text-white/50 hover:text-white uppercase font-mono text-[10px] tracking-[0.25em] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>{{ lang === 'it' ? 'Chiudi' : 'Close' }}</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Minimal Text Tabs -->
        <div class="flex flex-wrap items-center gap-6 pt-6 pb-8 font-mono text-[11px] tracking-[0.22em] uppercase">
          <button
            type="button"
            @click="setTab('privacy')"
            class="transition-colors cursor-pointer"
            :class="currentTab === 'privacy' ? 'text-white underline underline-offset-[6px]' : 'text-white/35 hover:text-white/75'"
          >
            Privacy
          </button>
          <span class="text-white/15">·</span>
          <button
            type="button"
            @click="setTab('cookies')"
            class="transition-colors cursor-pointer"
            :class="currentTab === 'cookies' ? 'text-white underline underline-offset-[6px]' : 'text-white/35 hover:text-white/75'"
          >
            Cookie
          </button>
          <span class="text-white/15">·</span>
          <button
            type="button"
            @click="setTab('legal')"
            class="transition-colors cursor-pointer"
            :class="currentTab === 'legal' ? 'text-white underline underline-offset-[6px]' : 'text-white/35 hover:text-white/75'"
          >
            {{ lang === 'it' ? 'Note Legali' : 'Legal Notice' }}
          </button>
        </div>

        <!-- ── PRIVACY ──────────────────────────────────── -->
        <div v-if="currentTab === 'privacy'" class="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
          <template v-if="lang === 'it'">
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Titolare del Trattamento</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Juan Merla (Brescia, Italia) — portfolio personale <em>blu stoodio</em>. Contatto: <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Dati Trattati &amp; Servizi</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                <strong>Hosting Vercel:</strong> elabora log tecnici di rete (IP, user-agent) per sicurezza ed erogazione.<br />
                <strong>Vercel Web Analytics:</strong> statistiche aggregate prive di cookie, senza profilazione né conservazione dell'IP in chiaro (hash effimero scartato entro 24h).<br />
                <strong>Font locali:</strong> ospitati su questo dominio; nessuna connessione a Google Fonts.<br />
                <strong>YouTube (Google LLC):</strong> caricato tramite <code>youtube-nocookie.com</code> e <code>img.youtube.com</code> solo previo consenso esplicito per la playlist.<br />
                <strong>Email spontanee:</strong> utilizzate esclusivamente per rispondere alle richieste inviate.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">03 · Base Giuridica, Trasferimenti &amp; Diritti</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Funzionamento tecnico e metriche anonime si basano sul legittimo interesse (art. 6.1.f GDPR); YouTube sul consenso (art. 6.1.a GDPR), sempre revocabile. I trasferimenti verso USA (Vercel Inc., e Google LLC se consentito) si basano su EU-US Data Privacy Framework / Clausole Contrattuali Standard. Puoi esercitare i diritti artt. 15–22 GDPR via email o rivolgerti al Garante Privacy (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" class="text-white/80 underline underline-offset-4">garanteprivacy.it</a>).
              </p>
            </div>
          </template>

          <template v-else>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Data Controller</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Juan Merla (Brescia, Italy) — personal portfolio <em>blu stoodio</em>. Contact: <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Data Processed &amp; Services</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                <strong>Vercel Hosting:</strong> processes standard HTTP request logs (IP, user-agent) for delivery and security.<br />
                <strong>Vercel Web Analytics:</strong> cookieless aggregated metrics without cross-site tracking or persistent IP storage (ephemeral hash discarded within 24h).<br />
                <strong>Self-hosted fonts:</strong> served locally from this domain; zero requests to Google Fonts.<br />
                <strong>YouTube (Google LLC):</strong> loaded via <code>youtube-nocookie.com</code> and <code>img.youtube.com</code> strictly after explicit consent.<br />
                <strong>Direct email:</strong> used solely to respond to your inquiry.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">03 · Legal Basis, Transfers &amp; Rights</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Technical operation and anonymous metrics rely on legitimate interest (Art. 6(1)(f) GDPR); YouTube playback relies strictly on prior consent (Art. 6(1)(a) GDPR). US infrastructure transfers (Vercel Inc., and Google LLC if consented) rely on EU-US Data Privacy Framework / Standard Contractual Clauses. Exercise your GDPR rights (Arts. 15–22) via email or contact <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" class="text-white/80 underline underline-offset-4">garanteprivacy.it</a>.
              </p>
            </div>
          </template>
        </div>

        <!-- ── COOKIE ───────────────────────────────────── -->
        <div v-else-if="currentTab === 'cookies'" class="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
          <!-- Interactive Consent Switch -->
          <div class="py-5 flex items-center justify-between gap-4">
            <div>
              <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 block">
                {{ lang === 'it' ? 'Media Esterni — YouTube (Google LLC)' : 'External Media — YouTube (Google LLC)' }}
              </span>
              <span class="font-sans text-xs text-white/50">
                {{ lang === 'it' ? 'Audio playlist e copertine video' : 'Playlist audio and track thumbnails' }}
              </span>
            </div>
            <button
              type="button"
              role="switch"
              :aria-checked="mediaConsent"
              @click="savePreferences(!mediaConsent)"
              class="px-3.5 py-1.5 border font-mono text-[10px] tracking-[0.2em] uppercase transition-colors cursor-pointer shrink-0"
              :class="mediaConsent ? 'border-white bg-white text-black font-bold' : 'border-white/25 text-white/60 hover:border-white/60 hover:text-white'"
            >
              {{ mediaConsent ? (lang === 'it' ? 'Attivo' : 'Enabled') : (lang === 'it' ? 'Disattivo' : 'Disabled') }}
            </button>
          </div>

          <template v-if="lang === 'it'">
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Tecnici &amp; Analisi Cookieless (Sempre attivi)</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                <code>blustoodio_cookie_consent_v1</code> (localStorage, 180 giorni) memorizza la tua scelta di consenso. Vercel Web Analytics raccoglie statistiche aggregate prive di cookie. Nessun dato di profilazione viene salvato.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Terze Parti (Solo su consenso)</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Se abiliti YouTube sopra, il sito si connette a <code>youtube-nocookie.com</code> e <code>img.youtube.com</code> (Google LLC), che possono installare cookie e trattare l'indirizzo IP secondo la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="text-white underline underline-offset-4">privacy policy di Google</a>. Puoi disattivarlo in ogni momento da questa schermata.
              </p>
            </div>
          </template>

          <template v-else>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Technical &amp; Cookieless (Always active)</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                <code>blustoodio_cookie_consent_v1</code> (localStorage, 180 days) stores your consent preference. Vercel Web Analytics collects aggregated, cookie-free metrics.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Third-Party Media (Consent-gated)</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                When enabled above, the site connects to <code>youtube-nocookie.com</code> and <code>img.youtube.com</code> (Google LLC), subject to <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="text-white underline underline-offset-4">Google's Privacy Policy</a>. You may toggle this off anytime here.
              </p>
            </div>
          </template>
        </div>

        <!-- ── NOTE LEGALI ──────────────────────────────── -->
        <div v-else class="flex flex-col divide-y divide-white/10 border-t border-b border-white/10">
          <template v-if="lang === 'it'">
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Natura del Sito &amp; Titolarità</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Portfolio personale e accademico di <strong>Juan Merla</strong> (<em>blu stoodio</em>, Brescia — <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>), privo di finalità commerciali dirette, senza vendite online e senza Partita IVA (art. 35 DPR 633/1972, D.Lgs. 70/2003). Non costituisce testata giornalistica (L. 62/2001).
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Diritto d'Autore &amp; Co-Autori</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                I progetti, i testi e le fotografie appartengono a Juan Merla e, per i progetti di gruppo o di concorso (tra cui <em>Adunata Nazionale Alpini 2027</em>, <em>Borgo Castello</em> e <em>Snickers — Luxury Rebrand</em>), ai rispettivi co-autori accreditati nelle schede (L. 633/1941).
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">03 · Disclaimer Concept &amp; Marchi Terzi</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Lavori come <em>Snickers — Luxury Rebrand</em> e <em>DOOM — Nayt (Restyling)</em> sono concept accademici/speculativi non ufficiali a scopo puramente illustrativo, senza alcuna affiliazione con i rispettivi titolari dei diritti (Mars, Incorporated; Nayt). Recapiti ed email nei mockup sono fittizi.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">04 · Diritto all'Immagine</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Per richieste di modifica crediti o rimozione immediata di fotografie (artt. 96–97 L. 633/1941 e GDPR) scrivere a <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>.
              </p>
            </div>
          </template>

          <template v-else>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">01 · Website Nature</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Personal and academic creative portfolio of <strong>Juan Merla</strong> (<em>blu stoodio</em>, Brescia, Italy — <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>). Non-commercial showcase with no e-commerce and no VAT registration.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">02 · Copyright &amp; Co-Authors</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Original works belong to Juan Merla and, for team/competition projects (including <em>Adunata Nazionale Alpini 2027</em>, <em>Borgo Castello</em>, and <em>Snickers — Luxury Rebrand</em>), to the credited co-authors listed on each project.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">03 · Speculative Concept Disclaimer</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                Works such as <em>Snickers — Luxury Rebrand</em> and <em>DOOM — Nayt (Restyling)</em> are unofficial academic/speculative concepts for illustrative portfolio purposes only, unaffiliated with Mars, Incorporated or Nayt. Contact details inside mockups are fictional.
              </p>
            </div>
            <div class="py-5">
              <h2 class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/85 mb-2">04 · Image Rights &amp; Takedowns</h2>
              <p class="font-sans text-xs leading-relaxed text-white/60">
                To request credit updates or the immediate removal of any photograph, contact <a href="mailto:juan.merla23@gmail.com" class="text-white underline underline-offset-4">juan.merla23@gmail.com</a>.
              </p>
            </div>
          </template>
        </div>

        <div class="pt-6 mt-auto flex items-center justify-between font-mono text-[9px] tracking-[0.2em] uppercase text-white/25">
          <span>© {{ new Date().getFullYear() }} Juan Merla</span>
          <span>{{ lang === 'it' ? 'Agg. Dicembre 2026' : 'Updated Dec 2026' }}</span>
        </div>

      </div>
    </div>
  </transition>
</template>

<script setup>
import { computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useLang } from '../composables/useLang.js'
import { useConsent } from '../composables/useConsent.js'

const props = defineProps({
  standalone: {
    type: Boolean,
    default: false
  }
})

const route = useRoute()
const router = useRouter()
const { lang, toggleLang } = useLang()
const { isLegalOpen, activeLegalTab, mediaConsent, savePreferences, closeLegal } = useConsent()

const isVisible = computed(() => props.standalone || isLegalOpen.value)

const currentTab = computed(() => {
  if (props.standalone) {
    if (route.path === '/cookies') return 'cookies'
    if (route.path === '/legal') return 'legal'
    return 'privacy'
  }
  return activeLegalTab.value
})

const setTab = (tab) => {
  if (props.standalone) {
    const target = tab === 'cookies' ? '/cookies' : tab === 'legal' ? '/legal' : '/privacy'
    if (route.path !== target) router.push(target)
  } else {
    activeLegalTab.value = tab
  }
}

const handleClose = () => {
  if (props.standalone) {
    router.push('/')
  } else {
    closeLegal()
  }
}

const onKeydown = (e) => {
  if (e.key === 'Escape' && isVisible.value) {
    handleClose()
  }
}

watch(() => route.path, () => {
  if (!props.standalone && isLegalOpen.value) {
    closeLegal()
  }
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<style scoped>
.colophon-fade-enter-active,
.colophon-fade-leave-active {
  transition: opacity 0.25s ease;
}
.colophon-fade-enter-from,
.colophon-fade-leave-to {
  opacity: 0;
}
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.15);
}
</style>
