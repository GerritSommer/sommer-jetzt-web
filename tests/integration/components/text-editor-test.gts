import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { click, find, render, triggerEvent } from '@ember/test-helpers';
import TextEditor from 'ember-ui/components/text-editor';

module('Integration | Component | text-editor', function (hooks) {
  setupRenderingTest(hooks);

  test('toolbar shortcuts run in the editor and appear in tooltips', async function (assert) {
    await render(
      <template>
        <TextEditor @content="<p>Example</p>" />
      </template>,
    );

    const usesCommand = /Mac|iP(hone|[oa]d)/.test(navigator.platform);
    const modifier = { metaKey: usesCommand, ctrlKey: !usesCommand };
    const bold = '[data-test-editor-tool="Bold"]';
    const heading = '[data-test-editor-tool="Heading 2"]';

    assert.dom('.tiptap').hasAttribute('role', 'textbox');
    assert.dom('.tiptap').hasAttribute('aria-label', 'Post body');

    assert
      .dom(bold)
      .hasAttribute('title', `Bold (${usesCommand ? 'Cmd' : 'Ctrl'}+B)`);
    assert
      .dom(bold)
      .hasAttribute(
        'aria-keyshortcuts',
        `${usesCommand ? 'Meta' : 'Control'}+B`,
      );

    await triggerEvent('.tiptap', 'keydown', { ...modifier, key: 'b' });
    assert.dom(bold).hasAttribute('aria-pressed', 'true');

    await triggerEvent('.tiptap', 'keydown', {
      ...modifier,
      altKey: true,
      key: '2',
    });
    assert.dom(heading).hasAttribute('aria-pressed', 'true');

    await triggerEvent('.tiptap', 'keydown', { ...modifier, key: 'z' });
    assert.dom('.tiptap p').hasText('Example');

    await triggerEvent('.tiptap', 'keydown', {
      ...modifier,
      shiftKey: true,
      key: 'Z',
      keyCode: 90,
    });
    assert.dom('.tiptap h2').hasText('Example');
  });

  test('the toolbar stays at the top of the editor scroll area', async function (assert) {
    const content = '<p>Long post</p>'.repeat(60);

    await render(
      <template>
        <main data-test-editor-scroll>
          <TextEditor @content={{content}} />
        </main>
      </template>,
    );

    const scroller = find('[data-test-editor-scroll]');
    const menu = find('[data-test-editor-menu]');
    if (!(scroller instanceof HTMLElement) || !menu) {
      throw new Error('Expected editor and scroll container');
    }

    scroller.style.height = '20rem';
    scroller.scrollTop = 500;

    assert.true(scroller.scrollTop > 0, 'the document scrolled');
    assert.true(
      Math.abs(
        menu.getBoundingClientRect().top - scroller.getBoundingClientRect().top,
      ) < 1,
      'the toolbar remains pinned to the top of the scroll area',
    );
    assert.dom('[data-test-editor-tool="Bold"]').isNotDisabled();
  });

  test('it reports the updated HTML to its caller', async function (assert) {
    const update = (html: string) => assert.step(html);

    await render(
      <template>
        <TextEditor @content="<p>Existing post</p>" @onChange={{update}} />
      </template>,
    );

    await click('[data-test-editor-tool="Heading 2"]');
    assert.verifySteps(['<h2>Existing post</h2><p></p>']);
  });

  test('it highlights code blocks and keeps the toolbar toggle available', async function (assert) {
    const content =
      '<pre><code class="language-javascript">const count = 42;</code></pre>';
    await render(<template><TextEditor @content={{content}} /></template>);

    const toggle = '[data-test-editor-tool="Code block"]';

    assert
      .dom('.tiptap pre code.language-javascript .hljs-keyword')
      .hasText('const');
    assert.dom('.tiptap pre code .hljs-number').hasText('42');
    assert.dom(toggle).hasAttribute('aria-pressed', 'true');

    await click(toggle);
    assert.dom('.tiptap pre').doesNotExist();

    await click(toggle);
    assert.dom('.tiptap pre code').hasText('const count = 42;');
    assert.dom('.tiptap pre code [class^="hljs-"]').exists();
  });

  test('it applies a heading and updates undo and redo', async function (assert) {
    await render(
      <template>
        <TextEditor @content="<p>Existing post</p>" />
      </template>,
    );

    const heading = '[data-test-editor-tool="Heading 2"]';
    const undo = '[data-test-editor-tool="Undo"]';
    const redo = '[data-test-editor-tool="Redo"]';

    assert.dom(undo).isDisabled();
    await click(heading);
    assert.dom('.tiptap h2').hasText('Existing post');
    assert.dom(heading).hasAttribute('aria-pressed', 'true');

    await click(undo);
    assert.dom('.tiptap p').hasText('Existing post');
    assert.dom(heading).hasAttribute('aria-pressed', 'false');

    await click(redo);
    assert.dom('.tiptap h2').hasText('Existing post');
  });
});
