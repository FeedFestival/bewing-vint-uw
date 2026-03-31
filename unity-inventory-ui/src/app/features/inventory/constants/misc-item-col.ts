import { ColumnSetting } from '../../../shared/models';

type Key = 'INVENTORY' | 'VOLUME' | 'WEIGHT' | 'VALUE' | 'VALUE_PER_VOLUME_WEIGHT';

export const MISC_COL: Record<Key, ColumnSetting> = {
  INVENTORY: new ColumnSetting({
    header: 'INVENTORY',
    field: 'inventory',
  }),
  VOLUME: new ColumnSetting({
    header: 'VOL',
    field: 'volume',
    type: 'number',
  }),
  WEIGHT: new ColumnSetting({
    header: 'WT',
    field: 'weight',
    type: 'number',
  }),
  VALUE: new ColumnSetting({
    header: 'VAL',
    field: 'value',
    type: 'number',
  }),
  VALUE_PER_VOLUME_WEIGHT: new ColumnSetting({
    header: 'VVW',
    field: 'valuePerVolumeWeight',
    type: 'number',
  }),
};

export const MISC_COLUMNS: ColumnSetting[] = [
  MISC_COL.INVENTORY,
  MISC_COL.VOLUME,
  MISC_COL.WEIGHT,
  MISC_COL.VALUE,
  MISC_COL.VALUE_PER_VOLUME_WEIGHT,
];
