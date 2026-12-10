import UiDrawer from 'ember-ui/components/ui/drawer';
import pageTitle from 'ember-page-title/helpers/page-title';
import UiDropdown from 'ember-ui/components/ui/dropdown';
import { LinkTo } from '@ember/routing';

const ComponentsTemplate = <template>
  {{pageTitle "Components"}}

  <aside>
    <nav aria-label="sub-navigation">
      <ul>
        <li>
          <LinkTo @route="design.components.buttons">
            Buttons
          </LinkTo>
        </li>
        <li>
          <LinkTo @route="design.components.drawer">
            Drawer
          </LinkTo>
        </li>
        <li>
          <LinkTo @route="design.components.dropdown">
            Dropdown
          </LinkTo>
        </li>
        <li>
          <LinkTo @route="design.components.notifications">
            Notifications
          </LinkTo>
        </li>
      </ul>
    </nav>
  </aside>

  <main class="container">
    <h2>Components</h2>

    {{outlet}}
  </main>
</template>;

export default ComponentsTemplate;
