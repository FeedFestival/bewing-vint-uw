import { MatchMode } from '../constants/matchMode';

export interface ColumnSettings {
  header?: string;
  field: string;
  sortField?: string;
  filterField?: string;
  matchMode?: MatchMode;
  type?: 'number' | 'date';
  //
  width?: number;
}

export class ColumnSetting implements ColumnSettings {
  header?: string;
  field: string;
  sortField: string;
  filterField: string;
  matchMode?: MatchMode;
  type?: 'number' | 'date';
  width?: number;

  constructor(data: ColumnSettings) {
    this.header = data.header;
    this.field = data.field;
    this.sortField = data.sortField ?? data.field;
    this.filterField = data.filterField ?? data.field;
    this.matchMode = data.matchMode;
    this.type = data.type;
    this.width = data.width;
  }
}
