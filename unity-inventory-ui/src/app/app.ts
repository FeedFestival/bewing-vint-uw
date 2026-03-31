import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { InventoryList, WeaponInventoryList } from './features/inventory';
import { InventoryDashboard } from './features/inventory/inventory-dashboard/inventory-dashboard';
import { ApparelInventoryList } from './features/inventory/inventory-list/apparel/apparel-inventory-list';

@Component({
  selector: 'app-root',
  imports: [
    CardModule,
    DividerModule,
    ButtonModule,
    ScrollPanelModule,
    InventoryList,
    WeaponInventoryList,
    ApparelInventoryList,
    InventoryDashboard,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('unity-inventory-ui');
}
