import type { TOC } from '@ember/component/template-only';
import type { BasicDropdownDefaultBlock } from 'ember-basic-dropdown/components/basic-dropdown';
import BasicDropdown from 'ember-basic-dropdown/components/basic-dropdown';

interface Signature {
  Args: {
    placement?: string; // e.g. 'bottom-start'
    disabled?: boolean;
  };
  Blocks: {
    trigger?: [BasicDropdownDefaultBlock['Trigger'], BasicDropdownDefaultBlock];
    customTrigger?: [BasicDropdownDefaultBlock];
    content: [BasicDropdownDefaultBlock['Content'], BasicDropdownDefaultBlock];
  };
}

const DropdownComponent: TOC<Signature> = <template>
  <BasicDropdown as |dropdown|>
    {{!-- <button
    type="button"
    class="trigger-bootstrap-feel"
    {{on "click" dropdown.actions.toggle}}
  >
    {{yield to="trigger"}}
  </button> --}}
    {{#if (has-block "customTrigger")}}
      {{yield dropdown to="customTrigger"}}
    {{else}}
      <dropdown.Trigger class="trigger-bootstrap-feel">
        {{yield dropdown.Trigger dropdown to="trigger"}}
      </dropdown.Trigger>
    {{/if}}
    <dropdown.Content class="content-bootstrap-feel slide-fade">
      {{yield dropdown.Content dropdown to="content"}}
    </dropdown.Content>
  </BasicDropdown>
</template>;

export default DropdownComponent;
