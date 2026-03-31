import { colorScheme } from './semantic-color-scheme';

export const semantic = {
  transitionDuration: '0s',
  focusRing: {
    width: '2px',
    style: 'solid',
    color: '{primary.color}',
    offset: '2px',
    shadow: 'none',
  },
  disabledOpacity: '0.6',
  iconSize: '1rem',
  anchorGutter: '0',
  primary: {
    50: '#f9fdf3',
    100: '#e4f5c5',
    200: '#cfed97',
    300: '#bae46a',
    400: '#a4dc3c',
    500: '#8fd40e',
    600: '#7ab40c',
    700: '#64940a',
    800: '#4f7508',
    900: '#395506',
    950: '#243504',
  },
  formField: {
    paddingX: '0.75rem',
    paddingY: '0.5rem',
    sm: {
      fontSize: '0.875rem',
      paddingX: '0.625rem',
      paddingY: '0.375rem',
    },
    lg: {
      fontSize: '1.125rem',
      paddingX: '0.875rem',
      paddingY: '0.625rem',
    },
    borderRadius: '{border.radius.xs}',
    focusRing: {
      width: '2px',
      style: 'solid',
      color: '{primary.color}',
      offset: '-1px',
      shadow: 'none',
    },
    transitionDuration: '{transition.duration}',
  },
  list: {
    padding: '0.125rem 0',
    gap: '0',
    header: {
      padding: '0.5rem 0.75rem 0.375rem 0.75rem',
    },
    option: {
      padding: '0.5rem 0.75rem',
      borderRadius: '0',
    },
    optionGroup: {
      padding: '0.5rem 0.75rem',
      fontWeight: '700',
    },
  },
  content: {
    borderRadius: '{border.radius.xs}',
  },
  mask: {
    transitionDuration: '0.15s',
  },
  navigation: {
    list: {
      padding: '0.125rem 0',
      gap: '0.25rem',
    },
    item: {
      padding: '0.5rem 0.75rem',
      borderRadius: '0',
      gap: '0.5rem',
    },
    submenuLabel: {
      padding: '0.5rem 0.75rem',
      fontWeight: '700',
    },
    submenuIcon: {
      size: '0.875rem',
    },
  },
  overlay: {
    select: {
      borderRadius: '{border.radius.xs}',
      shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    },
    popover: {
      borderRadius: '{border.radius.xs}',
      padding: '0.75rem',
      shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    },
    modal: {
      borderRadius: '{border.radius.xs}',
      padding: '1.25rem',
      shadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
    },
    navigation: {
      shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
    },
  },
  colorScheme: colorScheme,
};
