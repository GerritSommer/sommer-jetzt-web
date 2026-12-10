import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Component from '@glimmer/component';
import StarterKit from '@tiptap/starter-kit';
import { useEditor } from 'ember-tiptap';
import Menu from 'ember-ui/components/text-editor/menu';

class MenuFixture extends Component {
  editor = useEditor(this, { extensions: [StarterKit] });

  <template><Menu @editor={{this.editor}} /></template>
}

module('Integration | Component | text-editor/menu', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(<template><MenuFixture /></template>);

    assert
      .dom('[data-test-editor-tool="Bold"]')
      .hasAttribute('aria-pressed', 'false');
    assert.dom('[data-test-editor-tool="Undo"]').isDisabled();
    assert.dom('[data-test-editor-tool="Redo"]').isDisabled();
  });
});
