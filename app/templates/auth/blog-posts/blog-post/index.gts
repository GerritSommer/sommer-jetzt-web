import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import { htmlSafe } from '@ember/template';
import { LinkTo } from '@ember/routing';
import type BlogPostModel from '../../../../models/blog-post';
import highlightCode from '../../../../modifiers/highlight-code';

function renderPostBody(body: BlogPostModel['bodyHtml']) {
  return htmlSafe(body ?? '');
}

const BlogPostIndex: TOC<{ Args: { model: BlogPostModel } }> = <template>
  {{pageTitle @model.title}}
  <main class="main-content">
    <article class="blog-post" data-test-blog-post>
      <h1>{{@model.title}}</h1>
      <p class="description">{{@model.description}}</p>
      <div
        class="blog-post-body"
        data-test-blog-post-body
        {{highlightCode @model.bodyHtml}}
      >
        {{renderPostBody @model.bodyHtml}}
      </div>
      <LinkTo @route="auth.blog-posts.blog-post.edit" @model={{@model}}>
        Edit post
      </LinkTo>
    </article>
  </main>
</template>;

export default BlogPostIndex;
