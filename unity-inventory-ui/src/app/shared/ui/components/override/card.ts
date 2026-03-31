export const cardCss = () => {
  return `

  .cyberpunk.p-card {
    .p-card-body {
      background: var(--color-bg--300);
      border: 1px solid var(--color-primary--600);
    }
  }

  .section.p-card {
    .p-card-header {
      color: var(--color-primary--500);
      letter-spacing: 0.035rem;
      text-shadow: var(--ui-glow-text);
      text-transform: uppercase;

      padding-top: var(--p-card-body-padding);

      > h1, h2, h3, h4, h5, h6 {
        margin-top: 0;
        padding-left: var(--p-card-body-padding);
      }
    }

    .p-card-body {
      padding-top: 0;
    }
  }

  .p-card.p-0 {
    .p-card-body {
      padding: 0;
    }
  }

`;
};
