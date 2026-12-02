<template>
  <section class="cta">
    <div class="cta-overlay"></div>

    <div class="cta-content">
      <h2>Are you ready to take charge of your life and achieve your full potential?</h2>
      <p>
        Look no further! Sylvan is here to guide you on your journey towards personal growth, success, and fulfillment.
      </p>
      <button class="btn">Sign Up</button>
    </div>
  </section>
</template>

<style scoped>
.cta {
  background-image: url('/images/bg-oryginal.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-repeat: no-repeat;
  color: white;
  text-align: center;
  padding: 120px 40px;
  position: relative;
  overflow: hidden;
}

.cta-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 28, 24, 0.35) 0%,
    rgba(15, 28, 24, 0.45) 50%,
    rgba(15, 28, 24, 0.6) 100%
  );
  z-index: 1;
}

.cta-content {
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

.cta h2 {
  font-size: 2.8rem;
  font-weight: 500;
  line-height: 1.2;
  margin: 0 0 20px;
}

.cta p {
  font-size: 1.1rem;
  opacity: 0.85;
  margin: 0 0 30px;
}

.btn {
  padding: 14px 40px;
  background: #e85a2a;
  color: #ffffff;
  border: none;
  border-radius: 40px;
  font-size: 1rem;
  cursor: pointer;
  transition: background 0.2s ease;
}

.btn:hover {
  background: #ff7a4a;
}

@media (max-width: 700px) {
  .cta {
    padding: 80px 20px;
  }

  .cta h2 {
    font-size: 2rem;
  }

  .cta p {
    font-size: 1rem;
  }
}
</style>