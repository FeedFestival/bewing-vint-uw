import { Injectable } from '@angular/core';
import { map, Observable, of, switchMap } from 'rxjs';
import { Apparel, Item, Weapon } from './models/item';
import { apparelItems, miscItems, weaponItems } from './testing/items';

@Injectable({ providedIn: 'root' })
export class ItemService {
  getEquippedApparelIds(): Observable<number[]> {
    return of([11, 15]);
  }

  getEquippedApparel(): Observable<Apparel[]> {
    return this.getEquippedApparelIds().pipe(
      switchMap(equippedIds => this.getApparelItems().pipe(map(apparels => ({ equippedIds, apparels })))),
      map(payload => {
        return payload.apparels.filter(apparel => payload.equippedIds.includes(apparel.id));
      }),
    );
  }

  getWeaponItems(): Observable<Weapon[]> {
    return of(weaponItems).pipe(
      map(items =>
        items.map(it => ({ ...it, valuePerVolumeWeight: Math.ceil(it.value / it.volume / it.weight) })),
      ),
    );
  }

  getMiscItems(): Observable<Item[]> {
    return of(miscItems).pipe(
      map(items =>
        items.map(it => ({ ...it, valuePerVolumeWeight: Math.ceil(it.value / it.volume / it.weight) })),
      ),
    );
  }

  getApparelItems(): Observable<Apparel[]> {
    return of(apparelItems).pipe(
      map(items =>
        items.map(it => ({ ...it, valuePerVolumeWeight: Math.ceil(it.value / it.volume / it.weight) })),
      ),
    );
  }
}
