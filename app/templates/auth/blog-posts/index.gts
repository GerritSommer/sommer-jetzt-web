import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import type { AuthBlogPostsIndexRouteModel } from '../../../routes/auth/blog-posts/index';
import Main from '../../../components/layout/main';
import H2 from '../../../components/typography/h2';
import Link from '../../../components/link';
import { LinkTo } from '@ember/routing';

interface AuthBlogPostsIndexTemplateSignature {
  Args: {
    model: AuthBlogPostsIndexRouteModel;
  };
}

const AuthBlogPostsIndexTemplate: TOC<AuthBlogPostsIndexTemplateSignature> =
  <template>
    {{pageTitle "Blog"}}
    <div class="flex items-stretch flex-1">
      <Main class="flex-1">
        <div class="flex">
          <H2>
            Blog
          </H2>
          <div class="ml-auto">
            <Link
              @type="button"
              @variant="primary"
              @route="auth.blog-posts.new"
            >
              Create post
            </Link>
          </div>
        </div>
        <ul class="mt-8">
          {{#each @model as |post|}}
            <li class="mb-10">
              <article class="flex">
                <LinkTo
                  @route="auth.blog-posts.blog-post"
                  @model={{post}}
                  class="flex-1 px-4 py-2 rounded hover:bg-gray-100"
                >
                  <h3 class="text-xl">
                    {{post.title}}
                  </h3>
                  <p class="mt-1 text-gray-600">
                    {{post.description}}
                  </p>
                </LinkTo>
                <div class="flex items-center ml-4">
                  <Link
                    @type="button"
                    @route="auth.blog-posts.blog-post.edit"
                    @model={{post}}
                  >
                    <span class="sr-only">
                      Edit
                    </span>
                  </Link>
                </div>
              </article>
            </li>
          {{/each}}
        </ul>
      </Main>
    </div>
  </template>;

export default AuthBlogPostsIndexTemplate;
