// @ts-nocheck
import { InputTextConfig } from './models/inputtest';
import { cardCss } from './components/override/card';
import { datatableCss } from './components/override/datatable';
import { dividerCss } from './components/override/divider';
import { buttonCss } from './components/override/button';
import { MyPreset } from './theme';

export interface PresetComponents {
  inputtext?: InputTextConfig;
}

export interface Preset {
  primitive: any;
  semantic: any;
  components: PresetComponents;
}

export const components: string[] = ['card', 'divider', 'datatable', 'button', 'scrollpanel'];

export const myTheme = (components: string[]) => {
  const primengPreset = MyPreset as Preset;

  const usedComponents: PresetComponents = {};

  for (let key in primengPreset.components) {
    components.forEach(componentKey => {
      if (key === componentKey) {
        usedComponents[key] = primengPreset.components[key];
      }
    });
  }

  usedComponents['card'].css = cardCss;
  usedComponents['divider'].css = dividerCss;
  usedComponents['datatable'].css = datatableCss;
  usedComponents['button'].css = buttonCss;

  const myPreset: Preset = {
    primitive: primengPreset.primitive,
    semantic: primengPreset.semantic,
    components: {
      ...usedComponents,
    },
  };

  return myPreset;
};
