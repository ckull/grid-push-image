import styled from "styled-components";

export const Container = styled.div`
  --color-bg: #92676c;
  --color-grad-1: #334669;
  --color-grad-2: #0e2284;
  --cgap: 5%;
  --rgap: 5%;
  --rows: 7;
  --columns: 7;
  --card-radius: 5%;

  display: grid;
  position: relative;
  grid-template-areas: "main";
  grid-template-columns: 100%;
  grid-template-rows: 100%;

  --item-width: calc(
    (100% + (var(--columns) - 1) * var(--cgap)) / var(--columns)
  );
  --item-height: calc((100% + (var(--rows) - 1) * var(--rgap)) / var(--rows));

  width: calc(100% + var(--item-width) * 2 + var(--cgap) * 2);
  height: calc(100% + var(--item-height) * 2 + var(--rgap) * 2);

  left: calc(-1 * var(--item-width) - var(--cgap));
  top: calc(-1 * var(--item-height) - var(--rgap));
  background-image: url(/images/noise.png),
    radial-gradient(ellipse at top, var(--color-grad-1), transparent),
    radial-gradient(ellipse at bottom, var(--color-grad-2), transparent);
  background-size: 180px, 100%, 200%;
  background-attachment: fixed;
  background-color: var(--color-bg);

  .grid {
    grid-area: main;
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: repeat(var(--columns), 1fr);
    grid-template-rows: repeat(var(--rows), 1fr);
    grid-row-gap: var(--rgap);
    grid-column-gap: var(--cgap);
    pointer-events: none;
  }

  .grid__item {
    width: 100%;
    height: 100%;
    position: relative;
    will-change: transform, opacity;
  
  }

  .pos-1 {
    grid-area: 2 / 2 / 3 / 3;
  }
  .pos-2 {
    grid-area: 4 / 2 / 5 / 3;
  }
  .pos-3 {
    grid-area: 6 / 2 / 7 / 3;
  }
  .pos-4 {
    grid-area: 3 / 3 / 4 / 4;
  }
  .pos-5 {
    grid-area: 5 / 3 / 6 / 4;
  }
  .pos-6 {
    grid-area: 2 / 4 / 3 / 5;
  }
  .pos-7 {
    grid-area: 4 / 4 / 5 / 5;
  }
  .pos-8 {
    grid-area: 6 / 4 / 7 / 5;
  }
  .pos-9 {
    grid-area: 3 / 5 / 4 / 6;
  }
  .pos-10 {
    grid-area: 5 / 5 / 6 / 6;
  }
  .pos-11 {
    grid-area: 2 / 6 / 3 / 7;
  }
  .pos-12 {
    grid-area: 4 / 6 / 5 / 7;
  }
  .pos-13 {
    grid-area: 6 / 6 / 7 / 7;
  }
  .pos-14 {
    grid-area: 3 / 7 / 4 / 8;
  }
  .pos-15 {
    grid-area: 5 / 7 / 6 / 8;
  }
  .pos-north {
    grid-row: 1;
  }
  .pos-south {
    grid-row: var(--rows);
  }
  .pos-west {
    grid-column: 1;
  }
  .pos-east {
    grid-column: var(--columns);
  }

  .grid__img {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: 50% 50%;
    pointer-events: auto;
    filter: brightness(0.6);
    cursor: pointer;
    will-change: transform, border-radius;

  }

  .grid--rounded .grid__img {
    border-radius: var(--card-radius);
    will-change: transform, border-radius;
  }

  .grid--scale .grid__img {
    aspect-ratio: 1;
    width: auto;
    height: 100%;
  }

  .fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    /* background: rgba(0, 0, 0, 0.9); */
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    pointer-events: none;
  }

  .grid__img--fullscreen {
    width: 90vw;
    height: 90vh;
    cursor: pointer;
  }

  .fullscreen .grid__img {
    position: relative;
    zindex: 1000;
  }

  .fullscreen--rounded {
    width: calc(100% - 30px);
    height: calc(100% - 30px);
    top: 15px;
    left: 15px;
  }

  .fullscreen--rounded .grid__img {
    border-radius: var(--card-radius);

  }

  .fullscreen--scale {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
  }

  .fullscreen--scale .grid__img {
    aspect-ratio: 1;
    width: auto;
    height: 40vh;
  }
`;
