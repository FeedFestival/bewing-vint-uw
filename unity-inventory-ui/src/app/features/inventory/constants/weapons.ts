import { ColumnSetting } from '../../../shared/models';

type Key =
  | 'INVENTORY'
  | 'DAMAGE'
  | 'DAMAGE_PER_SECOND'
  | 'VOLUME'
  | 'WEIGHT'
  | 'VALUE'
  | 'VALUE_PER_VOLUME_WEIGHT';

export const WEAPON_COL: Record<Key, ColumnSetting> = {
  INVENTORY: new ColumnSetting({
    header: 'INVENTORY',
    field: 'inventory',
  }),
  DAMAGE: new ColumnSetting({
    header: 'DMG',
    field: 'damage',
    type: 'number',
  }),
  DAMAGE_PER_SECOND: new ColumnSetting({
    header: 'DPS',
    field: 'damagePerSecond',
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

export const WEAPON_COLUMNS = [
  WEAPON_COL.INVENTORY,
  WEAPON_COL.DAMAGE,
  WEAPON_COL.DAMAGE_PER_SECOND,
  WEAPON_COL.VOLUME,
  WEAPON_COL.WEIGHT,
  WEAPON_COL.VALUE,
  WEAPON_COL.VALUE_PER_VOLUME_WEIGHT,
];
