[mobile.css](https://github.com/user-attachments/files/36288983/mobile.css)
/* Телефоны и планшеты. */

@media (max-width: 1099px) {
  .frames:not(.frames--formats) {
    max-width: 38rem;
  }

  .blobs .blob {
    max-width: 20rem;
  }
}

@media (max-width: 768px) {
  :root {
    --gutter: 1.1rem;
  }

  /* ---------- Первый экран ----------
     Текст уходит в нижнюю часть баннера: лицо и фигура на hero-mobile.jpg.PNG открыты. */
  .hero {
    flex-direction: column;
    justify-content: flex-end;
    align-items: flex-end;
    min-height: min(92svh, 42rem);
    padding-block: clamp(3.5rem, 12vw, 5rem) 3.5rem;
  }

  .hero__image {
    object-position: center top;
  }

  .hero__content {
    align-self: stretch;
    padding-bottom: 12%;
  }

  .hero__title {
    font-size: clamp(2.2rem, 9.7vw, 4.5rem);
    letter-spacing: 0.045em;
  }

  .hero__subtitle {
    font-size: 0.71rem;
    max-width: 32rem;
    line-height: 1.85;
    letter-spacing: 0.11em;
  }

  .section {
    padding-block: 2.5rem;
  }

  /* ---------- Овалы в столбец ---------- */
  .blobs {
    flex-direction: column;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem;
    padding: 0;
  }

  .blobs .blob {
    --w: min(80vw, 21rem);
    flex: none;
    width: var(--w);
    max-width: var(--w);
  }

  /* ---------- Стеклянные рамки ---------- */
  .frames--formats {
    grid-template-columns: minmax(0, 1fr);
  }

  .frame {
    min-height: 0;
  }

  /* ---------- Заголовки и кнопки ---------- */
  .btn--xl {
    min-height: 4.3rem;
    font-size: clamp(1.1rem, 4.2vw, 1.6rem);
    padding-inline: 1.15rem;
    letter-spacing: 0.1em;
  }

  .section-title {
    font-size: 1.5rem;
    letter-spacing: 0.07em;
    gap: 0.6rem;
  }

  .section-title::before,
  .section-title::after {
    flex-basis: 0.5rem;
  }

  /* ---------- Отзывы ---------- */
  .gallery--vertical .gallery__photo {
    height: auto;
  }

  .section--results .container--narrow {
    padding-inline: 0;
  }

  .section--results .section-title {
    padding-inline: var(--gutter);
  }

  .reviews {
    grid-template-areas: 'p n' 'w w';
  }

  .review {
    height: auto;
    max-height: none;
  }

  /* ---------- Модальное окно ---------- */
  .description-dialog {
    width: calc(100% - 1.2rem);
    max-height: calc(100svh - 1.2rem);
    padding: 3.7rem 1.2rem 1.5rem;
    border-radius: 1.4rem;
  }

  .description-dialog .full-description,
  .description-dialog .point-list li {
    font-size: 0.95rem;
  }
}

@media (max-width: 380px) {
  .frame {
    padding: 1.05rem;
  }

  .frame__title {
    font-size: 1rem;
  }

  .section-title {
    font-size: 1.3rem;
  }

  .btn {
    letter-spacing: 0.08em;
    padding-inline: 1.1rem;
  }
}
