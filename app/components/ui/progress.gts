import Component from '@glimmer/component';
import { modifier } from 'ember-modifier';
import or from 'ember-truth-helpers/helpers/or';

interface Args {
  progress: number;
}

export default class UiProgressComponent extends Component<Args> {
  <template>
    <div
      class="bg-gray-200 rounded w-full h-2 overflow-hidden"
      role="progressbar"
      aria-label="Upload progress"
      aria-valuenow={{or @progress 0}}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div class="bg-black h-2" {{this.setProgress}}></div>
    </div>
  </template>
  setProgress = modifier((element: HTMLDivElement) => {
    element.style.setProperty('width', `${this.args.progress | 0}%`);
  });
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    'Ui::Progress': typeof UiProgressComponent;
  }
}
