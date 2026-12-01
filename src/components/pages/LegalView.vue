<template>
  <section class="min-h-screen bg-[#050505] text-white pt-28 pb-32 px-6 md:px-12 flex flex-col items-center">
    <div class="w-full max-w-4xl flex flex-col gap-8">

      <!-- Top Back + Tabs -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <router-link to="/" class="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase text-white/50 hover:text-[#e4ef39] transition-colors mb-3">
            <span>←</span>
            <span>{{ t.backHome }}</span>
          </router-link>
          <h1 class="font-archivo text-4xl md:text-6xl uppercase tracking-tighter leading-none">
            {{ activeTitle }}
          </h1>
          <p class="font-mono text-[10px] tracking-[0.2em] uppercase text-white/40 mt-2">
            {{ lang === 'it' ? 'Ultimo aggiornamento: Dicembre 2026' : 'Last updated: December 2026' }}
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <router-link
            to="/privacy"
            class="px-4 py-2 rounded-full border font-mono text-[10px] tracking-[0.18em] uppercase transition-all"
            :class="section === 'privacy' ? 'border-[#e4ef39] bg-[#e4ef39] text-black font-bold' : 'border-white/15 text-white/60 hover:text-white hover:border-white/30'"
          >
            Privacy
          </router-link>
          <router-link
            to="/cookies"
            class="px-4 py-2 rounded-full border font-mono text-[10px] tracking-[0.18em] uppercase transition-all"
            :class="section === 'cookies' ? 'border-[#e4ef39] bg-[#e4ef39] text-black font-bold' : 'border-white/15 text-white/60 hover:text-white hover:border-white/30'"
          >
            Cookie
          </router-link>
          <router-link
            to="/legal"
            class="px-4 py-2 rounded-full border font-mono text-[10px] tracking-[0.18em] uppercase transition-all"
            :class="section === 'legal' ? 'border-[#e4ef39] bg-[#e4ef39] text-black font-bold' : 'border-white/15 text-white/60 hover:text-white hover:border-white/30'"
          >
            {{ lang === 'it' ? 'Note Legali' : 'Legal Notice' }}
          </router-link>
        </div>
      </div>

      <!-- ── PRIVACY POLICY ─────────────────────────────────────── -->
      <article v-if="section === 'privacy'" class="flex flex-col gap-6 font-varela text-sm md:text-base leading-relaxed text-white/80">
        <template v-if="lang === 'it'">
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Titolare del Trattamento</h2>
            <p>
              Il Titolare del trattamento dei dati personali raccolti tramite questo sito web (<em>juanmerla.com</em> / portfolio <em>blu stoodio</em>) è <strong>Juan Merla</strong>, residente a Brescia (Italia).<br />
              Email di contatto: <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">2. Tipologia di Dati Trattati e Finalità</h2>
            <ul class="list-disc pl-5 flex flex-col gap-2">
              <li><strong>Dati tecnici di navigazione (Hosting Vercel):</strong> durante la normale navigazione, i sistemi informatici dell'infrastruttura di hosting (Vercel Inc.) elaborano dati tecnici quali indirizzo IP, orario della richiesta e user-agent per erogare le pagine, prevenire abusi e garantire la sicurezza della rete.</li>
              <li><strong>Analisi statistiche aggregate prive di cookie (Vercel Web Analytics):</strong> il sito utilizza Vercel Web Analytics in modalità <em>cookieless</em>. Non vengono salvati cookie sul dispositivo né memorizzati indirizzi IP in chiaro; gli identificativi temporanei di sessione sono generati tramite hash crittografico effimero e scartati automaticamente entro 24 ore.</li>
              <li><strong>Caratteri tipografici locali (Self-Hosted Fonts):</strong> tutti i font utilizzati sono ospitati localmente su questo sito. Nessuna connessione viene effettuata verso server Google Fonts.</li>
              <li><strong>Servizi multimediali opzionali (YouTube — Google LLC):</strong> la riproduzione dei brani nella playlist e le relative immagini di anteprima vengono caricate <strong>esclusivamente previo consenso esplicito</strong> dell'utente tramite dominio <code>youtube-nocookie.com</code> e <code>img.youtube.com</code>. Senza consenso, nessuna richiesta verso YouTube viene effettuata.</li>
              <li><strong>Contatti spontanei via email:</strong> l'invio volontario di email a <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a> comporta l'acquisizione dell'indirizzo del mittente e dei dati contenuti nel messaggio al solo scopo di rispondere alla richiesta.</li>
            </ul>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">3. Base Giuridica e Conservazione</h2>
            <p>
              I dati tecnici e le statistiche aggregate anonime sono trattati sulla base del legittimo interesse alla sicurezza e al corretto funzionamento del sito (art. 6, par. 1, lett. f GDPR). L'attivazione di YouTube avviene esclusivamente sulla base del consenso dell'utente (art. 6, par. 1, lett. a GDPR), revocabile in qualsiasi momento. Le comunicazioni email sono trattate per dare riscontro alle richieste (art. 6, par. 1, lett. b/f GDPR) e conservate per il tempo necessario alla gestione della corrispondenza.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">4. Destinatari e Trasferimenti Extra-UE</h2>
            <p>
              Per l'erogazione tecnica del sito ci si avvale di <strong>Vercel Inc.</strong> (Stati Uniti) in qualità di fornitore di hosting/analytics, e — solo in caso di consenso — di <strong>Google LLC / YouTube</strong> (Stati Uniti). Eventuali trasferimenti verso Paesi extra-SEE avvengono nel rispetto del Capo V del GDPR (EU-US Data Privacy Framework e/o Clausole Contrattuali Standard).
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">5. Diritti dell'Interessato</h2>
            <p>
              Ai sensi degli artt. 15–22 del GDPR hai diritto di ottenere l'accesso ai dati, la rettifica, la cancellazione, la limitazione o l'opposizione al trattamento, nonché di revocare il consenso in qualsiasi momento scrivendo a <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>. Puoi inoltre proporre reclamo all'Autorità Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" class="underline text-white">www.garanteprivacy.it</a>).
            </p>
          </div>
        </template>

        <template v-else>
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Data Controller</h2>
            <p>
              The Data Controller for personal data processed through this portfolio website (<em>juanmerla.com</em> / <em>blu stoodio</em>) is <strong>Juan Merla</strong>, based in Brescia (Italy).<br />
              Contact email: <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">2. Data Processed &amp; Purposes</h2>
            <ul class="list-disc pl-5 flex flex-col gap-2">
              <li><strong>Technical navigation logs (Vercel Hosting):</strong> standard HTTP request metadata (such as IP address and user-agent) processed by the hosting infrastructure (Vercel Inc.) to deliver pages, prevent abuse, and ensure security.</li>
              <li><strong>Cookieless aggregated analytics (Vercel Web Analytics):</strong> anonymous usage metrics without cookies, cross-site identifiers, or persistent IP storage (ephemeral session hashes are discarded after 24 hours).</li>
              <li><strong>Self-hosted fonts:</strong> all typefaces are hosted locally on this domain. No external requests are made to Google Fonts servers.</li>
              <li><strong>Optional external media (YouTube — Google LLC):</strong> music playback and playlist thumbnails are loaded <strong>only after explicit user consent</strong> via <code>youtube-nocookie.com</code> and <code>img.youtube.com</code>. Without consent, zero requests are sent to YouTube.</li>
              <li><strong>Voluntary email inquiries:</strong> emailing <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a> processes your sender details solely to respond to your message.</li>
            </ul>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">3. Legal Basis, Transfers &amp; Rights</h2>
            <p>
              Technical operation and anonymous metrics rely on legitimate interest (Art. 6(1)(f) GDPR). YouTube media loading relies strictly on prior consent (Art. 6(1)(a) GDPR), which may be withdrawn at any time. Infrastructure transfers to the US (Vercel Inc., and Google LLC if consented) rely on EU Standard Contractual Clauses / EU-US Data Privacy Framework. You may exercise your GDPR rights (Arts. 15–22) via <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a> or lodge a complaint with the Italian Data Protection Authority (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" class="underline text-white">garanteprivacy.it</a>).
            </p>
          </div>
        </template>
      </article>

      <!-- ── COOKIE POLICY ──────────────────────────────────────── -->
      <article v-else-if="section === 'cookies'" class="flex flex-col gap-6 font-varela text-sm md:text-base leading-relaxed text-white/80">
        <div class="p-6 rounded-2xl border border-[#e4ef39]/30 bg-[#e4ef39]/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-[#e4ef39] font-bold">
              {{ lang === 'it' ? 'Stato attuale consenso YouTube:' : 'Current YouTube consent status:' }}
              <span>{{ mediaConsent ? (lang === 'it' ? 'ABILITATO' : 'ENABLED') : (lang === 'it' ? 'DISABILITATO (solo necessari)' : 'DISABLED (necessary only)') }}</span>
            </p>
            <p class="text-xs text-white/60 mt-1">
              {{ lang === 'it' ? 'Puoi modificare o revocare il consenso in qualsiasi momento.' : 'You can change or withdraw your consent at any time.' }}
            </p>
          </div>
          <button
            type="button"
            @click="openPreferences"
            class="px-5 py-2.5 rounded-full bg-white text-black hover:bg-[#e4ef39] font-mono text-[10px] tracking-[0.2em] uppercase font-bold transition-colors shrink-0 cursor-pointer"
          >
            {{ lang === 'it' ? 'Gestisci Cookie' : 'Manage Cookies' }}
          </button>
        </div>

        <template v-if="lang === 'it'">
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Cosa utilizziamo</h2>
            <p>
              In conformità alle Linee Guida del Garante per la protezione dei dati personali (10 giugno 2021) e all'art. 122 del D.Lgs. 196/2003, questo sito blocca preventivamente ogni servizio esterno di terze parti fino a eventuale consenso espresso dall'utente.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02] overflow-x-auto">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-4">2. Elenco degli strumenti</h2>
            <table class="w-full text-left text-xs md:text-sm border-collapse">
              <thead>
                <tr class="border-b border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/50">
                  <th class="py-2 pr-4">Nome / Servizio</th>
                  <th class="py-2 pr-4">Categoria</th>
                  <th class="py-2 pr-4">Durata</th>
                  <th class="py-2">Finalità</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/10">
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">blustoodio_cookie_consent_v1 (localStorage)</td>
                  <td class="py-3 pr-4">Tecnico necessario</td>
                  <td class="py-3 pr-4">180 giorni</td>
                  <td class="py-3">Memorizza la scelta espressa dall'utente nel banner cookie.</td>
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">Vercel Web Analytics</td>
                  <td class="py-3 pr-4">Statistiche anonime (Cookieless)</td>
                  <td class="py-3 pr-4">Nessun cookie</td>
                  <td class="py-3">Conteggio aggregato delle visite senza tracciamento individuale né profilazione.</td>
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">YouTube (youtube-nocookie.com / img.youtube.com)</td>
                  <td class="py-3 pr-4">Media esterni di terze parti (Google LLC)</td>
                  <td class="py-3 pr-4">Solo su consenso</td>
                  <td class="py-3">Riproduzione musicale della playlist e visualizzazione copertine. Soggetto alle <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="underline text-[#e4ef39]">policy di Google</a>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>

        <template v-else>
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Prior Consent Principle</h2>
            <p>
              In accordance with EU ePrivacy rules and the Italian Data Protection Authority (Garante Privacy) Cookie Guidelines, no non-essential third-party scripts or external media embeds are loaded prior to explicit user consent.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02] overflow-x-auto">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-4">2. Storage &amp; Third-Party Services</h2>
            <table class="w-full text-left text-xs md:text-sm border-collapse">
              <thead>
                <tr class="border-b border-white/15 font-mono text-[10px] uppercase tracking-wider text-white/50">
                  <th class="py-2 pr-4">Identifier / Service</th>
                  <th class="py-2 pr-4">Category</th>
                  <th class="py-2 pr-4">Retention</th>
                  <th class="py-2">Purpose</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/10">
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">blustoodio_cookie_consent_v1 (localStorage)</td>
                  <td class="py-3 pr-4">Strictly Necessary</td>
                  <td class="py-3 pr-4">180 days</td>
                  <td class="py-3">Stores your consent preferences locally.</td>
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">Vercel Web Analytics</td>
                  <td class="py-3 pr-4">Cookieless Metrics</td>
                  <td class="py-3 pr-4">No cookies</td>
                  <td class="py-3">Anonymous, aggregated traffic metrics with no cross-site tracking.</td>
                </tr>
                <tr>
                  <td class="py-3 pr-4 font-mono text-xs text-white">YouTube (youtube-nocookie.com / img.youtube.com)</td>
                  <td class="py-3 pr-4">Third-Party Media (Google LLC)</td>
                  <td class="py-3 pr-4">Consent-gated</td>
                  <td class="py-3">Playlist audio streaming and track artwork. Governed by <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" class="underline text-[#e4ef39]">Google Privacy Policy</a>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
      </article>

      <!-- ── NOTE LEGALI / LEGAL NOTICE ─────────────────────────── -->
      <article v-else class="flex flex-col gap-6 font-varela text-sm md:text-base leading-relaxed text-white/80">
        <template v-if="lang === 'it'">
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Natura del Sito e Titolarità</h2>
            <p>
              Il presente sito costituisce il portfolio personale e accademico di <strong>Juan Merla</strong> (progetto creativo denominato <em>blu stoodio</em>), residente a Brescia (Italia), contattabile all'indirizzo <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>.<br />
              Il sito ha finalità esclusivamente espositive, culturali e di presentazione del percorso formativo/creativo: non costituisce attività d'impresa o di commercio elettronico, non svolge vendite online e l'autore non è titolare di Partita IVA (ai sensi dell'art. 35 DPR 633/1972 e del D.Lgs. 70/2003). Non costituisce altresì testata giornalistica ai sensi della Legge n. 62/2001.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">2. Diritto d'Autore e Co-Autori</h2>
            <p>
              Tutti i layout, gli elaborati grafici, i testi narrativi e le fotografie originali pubblicati appartengono a Juan Merla e, per i progetti svolti in gruppo o su concorso, ai rispettivi co-autori espressamente citati nelle schede di progetto (L. 633/1941). È vietata la riproduzione o l'uso commerciale non autorizzato.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">3. Disclaimer su Marchi Terzi e Progetti Concept</h2>
            <p>
              Alcuni lavori presenti nel portfolio (tra cui <strong>"Snickers — Luxury Rebrand"</strong> e <strong>"DOOM — Nayt (Restyling)"</strong>) sono <strong>concept accademici/speculativi non ufficiali</strong> realizzati a scopo puramente illustrativo, didattico e dimostrativo, privi di qualsiasi finalità commerciale. Tutti i marchi registrati, i nomi commerciali, le opere musicali e i loghi eventualmente rappresentati appartengono esclusivamente ai rispettivi proprietari (es. Mars, Incorporated; Nayt e relativi aventi diritto); non sussiste alcuna affiliazione, sponsorizzazione o approvazione ufficiale. Eventuali numeri di telefono, indirizzi email o handle social visibili nei mockup di design sono interamente fittizi.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">4. Diritto all'Immagine e Richieste di Rimozione</h2>
            <p>
              Le fotografie pubblicate nella sezione <em>Fotografia</em> hanno finalità artistica e documentaria del lavoro fotografico. Qualora un soggetto ritratto o un avente diritto ritenga che un'immagine leda i propri diritti o desideri richiederne l'immediata rimozione o rettifica dei crediti (artt. 96–97 L. 633/1941 e GDPR), può scrivere in qualunque momento a <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>: la segnalazione verrà gestita tempestivamente.
            </p>
          </div>
        </template>

        <template v-else>
          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">1. Website Nature &amp; Ownership</h2>
            <p>
              This website is the personal and academic creative portfolio of <strong>Juan Merla</strong> (creative identity <em>blu stoodio</em>), based in Brescia, Italy, reachable at <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a>.<br />
              This site is strictly non-commercial and serves solely to showcase personal and academic works. No direct commercial transactions, e-commerce, or VAT-registered business activities are conducted through this website.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">2. Copyright &amp; Collaborators</h2>
            <p>
              Original artworks, layouts, narratives, and photographs belong to Juan Merla and, where applicable for team or competition entries, to the respective credited co-authors listed on each project card. Unauthorized commercial reproduction is prohibited.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">3. Third-Party Trademarks &amp; Speculative Concept Disclaimer</h2>
            <p>
              Certain works showcased (including <strong>"Snickers — Luxury Rebrand"</strong> and <strong>"DOOM — Nayt (Restyling)"</strong>) are <strong>unofficial speculative/academic design concepts</strong> created purely for educational and portfolio demonstration purposes with zero commercial intent. All trademarks, brand names, and musical titles belong to their respective owners (e.g., Mars, Incorporated; Nayt and respective rights holders); no affiliation, endorsement, or sponsorship exists. Any contact numbers, emails, or handles depicted inside mockups are entirely fictional.
            </p>
          </div>

          <div class="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
            <h2 class="font-archivo text-lg uppercase tracking-wide text-white mb-2">4. Image Rights &amp; Takedown Requests</h2>
            <p>
              Photographs in the <em>Photography</em> section are displayed solely as creative portfolio work. Any depicted individual or rights holder wishing to request credit updates or the immediate removal of a photograph may contact <a href="mailto:juan.merla23@gmail.com" class="text-[#e4ef39] underline">juan.merla23@gmail.com</a> and the request will be promptly honored.
            </p>
          </div>
        </template>
      </article>

    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useLang } from '../../composables/useLang.js'
import { useConsent } from '../../composables/useConsent.js'

const route = useRoute()
const { lang, t } = useLang()
const { mediaConsent, openPreferences } = useConsent()

const section = computed(() => {
  if (route.path === '/cookies') return 'cookies'
  if (route.path === '/legal') return 'legal'
  return 'privacy'
})

const activeTitle = computed(() => {
  if (section.value === 'cookies') return 'Cookie Policy'
  if (section.value === 'legal') return lang.value === 'it' ? 'Note Legali' : 'Legal Notice'
  return 'Privacy Policy'
})
</script>
