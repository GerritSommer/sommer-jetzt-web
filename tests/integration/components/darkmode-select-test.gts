import { module, test } from 'qunit';
import { click, getRootElement, render } from '@ember/test-helpers';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import DarkmodeSelect from 'ember-ui/components/darkmode-select';
import { THEME_STORAGE_KEY } from 'ember-ui/services/theme';

module('Integration | Component | darkmode-select', function (hooks) {
  setupRenderingTest(hooks);

  hooks.beforeEach(function () {
    localStorage.removeItem(THEME_STORAGE_KEY);
  });

  hooks.afterEach(function () {
    localStorage.removeItem(THEME_STORAGE_KEY);
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-theme-preference');
  });

  test('selects light, dark, and system, persists the choice, and closes the menu', async function (assert) {
    await render(<template><DarkmodeSelect /></template>);
    const theme = this.owner.lookup('service:theme');
    const colors: string[] = [];

    for (const preference of ['light', 'dark', 'system']) {
      await click('[data-test-theme-trigger]');
      assert.dom('[aria-label="Theme options"]').isVisible();
      await click(`[data-test-theme-option="${preference}"]`);

      assert.strictEqual(theme.preference, preference);
      assert.strictEqual(localStorage.getItem(THEME_STORAGE_KEY), preference);
      assert
        .dom(`[data-test-theme-option="${preference}"]`)
        .hasAttribute('aria-pressed', 'true');
      assert.dom('[data-test-dropdown-menu-content]').isNotVisible();
      colors.push(getComputedStyle(document.body).backgroundColor);
    }

    assert.notStrictEqual(
      colors[0],
      colors[1],
      'light and dark have different page backgrounds',
    );
    assert.strictEqual(
      getComputedStyle(document.documentElement).colorScheme,
      'light dark',
    );
    assert
      .dom('[data-test-theme-trigger]')
      .hasAttribute('aria-label', 'Change theme (System default)');
    const selected = getRootElement().querySelectorAll('[aria-pressed="true"]');
    assert.strictEqual(selected.length, 1);
  });
});
