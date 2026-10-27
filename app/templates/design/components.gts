import UiDrawer from 'ember-ui/components/ui/drawer';
import pageTitle from 'ember-page-title/helpers/page-title';
import UiDropdown from 'ember-ui/components/ui/dropdown';

const ComponentsTemplate = <template>
  {{pageTitle "Components"}}

  <main class="container">
    <h2>Components</h2>

    <section class="container">
      <h3>
        Drawer
      </h3>
      <UiDrawer>
        my content
      </UiDrawer>
    </section>

    <section class="container">
      <h3>
        Dropdown
      </h3>
      <UiDropdown @label="Toggle dropdown">
        <:menu>
          <ul>
            <li>item</li>
            <li>item</li>
            <li>item</li>
            <li>item</li>
          </ul>
        </:menu>
      </UiDropdown>
    </section>
  </main>
</template>;

export default ComponentsTemplate;
