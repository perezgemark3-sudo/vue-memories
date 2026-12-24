// Add photos or motion memories here.
const memories = [
  { type: "video", src: "2026_09_30_10_40_20_IMG_0696.MOV", mimeType: "video/quicktime", poster: "2026_11_18_17_18_41_IMG_3117.JPG", fallbackCaption: "Hackathon recognition", caption: "September: all together" },
  { type: "video", src: "2026_09_30_10_40_32_IMG_0698.MOV", mimeType: "video/quicktime", poster: "2026_11_15_09_42_44_IMG_2952.JPG", fallbackCaption: "A proud moment with the recognition they earned", caption: "A proud moment with the recognition they earned" },
  { type: "video", src: "2026_09_30_10_42_07_IMG_0702.MOV", mimeType: "video/quicktime", poster: "2026_11_18_17_19_12_IMG_3118.JPG", fallbackCaption: "TaskMate and its project display", caption: "Our class, up close" },
  { type: "video", src: "2026_09_30_10_42_19_IMG_0706.MOV", mimeType: "video/quicktime", poster: "2026_12_24_23_03_29_IMG_4790.JPG", fallbackCaption: "Digital poster contest results", caption: "A pose and a few laughs" },
  { type: "video", src: "2026_10_09_11_53_12_IMG_1182.MOV", mimeType: "video/quicktime", poster: "2026_12_24_23_03_37_IMG_4791.JPG", fallbackCaption: "Creative work about Filipino identity", caption: "October: caught on camera" },
  { image: "2026_11_12_13_05_45_IMG_2873.JPEG", caption: "Everyone's here—no one absent" },
  { image: "2026_11_12_13_05_52_IMG_2872.JPEG", caption: "Class Picture" },
  { image: "2026_11_12_13_08_59_IMG_2881.JPEG", caption: "The fun between the poses" },
  { image: "2026_11_24_12_32_15_IMG_3257.JPEG", caption: "A day to celebrate" },
  { image: "2026_12_15_22_54_21_IMG_4721.JPEG", caption: "Together for the holidays" },
];

const gallery = document.querySelector("#gallery-grid");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector(".lightbox-image");
const lightboxVideo = lightbox.querySelector(".lightbox-video");
const lightboxCaption = lightbox.querySelector(".lightbox-caption");
const lightboxCount = lightbox.querySelector(".lightbox-count");
const closeButton = lightbox.querySelector(".lightbox-close");
const videoSupport = document.createElement("video");
let activePhoto = 0;
let lastFocusedElement = null;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const motionObserver = !reduceMotion && "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        playMotionVideo(video);
      } else {
        video.autoplay = false;
        video.pause();
      }
    });
  }, { threshold: 0.35 })
  : null;

// Build the gallery from one list so adding or replacing photos stays simple.
memories.forEach((memory, index) => {
  const button = document.createElement("button");
  button.className = "polaroid";
  button.type = "button";
  const isMotionMemory = memory.type === "video" && videoSupport.canPlayType(memory.mimeType) !== "";
  if (memory.type === "video" && !isMotionMemory) {
    memory.type = "image";
    memory.image = memory.poster;
    memory.caption = memory.fallbackCaption;
  }
  button.setAttribute("aria-label", `View ${isMotionMemory ? "motion memory" : "photo"}: ${memory.caption}`);

  if (isMotionMemory) {
    const video = document.createElement("video");
    video.className = "polaroid-video";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.poster = memory.poster;
    video.setAttribute("aria-label", `${memory.caption} (motion memory)`);
    const source = document.createElement("source");
    source.src = memory.src;
    source.type = memory.mimeType;
    video.append(source);
    button.append(video);

    const indicator = document.createElement("span");
    indicator.className = "motion-indicator";
    indicator.setAttribute("aria-hidden", "true");
    indicator.innerHTML = '<span class="motion-icon">▶</span> MOTION';
    button.append(indicator);
  } else {
    const image = document.createElement("img");
    image.src = memory.image;
    image.alt = memory.caption;
    image.loading = "lazy";
    button.append(image);
  }

  const caption = document.createElement("span");
  caption.className = "polaroid-caption";
  caption.textContent = memory.caption;
  button.append(caption);
  button.addEventListener("click", () => openLightbox(index));
  gallery.append(button);

  if (isMotionMemory) {
    if (motionObserver) {
      motionObserver.observe(button.querySelector("video"));
    } else if (!reduceMotion) {
      playMotionVideo(button.querySelector("video"));
    }
  }
});

function playMotionVideo(video) {
  video.autoplay = true;
  const playback = video.play();
  if (playback) {
    playback.catch((error) => {
      if (error.name !== "AbortError") {
        console.warn("A motion memory could not autoplay:", error);
      }
    });
  }
}

