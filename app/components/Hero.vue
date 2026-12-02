<template>
  <section class="hero">
    <div class="hero-overlay"></div>

    <div class="hero-content">
      <h1>Natura</h1>
      <p>Teraz nadszedł Twój czas na zmiany</p>
    </div>

    <svg class="skew" viewBox="0 0 1440 100" preserveAspectRatio="none">
      <path d="M0,35 L370,100 L1440,35 L1440,100 L0,100 Z" fill="#dde4d7"/>
    </svg>
  </section>
</template>

<style scoped>
.hero {
  height: 95vh;
  background-image: url('/images/bg-oryginal.jpg');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(15, 28, 24, 0.25) 0%,
    rgba(15, 28, 24, 0.35) 60%,
    rgba(15, 28, 24, 0.55) 85%,
    #0f1c18 100%
  );
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  padding: 0 20px;
}

.hero-content h1 {
  font-family: 'ivypresto-display', serif;
  font-size: 200px;
  font-weight: 400;
  margin: 0;
  line-height: 1;
}

.hero-content p {
  font-size: 1.15rem;
  margin-top: -14px;
  opacity: 0.85;
  text-align: right;
  padding-right: 8px;
  font-weight: 200;
  letter-spacing: 1.2px;
}

.skew {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 140px;
  z-index: 2;
}

@media (max-width: 700px) {
  .hero-content h1 {
    font-size: 6rem;
    line-height: 0.95;
  }

  .hero-content p {
    font-size: 1rem;
    margin-top: -6px;
    letter-spacing: 0.8px;
    font-weight: 200;
  }

  .skew {
    height: 100px;
  }
}

@media (max-width: 380px) {
  .hero-content {
    padding: 0 16px;
  }

  .hero-content h1 {
    font-size: 4.8rem;
    line-height: 0.92;
  }

  .hero-content p {
    font-size: 0.95rem;
    margin-top: -4px;
    letter-spacing: 0.6px;
    font-weight: 200;
  }

  .skew {
    height: 80px;
  }
}
</style>