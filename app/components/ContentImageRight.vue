<template>
  <section class="content-image right">
    <div class="image-box">
      <img
        src="/images/time-now.jpg"
        alt="It's your time now"
      />
    </div>

    <div class="content-box">
      <h2>It's your<br>time now</h2>

      <p>
        Greetings, dear souls! I am Sylvan, your guide through the
        verdant realms of personal growth and empowerment.
        Nestled in the heart of nature, I draw inspiration from the
        wisdom of the forest to help you navigate the intricate paths
        of your own journey. With roots deeply anchored in resilience
        and branches reaching for the skies of limitless potential,
        I invite you to embrace change and flourish.
      </p>

      <button class="btn">
        Learn More
      </button>
    </div>
  </section>
</template>

<style scoped>
.content-image {
  display: flex;
  align-items: flex-start;
  gap: 80px;
  background: #dde4d7;
  padding: 70px 0 70px 0;
  overflow: hidden;
}

.content-image.right {
  padding: 70px 0 70px 0;
}

.content-box {
  flex: 0 0 40%;
  background: #dde4d7;
  color: #1d382e;
  padding: 50px 40px;
  border-radius: 30px;
  margin-left: 0;
  margin-right: 8vw;
  transition: all 0.3s ease;
  align-self: center;
}

.content-image.right .content-box {
  margin-left: 0;
  margin-right: 8vw;
}

.content-box h2 {
  font-size: clamp(1.8rem, 2.4vw, 2.8rem);
  font-weight: 500;
  line-height: 1.05;
  margin: 0 0 25px;
  color: #1d382e;
}

.content-box p {
  font-size: 1.15rem;
  line-height: 1.7;
  opacity: 0.9;
  max-width: 420px;
  color: #1d382e;
  margin: 0 0 1em;
}

.btn {
  margin-top: 20px;
  padding: 14px 40px;
  background: #e85a2a;
  color: #ffffff;
  border: none;
  border-radius: 40px;
  cursor: pointer;
}

.btn:hover {
  background: #1d382e;
  color: #ffffff;
}

.image-box {
  flex: 0 0 46%;
  aspect-ratio: 1.15 / 1;
  overflow: hidden;
  border-radius: 0 42px 42px 0;
  align-self: center;
  margin-right: auto;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 30%;
  transition: transform 0.8s ease;
}

.image-box:hover img {
  transform: scale(1.08);
}

/* 1250 */

@media (max-width: 1250px) {
  .content-image {
    gap: 50px;
  }

  .content-box {
    padding: 40px 32px;
    margin-right: 6vw;
  }

  .content-image.right .content-box {
    margin-right: 6vw;
  }

  .content-box h2 {
    font-size: clamp(1.7rem, 2.6vw, 2.4rem);
    margin-bottom: 18px;
  }

  .content-box p {
    font-size: 1.1rem;
    line-height: 1.6;
  }

  .image-box {
    aspect-ratio: 1.05 / 1;
  }

  .btn {
    margin-top: 18px;
    padding: 12px 32px;
  }
}

/* 1100 */

@media (max-width: 1100px) {
  .content-image {
    gap: 36px;
  }

  .content-box {
    padding: 30px 24px;
    margin-right: 4vw;
  }

  .content-image.right .content-box {
    margin-right: 4vw;
  }

  .content-box h2 {
    font-size: clamp(1.55rem, 2.8vw, 2.1rem);
    margin-bottom: 16px;
  }

  .content-box p {
    font-size: 1.05rem;
    line-height: 1.55;
  }

  .image-box {
    aspect-ratio: 0.95 / 1;
  }

  .btn {
    margin-top: 16px;
    padding: 10px 28px;
  }
}

/* 900 */

@media (max-width: 900px) {
  .content-image {
    gap: 24px;
  }

  .content-box {
    flex: 0 0 320px;
    padding: 24px 20px;
    margin-right: 24px;
  }

  .content-image.right .content-box {
    margin-right: 24px;
  }

  .content-box h2 {
    font-size: clamp(1.45rem, 3vw, 1.9rem);
    margin-bottom: 14px;
  }

  .content-box p {
    font-size: 1rem;
    line-height: 1.5;
  }

  .image-box {
    aspect-ratio: 0.85 / 1;
  }

  .btn {
    margin-top: 14px;
    padding: 10px 24px;
  }
}

/* MOBILE */

@media (max-width: 700px) {
  .content-image {
    flex-direction: column;
    padding: 50px 20px;
    box-sizing: border-box;
    gap: 20px;
  }

  .content-box {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  .content-box h2 {
    font-size: 1.9rem;
    line-height: 1.1;
  }

  .image-box {
    width: 100%;
    max-width: none;
    box-sizing: border-box;
    border-radius: 30px;
    aspect-ratio: 1.2 / 1;
    margin-right: 0;
  }
}
</style>