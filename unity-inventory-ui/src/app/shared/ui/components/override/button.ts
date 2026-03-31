export const buttonCss = () => {
  return `

    .p-button-outlined {

        background-color: var(--color-bg--300);

        .p-button-label {
            text-transform: uppercase;
            font-size: 20px;
            font-variation-settings: normal;
            letter-spacing: 0.56px;
            line-height: 30px;  
        }

        &:not(.p-button-secondary) {
            text-shadow: var(--ui-glow-text);
        }

        &.p-button-secondary {

            -webkit-clip-path: var(--ui-notch-path);
            clip-path: var(--ui-notch-path);

            :before {
                background-color: var(--color-primary--600);
                bottom: 5px;
                content: "";
                display: block;
                height: 3px;
                position: absolute;
                right: -6px;
                top: auto;
                transform: rotate(-45deg);
                width: var(--ui-notch-hypotenuse);
                z-index: 100;
            }
        }
    }

`;
};
