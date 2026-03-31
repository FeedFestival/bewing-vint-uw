import { NgClass, NgStyle } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-inventory-dashboard',
  imports: [NgStyle, NgClass],
  templateUrl: './inventory-dashboard.html',
  styleUrl: './inventory-dashboard.scss',
})
export class InventoryDashboard implements AfterViewInit {
  @ViewChild('inventorySpace') inventorySpace!: ElementRef<HTMLDivElement>;

  availableVolume = 75;
  usedVolume = 45;

  matrix!: any[][];
  squareSize = 50;
  squarePadding = 5;

  ngAfterViewInit(): void {
    console.log('inventorySpace: ', this.inventorySpace);

    const rowCount = this.bestGrid_v2(this.availableVolume);
    console.log('rowCount: ', rowCount);

    // let isOdd = this.isOdd(this.availableVolume);
    // if (isOdd) {
    //   this.availableVolume += 1;
    // }
    // isOdd = this.isOdd(this.usedVolume);
    // if (isOdd) {
    //   this.usedVolume -= 1;
    // }

    this.squareSize = this.inventorySpace.nativeElement.clientWidth / rowCount;
    this.squarePadding = this.squareSize * 0.1;

    this.createMatrix(rowCount);

    this.ocupyMatrix();
  }

  private createMatrix(count: number) {
    const matrix: any[][] = [];
    let i = 0;
    for (let x = 0; x < count; x++) {
      matrix.push([]);
      for (let y = 0; y < count; y++) {
        matrix[x].push({
          class: i < this.availableVolume ? 'available' : '',
        });
        i++;
      }
    }

    console.log('matrix: ', matrix);

    this.matrix = matrix;
  }

  private ocupyMatrix() {
    let percent = Math.ceil((this.usedVolume / this.availableVolume) * 100);
    for (let x = 0; x < this.matrix.length; x++) {
      const row = this.matrix[x];
      for (let y = 0; y < row.length; y++) {
        if (percent <= 0) {
          return;
        }

        const cell = row[y];
        cell.class = 'used';
        percent--;
      }
    }
  }

  private isOdd = (n: number) => (n & 1) === 1;

  private bestGrid_v2(n: number): number {
    for (let i = 2; i <= 16; i++) {
      const maxValue = i * i;
      if (n <= maxValue) {
        return i;
      }
    }
    return 16;
  }
}
