import Component from '@glimmer/component';
import { modifier } from 'ember-modifier';

interface Args {
  progress: number;
}

export default class UiProgressComponent extends Component<Args> {
  setProgress = modifier((element: HTMLDivElement) => {
    element.style.setProperty('width', `${this.args.progress | 0}%`);
  });
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Ui::Progress': typeof UiProgressComponent;
  }
}
