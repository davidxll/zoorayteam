import { colorSchemeVariable, themeQuartz } from 'ag-grid-community';

export const FOX_HOUND_GRID_THEME = themeQuartz
  .withPart(colorSchemeVariable)
  .withParams(
    {
      backgroundColor: '#fffdf6',
      foregroundColor: '#213a2b',
      accentColor: '#166534',
    },
    'light',
  )
  .withParams(
    {
      backgroundColor: '#10251f',
      foregroundColor: '#ecfdf5',
      accentColor: '#ffc38b',
    },
    'dark',
  );
