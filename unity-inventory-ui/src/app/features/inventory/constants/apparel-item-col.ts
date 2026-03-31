import { ColumnSetting } from '../../../shared/models';

type Key = 'INVENTORY' | 'SELECTION' | 'DEFENSE' | 'VOLUME' | 'WEIGHT' | 'VALUE' | 'VALUE_PER_VOLUME_WEIGHT';

export const APPAREL_COL: Record<Key, ColumnSetting> = {
  INVENTORY: new ColumnSetting({
    header: 'INVENTORY',
    field: 'inventory',
  }),
  SELECTION: new ColumnSetting({
    header: '',
    field: 'selected',
  }),
  DEFENSE: new ColumnSetting({
    header: 'DEF',
    field: 'defense',
    type: 'number',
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

export const APPAREL_COLUMNS = [
  APPAREL_COL.INVENTORY,
  APPAREL_COL.SELECTION,
  APPAREL_COL.DEFENSE,
  APPAREL_COL.VOLUME,
  APPAREL_COL.WEIGHT,
  APPAREL_COL.VALUE,
  APPAREL_COL.VALUE_PER_VOLUME_WEIGHT,
];
