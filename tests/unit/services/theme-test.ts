import { module, test } from 'qunit';
import { setupTest } from 'ember-ui/tests/helpers';

const STORAGE_KEY = 'sommer-jetzt.theme-preference';

module('Unit | Service | theme', function (hooks) {
  setupTest(hooks);
  let originalMatchMedia: PropertyDescriptor | undefined;
  let originalStorage: PropertyDescriptorMap;

  hooks.beforeEach(function () {
    originalMatchMedia = Object.getOwnPropertyDescriptor(window, 'matchMedia');
    originalStorage = Object.getOwnPropertyDescriptors(Storage.prototype);
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-theme-preference');
    window.localStorage.removeItem(STORAGE_KEY);
  });

  hooks.afterEach(function () {
    if (originalMatchMedia) {
      Object.defineProperty(window, 'matchMedia', originalMatchMedia);
    }
    Object.defineProperties(Storage.prototype, originalStorage);
    window.localStorage.removeItem(STORAGE_KEY);
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.removeAttribute('data-theme-preference');
  });

  test('system follows OS changes while an explicit preference stays fixed', function (assert) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    Object.defineProperty(mediaQuery, 'matches', {
      value: false,
      writable: true,
      configurable: true,
    });
    window.matchMedia = () => mediaQuery;
    const service = this.owner.lookup('service:theme');

    assert.strictEqual(service.preference, 'system');
    assert.strictEqual(service.appliedTheme, 'light');

    Object.defineProperty(mediaQuery, 'matches', { value: true });
    mediaQuery.dispatchEvent(
      new MediaQueryListEvent('change', { matches: true }),
    );
    assert.strictEqual(service.appliedTheme, 'dark');

    service.setPreference('light');
    mediaQuery.dispatchEvent(
      new MediaQueryListEvent('change', { matches: true }),
    );
    assert.strictEqual(service.appliedTheme, 'light');

    service.setPreference('system');
    assert.strictEqual(service.appliedTheme, 'dark');
  });

  test('unavailable storage does not prevent selecting a theme', function (assert) {
    Storage.prototype.getItem = () => {
      throw new DOMException('Storage blocked', 'SecurityError');
    };
    Storage.prototype.setItem = () => {
      throw new DOMException('Storage blocked', 'SecurityError');
    };
    const service = this.owner.lookup('service:theme');
    assert.strictEqual(service.preference, 'system');

    service.setPreference('dark');
    assert.strictEqual(service.preference, 'dark');
    assert.strictEqual(
      document.documentElement.dataset.themePreference,
      'dark',
    );
  });

  test('invalid saved preferences fall back to system', function (assert) {
    window.localStorage.setItem(STORAGE_KEY, 'unknown');
    assert.strictEqual(this.owner.lookup('service:theme').preference, 'system');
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
