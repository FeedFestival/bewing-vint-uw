import { LabelValue } from '../models/LabelValue';

export type MatchMode =
  | 'startsWith'
  | 'contains'
  | 'notContains'
  | 'endsWith'
  | 'equals'
  | 'notEquals'
  | 'in'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'between'
  | 'is'
  | 'isNot';

export const MATCH_MODE_OPTIONS: LabelValue<string>[] = [
  {
    label: 'Contains',
    value: 'contains',
  },
  {
    label: 'In',
    value: 'in',
  },
];
