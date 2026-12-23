<template>
  <section id="five-reasons" class="reasons-section" ref="section">
    <div class="reasons-sticky">
      <div class="reasons-header">
        <span class="label">PIĘĆ POWODÓW</span>
        <h2>5 powodów dla zdrowia podczas 3 dni w Warmińskich Lasach</h2>
      </div>

      <div class="reasons-content" :style="{ transform: `translateX(${offset}px)` }">
        <div class="reasons-track">
          <div
            v-for="(reason, i) in reasons"
            :key="i"
            class="reason-card"
          >
            <div class="card-bg" :style="{ backgroundImage: `url(${reason.image})` }"></div>
            <div class="card-number">{{ String(i + 1).padStart(2, '0') }}</div>

            <div class="card-content">
              <h3>{{ reason.title }}</h3>
              <p class="excerpt">{{ reason.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="progress-bar">
        <span>{{ currentIndex }} / {{ reasons.length }}</span>
        <div class="progress-line">
          <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const reasons = [
  {
    title: '3 dni wzmacniają odporność nawet na 30 dni',
    text: 'Wdychanie fitoncydów (naturalnych olejków eterycznych drzew) przez trzy pełne doby zwiększa liczbę i aktywność komórek NK (Natural Killers), a efekt ten utrzymuje się przez cały kolejny miesiąc.',
    image: 'https://images.pexels.com/photos/167699/pexels-photo-167699.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: '3 dni głęboko redukują przewlekły stres',
    text: 'Trzydniowe odcięcie od miejskiego hałasu oraz ekranów wycisza układ nerwowy i trwale obniża poziom kortyzolu, czego nie da się w pełni osiągnąć podczas krótkiego spaceru.',
    image: 'https://images.pexels.com/photos/1578750/pexels-photo-1578750.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: '3 dni stabilizują ciśnienie krwi i pracę serca',
    text: 'Kilkadziesiąt godzin w leśnym mikroklimacie pozwala na naturalne wyregulowanie tętna spoczynkowego i ciśnienia tętniczego, odciążając układ krążenia.',
    image: 'https://images.pexels.com/photos/3408744/pexels-photo-3408744.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: '3 dni oczyszczają i dotleniają układ oddechowy',
    text: 'Ciągłe oddychanie przez trzy dni powietrzem bogatym w tlen, ujemne jony i wolnym od smogu wspiera regenerację płuc i poprawia ogólną wydolność organizmu.',
    image: 'https://images.pexels.com/photos/1028225/pexels-photo-1028225.jpeg?auto=compress&cs=tinysrgb&w=800'
  },
  {
    title: '3 dni resetują zegar biologiczny i poprawiają sen',
    text: 'Spędzenie dwóch nocy w rytmie naturalnego światła i ciemności reguluje wydzielanie melatoniny, wycisza gonitwę myśli i przywraca głęboki, regenerujący sen.',
    image: 'https://images.pexels.com/photos/1671325/pexels-photo-1671325.jpeg?auto=compress&cs=tinysrgb&w=800'
  }
]

const offset = ref(0)
const section = ref(null)
const currentIndex = ref(1)
const progressPercent = ref(0)

const cardWidth = 420
const gap = 24

function onScroll() {
  if (!section.value) return
  const rect = section.value.getBoundingClientRect()
  const scrollRange = section.value.offsetHeight - window.innerHeight
  if (rect.top <= 0 && Math.abs(rect.top) < scrollRange) {
    const progress = Math.abs(rect.top) / scrollRange
    const trackWidth = reasons.length * (cardWidth + gap)
    const maxOffset = trackWidth - window.innerWidth + 220
    offset.value = -Math.min(progress * maxOffset, maxOffset)
    progressPercent.value = progress * 100
    currentIndex.value = Math.min(Math.ceil(progress * reasons.length) || 1, reasons.length)
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<style scoped>
.reasons-section {
  background: #1d382e;
  height: 160vh;
  position: relative;
  z-index: 1;
}

.reasons-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 80px;
  overflow: hidden;
  z-index: 2;
}

.reasons-header {
  padding: 0 50px 40px;
  max-width: 900px;
  position: relative;
  z-index: 3;
}

.label {
  font-size: 0.65rem;
  letter-spacing: 2px;
  color: #7a9a8a;
  text-transform: uppercase;
}

.reasons-header h2 {
  font-size: 2.8rem;
  font-weight: 500;
  margin: 6px 0 12px;
  line-height: 1.05;
  color: #f0f5f2;
}

.reasons-content {
  display: flex;
  will-change: transform;
  padding-left: 50px;
}

.reasons-track {
  display: flex;
  gap: 24px;
}

.reason-card {
  width: 420px;
  height: 540px;
  background: #243530;
  border: 1px solid #3a4a42;
  border-radius: 22px;
  padding: 36px 32px;
  position: relative;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.card-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: grayscale(70%) brightness(0.4);
  opacity: 0.5;
  z-index: 0;
}

.card-number {
  position: absolute;
  top: 40px;
  right: 20px;
  font-size: 7.5rem;
  font-weight: 200;
  color: #c8d5cc;
  z-index: 2;
  line-height: 0.8;
}

.card-content {
  position: relative;
  z-index: 2;
  margin-top: auto;
  margin-bottom: 20px;
}

.reason-card h3 {
  font-size: 1.6rem;
  color: #e8f0ea;
  margin: 0 0 16px;
  font-weight: 500;
  line-height: 1.2;
}

.excerpt {
  color: #8aab9a;
  font-size: 0.98rem;
  line-height: 1.6;
  margin: 0;
}

.progress-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 40px 50px 0;
  max-width: 90%;
}

.progress-bar span {
  font-size: 0.75rem;
  color: #7a9a8a;
  min-width: 50px;
}

.progress-line {
  flex: 1;
  height: 2px;
  background: #2a3a32;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #e85a2a;
  transition: width 0.05s linear;
}

@media (max-width: 900px) {
  .reasons-section { height: auto; }
  .reasons-sticky { 
    position: relative; 
    height: auto; 
    padding: 40px 0; 
  }
  .reasons-content { transform: none !important; padding-left: 20px; }
  .reasons-track { overflow-x: auto; width: 100%; padding-bottom: 20px; }
  .reason-card { width: 300px; height: 480px; }
  .reasons-header { padding: 0 20px 30px; }
  .reasons-header h2 { font-size: 2rem; }
}
</style>