import { ref, watch } from 'vue'
import { useConsent } from './useConsent.js'

const isPlaying = ref(false)
const tracks = ref([
  { title: 'MY LOVE SONG', artist: 'Noyz Narcos', genre: 'Rap Italiano', duration: '3:10', videoId: 'xu4B37Au0aE' },
  { title: 'Complicated', artist: 'Avril Lavigne', genre: 'Pop Punk', duration: '4:12', videoId: '5NPBIwQyPWE' },
  { title: 'Baby One More Time', artist: 'Britney Spears', genre: 'Pop', duration: '3:30', videoId: 'nbmVTIYkbOo' },
  { title: 'Amélie m\'a dit', artist: 'Alizée', genre: 'Pop', duration: '3:51', videoId: 'JJ6clbNFCJM' },
  { title: 'WOKE UP', artist: 'XG', genre: 'Hip-Hop', duration: '3:24', videoId: '5sT20edl02I' },
  { title: 'Fuyu no hanashi', artist: 'Given', genre: 'Anime', duration: '3:40', videoId: '48jOu3tTXbo' }
])
const currentTrackIndex = ref(0)
const currentTrack = ref(tracks.value[0])

let ytPlayer = null
let isApiInitializing = false
let isPlayerReady = false
let pendingPlayOnReady = false

const { mediaConsent, isBannerOpen, openPreferences } = useConsent()

const createYTPlayer = () => {
  if (typeof window === 'undefined' || !window.YT || !window.YT.Player) return
  if (ytPlayer) return
  const wrapper = document.getElementById('youtube-player-container')
  if (!wrapper) return

  wrapper.innerHTML = '<div id="youtube-player-target"></div>'
  ytPlayer = new window.YT.Player('youtube-player-target', {
    height: '1',
    width: '1',
    host: 'https://www.youtube-nocookie.com',
    videoId: currentTrack.value.videoId,
    playerVars: {
      autoplay: 0,
      controls: 0,
      showinfo: 0,
      rel: 0,
      playsinline: 1
    },
    events: {
      onReady: onPlayerReady,
      onStateChange: onPlayerStateChange
    }
  })
}

const initYouTubeAPI = () => {
  if (typeof window === 'undefined' || !mediaConsent.value) return
  if (ytPlayer || isApiInitializing) return
  if (!document.getElementById('youtube-player-container')) return

  if (window.YT && window.YT.Player) {
    createYTPlayer()
    return
  }

  isApiInitializing = true
  window.onYouTubeIframeAPIReady = () => {
    isApiInitializing = false
    if (mediaConsent.value) {
      createYTPlayer()
    }
  }

  if (!document.getElementById('youtube-api-script')) {
    const tag = document.createElement('script')
    tag.id = 'youtube-api-script'
    tag.src = 'https://www.youtube.com/iframe_api'
    tag.async = true
    const firstScriptTag = document.getElementsByTagName('script')[0]
    if (firstScriptTag && firstScriptTag.parentNode) {
      firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    } else {
      document.head.appendChild(tag)
    }
  }
}

const destroyYouTubePlayer = () => {
  isPlaying.value = false
  isPlayerReady = false
  isApiInitializing = false
  pendingPlayOnReady = false

  if (ytPlayer) {
    try {
      if (typeof ytPlayer.stopVideo === 'function') ytPlayer.stopVideo()
      if (typeof ytPlayer.destroy === 'function') ytPlayer.destroy()
    } catch {
      // Ignore cleanup errors
    }
    ytPlayer = null
  }

  if (typeof document !== 'undefined') {
    const wrapper = document.getElementById('youtube-player-container')
    if (wrapper) wrapper.innerHTML = ''
    const script = document.getElementById('youtube-api-script')
    if (script && script.parentNode) script.parentNode.removeChild(script)
  }
}

const onPlayerReady = () => {
  isPlayerReady = true
  if (pendingPlayOnReady && mediaConsent.value && ytPlayer) {
    pendingPlayOnReady = false
    ytPlayer.loadVideoById(currentTrack.value.videoId)
    ytPlayer.playVideo()
  }
}

const onPlayerStateChange = (event) => {
  if (typeof window === 'undefined' || !window.YT) return
  if (event.data === window.YT.PlayerState.PLAYING) {
    isPlaying.value = true
  } else if (event.data === window.YT.PlayerState.PAUSED || event.data === window.YT.PlayerState.ENDED) {
    isPlaying.value = false
  }

  if (event.data === window.YT.PlayerState.ENDED) {
    next()
  }
}

watch(
  mediaConsent,
  (allowed) => {
    if (allowed) {
      initYouTubeAPI()
    } else {
      destroyYouTubePlayer()
    }
  }
)

watch(isBannerOpen, (open) => {
  if (!open && !mediaConsent.value) {
    pendingPlayOnReady = false
  }
})

const ensureConsentOrPrompt = () => {
  if (!mediaConsent.value) {
    pendingPlayOnReady = true
    openPreferences()
    return false
  }
  if (!ytPlayer) {
    pendingPlayOnReady = true
    initYouTubeAPI()
    return false
  }
  return true
}

const togglePlay = () => {
  if (!ensureConsentOrPrompt()) return
  if (!isPlayerReady || !ytPlayer) {
    pendingPlayOnReady = true
    return
  }
  if (isPlaying.value) {
    ytPlayer.pauseVideo()
  } else {
    ytPlayer.playVideo()
  }
}

const playTrack = (index) => {
  if (index >= 0 && index < tracks.value.length) {
    currentTrackIndex.value = index
    currentTrack.value = tracks.value[index]
    if (!ensureConsentOrPrompt()) return
    if (isPlayerReady && ytPlayer) {
      ytPlayer.loadVideoById(currentTrack.value.videoId)
      ytPlayer.playVideo()
    } else {
      pendingPlayOnReady = true
    }
  }
}

const next = () => {
  const nextIndex = (currentTrackIndex.value + 1) % tracks.value.length
  playTrack(nextIndex)
}

const prev = () => {
  const prevIndex = (currentTrackIndex.value - 1 + tracks.value.length) % tracks.value.length
  playTrack(prevIndex)
}

export const useAudio = () => {
  return {
    isPlaying,
    tracks,
    currentTrack,
    currentTrackIndex,
    mediaConsent,
    togglePlay,
    playTrack,
    next,
    prev,
    initYouTubeAPI
  }
}
