export interface Item {
  id: number;
  inventory: string;
  //
  volume: number;
  weight: number;
  value: number;
  valuePerVolumeWeight: number;

  //

  selected?: string;
}

export interface Weapon extends Item {
  damage: number;
  damagePerSecond: number;
}

export interface Apparel extends Item {
  defense: number;
}
