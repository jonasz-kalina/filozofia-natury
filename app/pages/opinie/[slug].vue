<template>
  <section class="review-detail" v-if="review">
    <div class="container">
      <div class="review-card">
        <div class="review-image">
          <img :src="review.image" :alt="review.author" />
        </div>

        <div class="meta">
          <div class="meta-left">
            <span class="date">{{ review.date }}</span>
            <span class="author">{{ review.author }}</span>
          </div>
          <NuxtLink to="/#reviews" class="back">← Wróć</NuxtLink>
        </div>

        <h1>{{ review.title }}</h1>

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

        <div class="content">
          <p v-for="(paragraph, i) in review.content" :key="i">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </section>

  <section v-else class="review-detail">
    <div class="container">
      <p>Nie znaleziono opinii.</p>
      <NuxtLink to="/#reviews" class="back">← Wróć do opinii</NuxtLink>
    </div>
  </section>
</template>

<script setup>
import { useRoute } from 'vue-router'
import reviewsData from '~/data/reviews.json'

const route = useRoute()
const review = reviewsData.find(r => r.slug === route.params.slug)
</script>

<style scoped>
.review-detail {
  background: #1d382e;
  min-height: 100vh;
  padding: 80px 20px;
  color: #f0f5f2;
}

.container {
  max-width: 720px;
  margin: 0 auto;
}

.back {
  color: #e85a2a;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
}

.back:hover {
  color: #ff7a4a;
}

.review-card {
  background: #243530;
  border: 1px solid #3a4a42;
  border-radius: 22px;
  padding: 0 0 48px;
  overflow: hidden;
}

.review-image {
  width: 100%;
  height: 420px;
  overflow: hidden;
}

.review-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 25%;
}

.meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  font-size: 0.85rem;
  color: #7a9a8a;
  margin: 28px 40px 16px;
}

.meta-left {
  display: flex;
  gap: 16px;
}

h1 {
  font-size: 2.6rem;
  font-weight: 500;
  margin: 0 40px 20px;
  line-height: 1.15;
  color: #f0f5f2;
}

.stars-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 40px 32px;
}

.stars {
  color: #e85a2a;
  font-size: 1.3rem;
  letter-spacing: 2px;
}

.stars .empty {
  color: #3a4a42;
}

.stars .half {
  background: linear-gradient(90deg, #e85a2a 50%, #3a4a42 50%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.rating-num {
  font-size: 0.9rem;
  color: #8aab9a;
}

.content {
  padding: 0 40px;
}

.content p {
  font-size: 1.05rem;
  line-height: 1.7;
  color: #c8d5cc;
  margin: 0 0 1.2em;
}

.content p:last-child {
  margin-bottom: 0;
}

@media (max-width: 700px) {
  .review-card {
    padding: 0 0 32px;
  }

  .review-image {
    height: 280px;
  }

  .review-image img {
    object-position: center 20%;
  }

  .meta {
    margin: 20px 24px 12px;
  }

  h1 {
    font-size: 2rem;
    margin: 0 24px 16px;
  }

  .stars-wrap {
    margin: 0 24px 24px;
  }

  .content {
    padding: 0 24px;
  }
}
</style>