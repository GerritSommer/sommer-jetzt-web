import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import type DesignColorsController from '../../controllers/design/colors';
import { on } from '@ember/modifier';
import { fn } from '@ember/helper';

interface DesignColorsTemplateSignature {
  Args: {
    controller: DesignColorsController;
  };
}

const DesignColorsTemplate: TOC<DesignColorsTemplateSignature> = <template>
  {{pageTitle "Colors"}}

  <main>
    <div class="color-cards">
      {{#each @controller.colors as |color|}}
        <div class="color-card">
          <span title={{color.name}}>{{color.name}}</span>
          <span>#{{color.value}}</span>
          <button
            type="button"
            class="color-block bg-{{color.class}}"
            {{on "click" (fn @controller.copyToClipboard color.class)}}
          >
            <span class="sr-only">Copy hex code for
              {{color.name}}
              to clipboard</span>
          </button>
        </div>
      {{/each}}
    </div>
  </main>
</template>;

export default DesignColorsTemplate;
