<template>
  <section id="reviews" class="reviews-section" ref="section">
    <div class="reviews-sticky">
      <div class="reviews-header">
        <span class="label">OPINIE</span>
        <h2>Historie i wrażenia osób, które z nami były</h2>
      </div>

      <div class="reviews-content" :style="{ transform: `translateX(${offset}px)` }">
        <div class="reviews-track">
          <div
            v-for="(review, i) in reviews"
            :key="review.slug"
            class="review-card"
            @click="goToReview(review.slug)"
          >
            <div class="card-bg" :style="{ backgroundImage: `url(${review.image})` }"></div>
            <div class="card-number">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="card-meta">{{ review.date }} · {{ review.author }}</div>

            <div class="card-content">
              <h3>{{ review.title }}</h3>
              <p class="excerpt">{{ review.excerpt }}</p>
            </div>

            <div class="card-footer">
              <div class="stars-wrap">
                <span class="stars">
                  <template v-for="n in 5" :key="n">
                    <span v-if="n <= Math.floor(review.rating)">★</span>
                    <span v-else-if="n === Math.ceil(review.rating) && review.rating % 1 !== 0" class="half">★</span>
                    <span v-else class="empty">★</span>
                  </template>
                </span>
                <span class="rating-num">{{ review.rating }}</span>
              </div>

              <button class="read-more" @click.stop="goToReview(review.slug)">
                Przeczytaj całą opinię
                <span class="arrow">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="progress-bar">
        <span>{{ currentIndex }} / {{ reviews.length }}</span>
        <div class="progress-line">
          <div class="progress-fill" :style="{ width: progressPercent + '%' }"></div>
        </div>
      </div>
    </div>

    <div class="section-quote" :style="{ opacity: quoteOpacity }">
      <h2>
        W lesie odnajdujemy to, czego szukamy w sobie.<br>
        Cisza, oddech i obecność. To, co zostaje, gdy świat zwalnia.<br>
        Historie, które zabieramy ze sobą dalej.<br>
        Chwile, które nie potrzebują słów, a zostają na długo.
      </h2>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import reviewsData from '~/data/reviews.json'

const router = useRouter()
const reviews = reviewsData

const offset = ref(0)
const section = ref(null)
const currentIndex = ref(1)
const progressPercent = ref(0)
const quoteOpacity = ref(1)

const cardWidth = 420
const gap = 24

function goToReview(slug) {
  router.push(`/opinie/${slug}`)
}

