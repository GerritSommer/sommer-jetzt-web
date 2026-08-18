import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';
import type ThemeService from 'ember-ui/services/theme';

const STORAGE_KEY = 'sommer-jetzt.theme-preference';

module('Unit | Service | theme', function (hooks) {
  setupTest(hooks);

  hooks.beforeEach(function () {
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-theme-preference');
    window.localStorage.removeItem(STORAGE_KEY);
  });

  test('setPreference toggles the dataset attribute', function (assert) {
    const service = this.owner.lookup('service:theme');

    service.setPreference('dark');

    assert.strictEqual(service.preference, 'dark', 'preference tracks value');
    assert.strictEqual(
      service.appliedTheme,
      'dark',
      'applied theme mirrors selection',
    );
    assert.strictEqual(
      document.documentElement.dataset.theme,
      'dark',
      'html element reflects user choice',
    );
    assert.strictEqual(
      document.documentElement.dataset.themePreference,
      'dark',
      'preference attribute tracks user choice',
    );
  });

  test('system preference tracks applied scheme', function (assert) {
    const service = this.owner.lookup('service:theme');

    service.setPreference('system');

    assert.strictEqual(
      service.preference,
      'system',
      'preference set to system',
    );
    assert.ok(
      ['light', 'dark'].includes(service.appliedTheme),
      'applied theme is normalized',
    );
    assert.strictEqual(
      document.documentElement.dataset.themePreference,
      'system',
      'data attribute stores that system is selected',
    );
  });

  test('stored preference is restored', function (assert) {
    window.localStorage.setItem(STORAGE_KEY, 'light');

    const service = this.owner.lookup('service:theme');

    assert.strictEqual(
      service.preference,
      'light',
      'preference is read from storage',
    );

    service.setPreference('dark');

    assert.strictEqual(
      window.localStorage.getItem(STORAGE_KEY),
      'dark',
      'preference updates in storage',
    );
  });
});
