import { NgClass } from '@angular/common';
import { Component } from '@angular/core';
import { TableModule, TableRowSelectEvent } from 'primeng/table';
import { APPAREL_COL, APPAREL_COLUMNS } from '../../constants/apparel-item-col';
import { InventoryList } from '../inventory-list';
import { Apparel } from '../../models/item';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';
import { EQUIP_SYMBOL, UNEQUIP_SYMBOL } from '../../constants/symbols';

@Component({
  selector: 'app-apparel-inventory-list',
  imports: [TableModule, NgClass],
  templateUrl: './apparel-inventory-list.html',
  styleUrl: '../inventory-list.scss',
})
export class ApparelInventoryList extends InventoryList {
  override COL = APPAREL_COL;
  override COLS = APPAREL_COLUMNS;

  selected: Apparel[] = [];

  private originallyEquippedIds: number[] = [];

  constructor() {
    super();

    this.itemService
      .getApparelItems()
      .pipe(
        tap(items => (this.items = items)),
        switchMap(() => this.itemService.getEquippedApparelIds()),
        takeUntilDestroyed(),
      )
      .subscribe(equippedIds => {
        this.originallyEquippedIds = equippedIds;
        const equipped = this.items.filter(it => equippedIds.some(eId => eId === it.id));
        this.selected = equipped as Apparel[];
        this.onSelectionConfirmed();
      });
  }

  onRowSelect(event: TableRowSelectEvent): void {
    // We should check if the item slot is already occupied on the Unit
    // - if so, we unequip it and then equip the new item

    this.onSelectionConfirmed();
  }

  onRowUnselect(event: TableRowSelectEvent): void {
    this.onSelectionConfirmed();
  }

  onSelectionConfirmed(): void {
    this.items.forEach(it => {
      const isEquipped = this.selected.some(sel => sel.id === it.id);
      if (isEquipped) {
        it.selected = EQUIP_SYMBOL;
      } else if (this.originallyEquippedIds.includes(it.id)) {
        it.selected = UNEQUIP_SYMBOL;
      } else {
        delete it.selected;
      }
    });
  }
}
