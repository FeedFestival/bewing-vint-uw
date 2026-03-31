// @ts-nocheck
import { InputTextConfig } from './models/inputtest';
import {
  breadcrumbCss,
  buttonCss,
  datatableCss,
  datepickerCss,
  inputgroupCss,
  inputtextCss,
  listboxCss,
  selectCss,
  treetableCss,
} from './override';
import { multiselectCss } from './override/multiselect';
import { picklistCss } from './override/picklist';
import { tagCss } from './override/tag';
import { textareaCss } from './override/textarea';
import { tooltipCss } from './override/tooltip';
import { MyPreset } from './theme';
import { cardCss } from './components/override/card';

export interface PresetComponents {
  inputtext?: InputTextConfig;
}

export interface Preset {
  primitive: any;
  semantic: any;
  components: PresetComponents;
}

export enum COMPONENT {
  TOOLTIP = 'tooltip',
  DATATABLE = 'datatable',
  BUTTON = 'button',
  INPUTTEXT = 'inputtext',
  INPUTGROUP = 'inputgroup',
  BREADCRUMB = 'breadcrumb',
  SELECT = 'select',
  LISTBOX = 'listbox',
  DATEPICKER = 'datepicker',
  TAG = 'tag',
  MULTISELECT = 'multiselect',
  TREETABLE = 'treetable',
  TEXTAREA = 'textarea',
  PICKLIST = 'picklist',
}

export const components: string[] = [
  'card',

  //   COMPONENT.DATATABLE,
  //   'paginator',

  //   COMPONENT.TOOLTIP,
  //   COMPONENT.BUTTON,

  //   'tieredmenu',
  //   COMPONENT.INPUTTEXT,
  //   COMPONENT.TEXTAREA,
  //   COMPONENT.INPUTGROUP,
  //   'floatlabel',
  //   'checkbox',
  //   COMPONENT.BREADCRUMB,
  //   COMPONENT.SELECT,
  //   'dialog',
  //   'toast',
  //   'progressbar',

  //   // UserManagement
  //   COMPONENT.LISTBOX,

  //   // Sap Synchronization
  //   COMPONENT.DATEPICKER,

  //   // System
  //   'tabs',
  //   COMPONENT.TAG,

  //   // Reports
  //   COMPONENT.MULTISELECT,

  //   // Interface Status
  //   COMPONENT.TREETABLE,

  //   // WeekSummary
  //   'accordion',
  //   'radiobutton',

  //   // PoTypes
  //   'autocomplete',

  //   // Final Releaser
  //   'contextmenu',
  //   'popover',
  //   COMPONENT.PICKLIST,
];

export const myTheme = (components: string[]) => {
  const primengPreset = MyPreset as Preset;

  const usedComponents: PresetComponents = {};

  for (let key in primengPreset.components) {
    components.forEach((componentKey) => {
      if (key === componentKey) {
        usedComponents[key] = primengPreset.components[key];
      }
    });
  }

  usedComponents['card'].css = cardCss;
  //   usedComponents[COMPONENT.DATATABLE].css = datatableCss;
  //   usedComponents[COMPONENT.TOOLTIP].css = tooltipCss;
  //   usedComponents[COMPONENT.BUTTON].css = buttonCss;
  //   usedComponents[COMPONENT.INPUTTEXT].css = inputtextCss;
  //   usedComponents[COMPONENT.TEXTAREA].css = textareaCss;
  //   usedComponents[COMPONENT.INPUTGROUP].css = inputgroupCss;
  //   usedComponents[COMPONENT.SELECT].css = selectCss;
  //   usedComponents[COMPONENT.LISTBOX].css = listboxCss;
  //   usedComponents[COMPONENT.DATEPICKER].css = datepickerCss;
  //   usedComponents[COMPONENT.TAG].css = tagCss;
  //   usedComponents[COMPONENT.MULTISELECT].css = multiselectCss;
  //   usedComponents[COMPONENT.TREETABLE].css = treetableCss;
  //   usedComponents[COMPONENT.BREADCRUMB].css = breadcrumbCss;
  //   usedComponents[COMPONENT.PICKLIST].css = picklistCss;

  const myPreset: Preset = {
    primitive: primengPreset.primitive,
    semantic: primengPreset.semantic,
    components: {
      ...usedComponents,
    },
  };

  return myPreset;
};
