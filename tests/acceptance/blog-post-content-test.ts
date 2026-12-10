import {
  click,
  currentURL,
  fillIn,
  visit,
  waitUntil,
} from '@ember/test-helpers';
import { authenticateSession } from 'ember-simple-auth/test-support';
import { setupApplicationTest } from 'ember-ui/tests/helpers';
import { module, test } from 'qunit';

module('Acceptance | blog post content', function (hooks) {
  setupApplicationTest(hooks);

  test('leaving asks about unsaved edits and saving returns to the post without a prompt', async function (assert) {
    const originalFetch = globalThis.fetch;
    const originalConfirm = window.confirm.bind(window);
    let finishFirstSave: ((response: Response) => void) | undefined;
    let saveAttempts = 0;
    const post = {
      type: 'blog-post',
      id: '1',
      attributes: {
        title: 'Original title',
        body: '<p>Original body</p>',
        'body-html': '<p>Original body</p>',
      },
    };
    globalThis.fetch = (input, init) => {
      const { pathname } = new URL(
        input instanceof Request ? input.url : String(input),
      );
      if (!/\/blog-posts(?:\/1)?$/.test(pathname))
        return originalFetch(input, init);

      const method = input instanceof Request ? input.method : init?.method;
      if (method === 'PATCH' && ++saveAttempts === 1) {
        return new Promise<Response>((resolve) => {
          finishFirstSave = resolve;
        });
      }
      const saved = {
        ...post,
        attributes: {
          ...post.attributes,
          body: '<h2>Original body</h2><p></p>',
          'body-html': '<h2>Original body</h2><p></p>',
        },
      };
      return Promise.resolve(
        new Response(
          JSON.stringify({
            data:
              method === 'PATCH'
                ? saved
                : pathname.endsWith('/1')
                  ? post
                  : [post],
          }),
          { headers: { 'Content-Type': 'application/vnd.api+json' } },
        ),
      );
    };
    let discard = false;
    window.confirm = (message) => {
      assert.step(message ?? '');
      return discard;
    };

    try {
      await authenticateSession({});
      await visit('/private/blog/1/edit');
      const title = 'main input';
      const link = 'nav a[href="/private/blog"]';
      await fillIn(title, 'Draft title');

      const unload = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(unload);
      assert.true(unload.defaultPrevented);

      await click(link);
      assert.strictEqual(currentURL(), '/private/blog/1/edit');
      assert.dom(title).hasValue('Draft title');

      discard = true;
      await click(link);
      assert.strictEqual(currentURL(), '/private/blog');
      assert.dom('a[href="/private/blog/1"] h3').hasText('Original title');

      const afterLeaving = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(afterLeaving);
      assert.false(afterLeaving.defaultPrevented);

      await visit('/private/blog/1/edit');
      await click('[data-test-editor-tool="Heading 2"]');
      const bodyUnload = new Event('beforeunload', { cancelable: true });
      window.dispatchEvent(bodyUnload);
      assert.true(bodyUnload.defaultPrevented);

      const save = '[data-test-blog-post-save]';
      const saving = click(save);
      try {
        await waitUntil(() => finishFirstSave !== undefined);
        assert.dom(save).isDisabled();
        assert.dom(save).hasText('Saving...');
      } finally {
        finishFirstSave?.(
          new Response('{"errors":[{"status":"422"}]}', {
            status: 422,
            headers: { 'Content-Type': 'application/vnd.api+json' },
          }),
        );
        await saving;
      }
      assert
        .dom('form [role="alert"]')
        .hasText('Could not save the post. Try again.');
      assert.dom(save).isNotDisabled();

      await click(save);
      assert.strictEqual(currentURL(), '/private/blog/1');
      assert.dom('[data-test-blog-post-body] h2').hasText('Original body');

      assert.verifySteps([
        'Discard unsaved changes to this post?',
        'Discard unsaved changes to this post?',
      ]);
    } finally {
      globalThis.fetch = originalFetch;
      window.confirm = originalConfirm;
    }
  });

  test('the detail page renders only the server-sanitized body', async function (assert) {
    const originalFetch = globalThis.fetch;
    const post = {
      type: 'blog-post',
      id: '1',
      attributes: {
        title: 'Example post',
        description: 'An example',
        body: '<p>Raw editor content</p>',
      },
    };

    globalThis.fetch = (input, init) => {
      const url = new URL(input instanceof Request ? input.url : String(input));
      const headers = { 'Content-Type': 'application/vnd.api+json' };
      if (url.pathname.endsWith('/blog-posts/1')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              data: {
                ...post,
                attributes: {
                  ...post.attributes,
                  'body-html':
                    '<p><strong>Published HTML</strong></p>' +
                    '<pre><code class="language-javascript">const value = "&lt;b&gt;";</code></pre>' +
                    '<pre><code>const count = 42;</code></pre>',
                },
              },
            }),
            { headers },
          ),
        );
      }
      if (url.pathname.endsWith('/blog-posts')) {
        return Promise.resolve(
          new Response(JSON.stringify({ data: [post] }), { headers }),
        );
      }
      return originalFetch(input, init);
    };

    try {
      await authenticateSession({});
      await visit('/private/blog');
      await click('a[href="/private/blog/1"]');

      assert.dom('[data-test-blog-post] h1').hasText('Example post');
      assert
        .dom('[data-test-blog-post] a[href="/private/blog/1/edit"]')
        .hasText('Edit post');
      assert.dom('[data-test-blog-post-body] strong').hasText('Published HTML');
      const body = '[data-test-blog-post-body]';
      assert.dom(body).doesNotIncludeText('Raw editor content');
      assert.dom(`${body} .language-javascript .hljs-keyword`).hasText('const');
      assert.dom(`${body} .language-javascript .hljs-string`).hasText('"<b>"');
      assert.dom(`${body} pre b`).doesNotExist();
      assert.dom(`${body} pre code:not([class]) span`).exists();
    } finally {
      globalThis.fetch = originalFetch;
    }
  });
});