function showPhoto(index) {
  activePhoto = (index + memories.length) % memories.length;
  const memory = memories[activePhoto];
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.replaceChildren();
  lightboxVideo.load();
  lightboxVideo.hidden = memory.type !== "video";
  lightboxImage.hidden = memory.type === "video";

  if (memory.type === "video") {
    lightboxVideo.muted = true;
    lightboxVideo.loop = true;
    lightboxVideo.playsInline = true;
    lightboxVideo.autoplay = !reduceMotion;
    lightboxVideo.poster = memory.poster;
    const source = document.createElement("source");
    source.src = memory.src;
    source.type = memory.mimeType;
    lightboxVideo.append(source);
    lightboxVideo.load();
    if (!reduceMotion) {
      const playback = lightboxVideo.play();
      if (playback) {
        playback.catch((error) => {
          if (error.name !== "AbortError") {
            console.warn("A motion memory could not play:", error);
          }
        });
      }
    }
  } else {
    lightboxVideo.autoplay = false;
    lightboxVideo.removeAttribute("poster");
    lightboxImage.src = memory.image;
    lightboxImage.alt = memory.caption;
  }

  lightboxCaption.textContent = memory.caption;
  lightboxCount.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
}

function openLightbox(index) {
  lastFocusedElement = document.activeElement;
  showPhoto(index);
  lightbox.hidden = false;
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.replaceChildren();
  lightboxVideo.load();
  lightbox.hidden = true;
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

lightbox.querySelector(".lightbox-previous").addEventListener("click", () => showPhoto(activePhoto - 1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
closeButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

// Add a small, decorative snowfall without requiring an animation library.
const snowfall = document.querySelector(".snowfall");
if (!reduceMotion) {
  const flakeCount = window.innerWidth < 600 ? 24 : 42;
  for (let index = 0; index < flakeCount; index += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.setProperty("--x", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${2 + Math.random() * 4}px`);
    flake.style.setProperty("--opacity", `${0.25 + Math.random() * 0.55}`);
    flake.style.setProperty("--duration", `${9 + Math.random() * 13}s`);
    flake.style.setProperty("--delay", `${Math.random() * -20}s`);
    flake.style.setProperty("--drift", `${Math.random() * 100 - 50}px`);
    snowfall.append(flake);
  }
}

// Reveal the cinematic sections as they enter the viewport.
const revealElements = document.querySelectorAll(".reveal-on-scroll");
if (!reduceMotion && "IntersectionObserver" in window) {
  document.body.classList.add("motion-enabled");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const musicPlayerCard = document.querySelector(".music-player");
const musicStatus = document.querySelector("#music-status");
const musicPlayButton = document.querySelector("#music-play-button");
const musicPlayLabel = document.querySelector("#music-play-label");
const musicPlayIcon = document.querySelector("#music-play-icon");
const musicMuteButton = document.querySelector("#music-mute-button");
const musicMuteLabel = document.querySelector("#music-mute-label");
const musicMuteIcon = document.querySelector("#music-mute-icon");
const musicVolume = document.querySelector("#music-volume");
const openMemoriesButton = document.querySelector(".hero-actions .button-cream");
const musicLoopSeconds = 13;
const melody = [
  { time: 0.2, frequency: 587.33, duration: 1.15 },
  { time: 1.45, frequency: 739.99, duration: 1.05 },
  { time: 2.75, frequency: 880, duration: 1.3 },
  { time: 4.25, frequency: 739.99, duration: 1.05 },
  { time: 5.55, frequency: 659.25, duration: 1.15 },
  { time: 6.95, frequency: 587.33, duration: 1.1 },
  { time: 8.3, frequency: 493.88, duration: 1.25 },
  { time: 9.75, frequency: 587.33, duration: 1.05 },
  { time: 11.05, frequency: 739.99, duration: 1.4 },
];
const harmony = [
  [146.83, 220, 369.99],
  [123.47, 185, 293.66],
  [98, 146.83, 246.94],
  [110, 164.81, 246.94],
];
let audioContext = null;
let masterGain = null;
let musicIsPlaying = false;
let musicIsMuted = false;
let hasScheduledFirstLoop = false;
let nextLoopStart = 0;
let nextLoopTimer = 0;

function updateMusicControls() {
  musicPlayButton.setAttribute("aria-label", musicIsPlaying ? "Pause music" : "Play music");
  musicPlayButton.setAttribute("aria-pressed", String(musicIsPlaying));
  musicPlayLabel.textContent = musicIsPlaying ? "Pause" : "Play";
  musicPlayIcon.textContent = musicIsPlaying ? "Ⅱ" : "▶";
  musicMuteButton.setAttribute("aria-label", musicIsMuted ? "Unmute music" : "Mute music");
  musicMuteButton.setAttribute("aria-pressed", String(musicIsMuted));
  musicMuteLabel.textContent = musicIsMuted ? "Unmute" : "Mute";
  musicMuteIcon.textContent = musicIsMuted ? "×" : "♪";
  musicPlayerCard.classList.toggle("is-playing", musicIsPlaying);
}

function applyMusicVolume() {
  if (!audioContext || !masterGain) return;
  const volume = musicIsMuted ? 0 : (Number(musicVolume.value) / 100) * 0.65;
  masterGain.gain.setTargetAtTime(volume, audioContext.currentTime, 0.04);
}

function createAudioContext() {
  if (audioContext) return true;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    musicStatus.textContent = "Background audio is not supported in this browser.";
    musicPlayButton.disabled = true;
    musicMuteButton.disabled = true;
    musicVolume.disabled = true;
    return false;
  }

  audioContext = new AudioContextConstructor();
  masterGain = audioContext.createGain();
  masterGain.connect(audioContext.destination);
  applyMusicVolume();
  audioContext.addEventListener("statechange", () => {
    if (audioContext.state !== "running" && musicIsPlaying) {
      musicIsPlaying = false;
      window.clearTimeout(nextLoopTimer);
      updateMusicControls();
      musicStatus.textContent = "Playback was paused by the browser. Tap Open Our Memories to resume.";
    }
  });
  return true;
}

function scheduleTone(frequency, startTime, duration, peak, attack, sustain = false) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, startTime);
  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(peak, startTime + attack);
  if (sustain) {
    envelope.gain.setValueAtTime(peak, startTime + duration - 0.3);
  }
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.addEventListener("ended", () => {
    oscillator.disconnect();
    envelope.disconnect();
  }, { once: true });
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
}

function scheduleMusicCycle(startTime) {
  harmony.forEach((chord, chordIndex) => {
    const chordStart = startTime + chordIndex * 3.2;
    chord.forEach((frequency, noteIndex) => {
      scheduleTone(frequency, chordStart, 3.05, [0.026, 0.018, 0.014][noteIndex], 0.45, true);
    });
  });

  melody.forEach((note) => {
    scheduleTone(note.frequency, startTime + note.time, note.duration, 0.105, 0.025);
    scheduleTone(note.frequency * 2.76, startTime + note.time, note.duration * 0.42, 0.024, 0.015);
  });

  nextLoopStart = startTime + musicLoopSeconds;
  scheduleNextMusicCycle();
}

function scheduleNextMusicCycle() {
  window.clearTimeout(nextLoopTimer);
  if (!musicIsPlaying || !audioContext) return;

  const delay = Math.max(50, (nextLoopStart - audioContext.currentTime - 0.12) * 1000);
  nextLoopTimer = window.setTimeout(() => {
    if (!musicIsPlaying || audioContext.state !== "running") return;
    scheduleMusicCycle(Math.max(nextLoopStart, audioContext.currentTime + 0.05));
  }, delay);
}

async function startMusic() {
  if (!createAudioContext()) return;
  musicStatus.textContent = "Trying to start the original soundtrack. If blocked, Open Our Memories starts it.";

  try {
    await audioContext.resume();
  } catch (error) {
    musicStatus.textContent = "Autoplay was blocked. Open Our Memories will start the soundtrack.";
    if (error.name !== "NotAllowedError") {
      console.warn("The background soundtrack could not start:", error);
    }
    return;
  }

  if (audioContext.state !== "running") {
    musicStatus.textContent = "Autoplay was blocked. Open Our Memories will start the soundtrack.";
    return;
  }

  musicIsPlaying = true;
  updateMusicControls();
  if (!hasScheduledFirstLoop) {
    hasScheduledFirstLoop = true;
    scheduleMusicCycle(audioContext.currentTime + 0.05);
  } else {
    scheduleNextMusicCycle();
  }
  musicStatus.textContent = "Playing an original winter instrumental for 12 ICT VUE.";
}

function pauseMusic() {
  musicIsPlaying = false;
  window.clearTimeout(nextLoopTimer);
  updateMusicControls();
  musicStatus.textContent = "Music paused.";
  if (audioContext && audioContext.state === "running") {
    audioContext.suspend().catch((error) => {
      console.warn("The background soundtrack could not pause:", error);
    });
  }
}

musicPlayButton.addEventListener("click", () => {
  if (musicIsPlaying) {
    pauseMusic();
  } else {
    startMusic();
  }
});

musicMuteButton.addEventListener("click", () => {
  musicIsMuted = !musicIsMuted;
  applyMusicVolume();
  updateMusicControls();
});

musicVolume.addEventListener("input", () => {
  applyMusicVolume();
});

openMemoriesButton.addEventListener("click", startMusic);
updateMusicControls();
startMusic();