import { NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ColumnSetting } from '../../../shared/models';
import { MISC_COL, MISC_COLUMNS } from '../constants/misc-item-col';
import { ItemService } from '../inventory.service';
import { Item } from '../models/item';

@Component({
  selector: 'app-inventory-list',
  imports: [TableModule, NgClass],
  templateUrl: './inventory-list.html',
  styleUrl: './inventory-list.scss',
})
export class InventoryList {
  items: Item[] = [];

  COL: Record<string, ColumnSetting> = MISC_COL;
  COLS: ColumnSetting[] = MISC_COLUMNS;

  protected readonly itemService = inject(ItemService);

  constructor() {
    this.itemService.getMiscItems().subscribe(data => {
      this.items = data;
    });
  }
}
