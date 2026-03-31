export const dividerCss = () => {
  return `

  .p-divider {
    &:before {
        background-color: var(--color-primary--500);
        box-shadow: var(--ui-glow);
    }

    .p-divider-content {
        box-shadow: var(--ui-glow);
        text-shadow: var(--ui-glow-text);
    }
  }

  .p-divider.dvd2 {
  
    &:before {
        height: 2px;
    }
  }

`;
};
