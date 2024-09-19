import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';

import type { TestContext } from '@ember/test-helpers';
import { click } from '@ember/test-helpers';

interface Context extends TestContext {
  state: State;
}

class State {
  @tracked showModal = false;

  @action
  toggleModal() {
    this.showModal = !this.showModal;
  }
}

module('Integration | Component | modal', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (this: Context, assert) {
    this.state = new State();

    await render<Context>(hbs`
      <button type="button" {{on "click" this.state.toggleModal}}></button>
      <Modal @isModalOpen={{this.state.showModal}} @closeModal={{this.state.toggleModal}}>
        modal content
      </Modal>
    `);
    assert.dom('dialog').exists();
    assert.dom('dialog').doesNotHaveAttribute('open');

    await click('button');

    assert.dom('dialog').hasAttribute('open');
    assert.dom('dialog').hasText('modal content');
  });
});
