import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { WEAPON_COL, WEAPON_COLUMNS } from '../../constants/weapons';
import { InventoryList } from '../inventory-list';

@Component({
  selector: 'app-weapon-inventory-list',
  imports: [TableModule, NgClass],
  templateUrl: '../inventory-list.html',
  styleUrl: '../inventory-list.scss',
})
export class WeaponInventoryList extends InventoryList {
  override COL = WEAPON_COL;
  override COLS = WEAPON_COLUMNS;

  constructor() {
    super();
    this.itemService.getWeaponItems().subscribe(data => {
      this.items = data;
    });
  }
}