function onScroll() {
  if (!section.value) return
  const rect = section.value.getBoundingClientRect()
  const sticky = section.value.querySelector('.reviews-sticky')
  const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight
  const scrollRange = section.value.offsetHeight - stickyHeight

  if (rect.top <= 0 && Math.abs(rect.top) < scrollRange) {
    const progress = Math.abs(rect.top) / scrollRange
    const trackWidth = reviews.length * (cardWidth + gap)
    const maxOffset = trackWidth - window.innerWidth + 220
    offset.value = -Math.min(progress * maxOffset, maxOffset)
    progressPercent.value = progress * 100
    currentIndex.value = Math.min(Math.ceil(progress * reviews.length) || 1, reviews.length)
    quoteOpacity.value = Math.max(0, 1 - progress * 1.1)
  } else if (rect.top > 0) {
    quoteOpacity.value = 1
  } else {
    quoteOpacity.value = 0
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
.reviews-section {
  background: #1d382e !important;
  height: 120vh !important;
  position: relative;
  z-index: 1;
}

.reviews-sticky {
  position: sticky;
  top: 0;
  height: 46vh !important;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding-top: 28px !important;
  padding-bottom: 6px !important;
  overflow: hidden;
  z-index: 2;
  background: #1d382e !important;
}

.section-quote {
  position: absolute;
  bottom: 4%;
  left: 0;
  width: 100%;
  text-align: center;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.section-quote h2 {
  font-size: 2.6rem;
  font-weight: 500;
  color: #f0f5f2;
  margin: 0;
  line-height: 1.45;
  max-width: 780px;
  margin-left: auto;
  margin-right: auto;
  opacity: 0.82;
}

.reviews-header {
  padding: 0 50px 4px;
  max-width: 820px;
  position: relative;
  z-index: 3;
}

.label {
  font-size: 0.65rem;
  letter-spacing: 2px;
  color: #7a9a8a;
  text-transform: uppercase;
}

.reviews-header h2 {
  font-size: 3.2rem;
  font-weight: 500;
  margin: 6px 0 12px;
  line-height: 1;
  color: #f0f5f2;
}

.reviews-content {
  display: flex;
  will-change: transform;
  padding-left: 50px;
}

.reviews-track {
  display: flex;
  gap: 24px;
}

.review-card {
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
  cursor: pointer;
  transition: background 0.25s ease, border-color 0.25s ease;
}

.card-bg {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center;
  filter: grayscale(70%) brightness(0.4);
  opacity: 0.5;
  transition: opacity 0.25s ease, filter 0.25s ease;
  z-index: 0;
}

.review-card:hover .card-bg {
  opacity: 0.35;
  filter: grayscale(50%) brightness(0.55);
}

.review-card:hover {
  background: #ffffff;
  border-color: #e8e8e8;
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
  transition: color 0.25s ease;
}

.review-card:hover .card-number {
  color: #e85a2a;
}

.card-meta {
  position: relative;
  z-index: 2;
  font-size: 0.75rem;
  color: #7a9a8a;
  letter-spacing: 0.5px;
  height: 20px;
  margin-bottom: 0;
  transition: color 0.25s ease;
}

.review-card:hover .card-meta {
  color: #666;
}

.card-content {
  position: relative;
  z-index: 2;
  margin-top: auto;
  margin-bottom: 12px;
  min-height: 0;
}

.review-card h3 {
  font-size: 1.8rem;
  color: #e8f0ea;
  margin: 0 0 12px;
  font-weight: 500;
  line-height: 1.15;
  max-height: 2.3em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  transition: color 0.25s ease;
}

.review-card:hover h3 {
  color: #1a1a1a;
}

.excerpt {
  color: #8aab9a;
  font-size: 0.95rem;
  line-height: 1.55;
  margin: 0;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  line-clamp: 5;
  -webkit-box-orient: vertical;
  transition: color 0.25s ease;
}

.review-card:hover .excerpt {
  color: #444;
}

.card-footer {
  position: relative;
  z-index: 2;
  margin-top: 0;
  padding-top: 16px;
  border-top: 1px solid #3a4a42;
  display: flex;
  flex-direction: column;
  gap: 14px;
  transition: border-color 0.25s ease;
}

.review-card:hover .card-footer {
  border-top-color: #e0e0e0;
}

.stars-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.stars {
  color: #e85a2a;
  font-size: 1.15rem;
  letter-spacing: 1px;
}

.stars .empty {
  color: #3a4a42;
}

.review-card:hover .stars .empty {
  color: #ddd;
}

.stars .half {
  background: linear-gradient(90deg, #e85a2a 50%, #3a4a42 50%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.review-card:hover .stars .half {
  background: linear-gradient(90deg, #e85a2a 50%, #ddd 50%);
  -webkit-background-clip: text;
  background-clip: text;
}

.rating-num {
  font-size: 0.8rem;
  color: #8aab9a;
  transition: color 0.25s ease;
}

.review-card:hover .rating-num {
  color: #666;
}

.read-more {
  background: transparent;
  border: 1px solid #e85a2a;
  color: #e85a2a;
  padding: 10px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  align-self: flex-end;
  transition: all 0.2s ease;
}

.read-more:hover {
  background: #e85a2a;
  color: #fff;
}

.read-more .arrow {
  margin-left: 6px;
}

.progress-bar {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 50px 20px !important;
  max-width: 90%;
  margin-top: auto !important;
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

@media (max-height: 1000px) {
  .reviews-section {
    height: 140vh !important;
  }
  .reviews-sticky {
    height: 75vh !important;
    padding-top: 20px !important;
    padding-bottom: 4px !important;
  }
  .reviews-header h2 {
    font-size: 2.4rem;
  }
  .section-quote h2 {
    font-size: 2rem;
  }
  .progress-bar {
    padding: 16px 50px 16px !important;
  }
}

@media (max-width: 900px) {
  .reviews-section { height: auto !important; }
  .reviews-sticky { 
    position: relative; 
    height: auto !important; 
    padding: 40px 0; 
  }
  .reviews-content { transform: none !important; padding-left: 20px; }
  .reviews-track { overflow-x: auto; width: 100%; padding-bottom: 20px; }
  .review-card { width: 300px; height: 480px; }
  .reviews-header { padding: 0 20px 30px; max-width: 100%; }
  .reviews-header h2 { font-size: 2.2rem; }
  .section-quote { display: none; }
  .progress-bar { display: none; }
}
</style>