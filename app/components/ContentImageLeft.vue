<template>
  <section class="content-image left">
    <div class="content-box">
      <h2>Wyjazdy dla kobiet po 50</h2>

      <p>
        Wyjazdy dla kobiet po 50 stworzyłam z myślą o cichej prawdzie, o której wciąż mówi się
        za mało – o tym wyjątkowym momencie życia, w którym (tak jak ja dzisiaj, mając 50 lat)
        przestajesz już wszystkim coś udowadniać i zaczynasz pytać samą siebie: „czego teraz
        potrzebuję ja?”. Pięćdziesiątka to nie zjazd w dół, ale zaskakujący początek nowej
        wolności. To czas, gdy masz już za sobą wiele życiowych ról, zyskujesz bezcenną mądrość i
        coraz wyraźniej czujesz, że powierzchowny zgiełk Cię męczy, a ciało i dusza domagają się
        prawdy, spokoju oraz głębokiego kontaktu z samą sobą.
      </p>

      <NuxtLink to="/retreats" class="btn">
        Czytaj Więcej
      </NuxtLink>
    </div>

    <div class="image-box">
      <img
        src="/images/about.jpg"
        alt="Sylvan"
      />
    </div>
  </section>
</template>

<style scoped>
.content-image {
  display: flex;
  align-items: center;
  gap: 0;
  background: #dde4d7;
  padding: 70px 0 70px 0;
  overflow: hidden;
}

.content-image.left {
  padding: 70px 0 70px 0;
}

.content-box {
  flex: 0 0 34%;
  background: #dde4d7;
  color: #1d382e;
  padding: 50px 40px;
  border-radius: 30px;
  margin-right: 0;
  margin-left: 90px;
}

.content-image.left .content-box {
  margin-right: 0;
  margin-left: 90px;
}

.content-box h2 {
  font-size: 3rem;
  font-weight: 500;
  line-height: 0.9;
  margin: 0 0 25px;
  color: #1d382e;
}

.content-box p {
  font-size: 1rem;
  line-height: 1.7;
  opacity: 0.9;
  max-width: 420px;
  color: #1d382e;
}

.btn {
  margin-top: 30px;
  padding: 14px 40px;
  background: #e85a2a;
  color: #ffffff;
  border: none;
  border-radius: 40px;
  cursor: pointer;
}

.btn {
  display: inline-block;
  text-decoration: none;
  text-align: center;
}

.btn:hover {
  background: #1d382e;
  color: #ffffff;
}

.image-box {
  flex: 0 0 63%;
  aspect-ratio: 1.8 / 1;
  overflow: hidden;
  border-radius: 42px 0 0 42px;
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.8s ease;
}

.image-box:hover img {
  transform: scale(1.08);
}

/* 1250 */

@media (max-width: 1250px) {
  .content-box {
    padding: 40px 32px;
    margin-left: 60px;
  }

  .content-image.left .content-box {
    margin-left: 60px;
  }

  .content-box h2 {
    font-size: 3.2rem;
    margin-bottom: 20px;
  }

  .content-box p {
    font-size: 0.95rem;
    line-height: 1.6;
  }

  .btn {
    margin-top: 24px;
    padding: 12px 32px;
  }
}

/* 1100 */

@media (max-width: 1100px) {
  .content-box {
    padding: 30px 24px;
    margin-left: 40px;
  }

  .content-image.left .content-box {
    margin-left: 40px;
  }

  .content-box h2 {
    font-size: 2.8rem;
    margin-bottom: 18px;
  }

  .content-box p {
    font-size: 0.9rem;
    line-height: 1.55;
  }

  .btn {
    margin-top: 18px;
    padding: 10px 28px;
  }
}

/* 900 */

@media (max-width: 900px) {
  .content-box {
    flex: 0 0 300px;
    padding: 24px 20px;
    margin-left: 30px;
  }

  .content-image.left .content-box {
    margin-left: 30px;
  }

  .content-box h2 {
    font-size: 2.4rem;
    margin-bottom: 16px;
  }

  .content-box p {
    font-size: 0.88rem;
    line-height: 1.5;
  }

  .btn {
    margin-top: 16px;
    padding: 10px 24px;
  }

  .image-box {
    flex: 1;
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
    width: calc(100% - 40px);
    max-width: 650px;
    box-sizing: border-box;
    margin-left: 0 !important;
    margin-right: 0 !important;
  }

  .image-box {
    width: calc(100% - 40px);
    max-width: 650px;
    box-sizing: border-box;
    border-radius: 30px;
    aspect-ratio: 1.5 / 1;
  }
}
</style>