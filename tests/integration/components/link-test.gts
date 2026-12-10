import type ApplicationInstance from '@ember/application/instance';
import { module, test } from 'qunit';
import { setupRenderingTest } from 'ember-ui/tests/helpers';
import { render } from '@ember/test-helpers';
import Link from '../../../app/components/link';

module('Integration | Component | link', function (hooks) {
  setupRenderingTest(hooks);

  test('it renders', async function (assert) {
    await render(
      <template>
        <Link @route="index">
          template block text
        </Link>
      </template>,
    );

    assert.dom().hasText('template block text');
  });

  test('it generates the create-post URL without a model', async function (assert) {
    (this.owner as ApplicationInstance).setupRouter();

    await render(
      <template>
        <Link @route="auth.blog-posts.new" data-test-link>Create post</Link>
      </template>,
    );

    assert.dom('[data-test-link]').hasAttribute('href', '/private/blog/new');
  });

  test('it waits for an explicitly supplied model', async function (assert) {
    await render(
      <template>
        <Link
          @route="auth.blog-posts.blog-post.edit"
          @model={{undefined}}
          data-test-link
        >Edit post</Link>
      </template>,
    );

    assert.dom('[data-test-link]').hasClass('loading');
  });
});
