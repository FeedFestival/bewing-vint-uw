export const datatableCss = () => {
  return `

  .p-datatable-table {

    .p-datatable-thead {
        > tr {
         
            > th {
                font-family: 'Rajdhani-Bold', monospace;
                border: 1px solid transparent;

                &.number {
                    > div.flex {
                        flex-direction: row-reverse;
                        justify-content: flex-start;
                    }
                }

                &.p-datatable-column-sorted {
                    text-shadow: var(--ui-header-glow-text);
                }

                &:hover {
                    text-shadow: var(--ui-header-glow-text);
                    border-color: var(--color-primary--600);
                }
            }
        }
    }

    .p-datatable-tbody {
        > tr {
            
            &:hover {
                > td {
                    border-color: var(--color-primary--600);
                }
            }

            > td {
                border-top: 1px solid transparent;
                border-color: transparent;

                &.number {
                    text-align: right;
                }
            }
        }
    }
  }

`;
};
