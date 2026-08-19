import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import type AuthBlogPostsBlogPostEditController from '../../../../controllers/auth/blog-posts/blog-post/edit';
import type { AuthBlogPostsBlogPostEditRouteModel } from '../../../../routes/auth/blog-posts/blog-post/edit';
import Main from '../../../../components/layout/main';
import H2 from '../../../../components/typography/h2';
import Editor from '../../../../components/editor';

interface AuthBlogPostsBlogPostEditTemplateSignature {
  Args: {
    controller: AuthBlogPostsBlogPostEditController;
    model: AuthBlogPostsBlogPostEditRouteModel;
  };
}

const AuthBlogPostsBlogPostEditTemplate: TOC<AuthBlogPostsBlogPostEditTemplateSignature> =
  <template>
    {{pageTitle "Edit"}}
    <Main class="flex-1">
      <H2>
        {{@model.title}}
      </H2>
      {{! <div class="ml-auto">
        <Link @type="button" @variant="primary" @route="auth.blog-posts.new">
          Create post
        </Link>
      </div> }}
      <Editor
        @onSave={{@controller.onSave}}
        @content={{@model.body}}
        @onAddImage={{@controller.uploadImage}}
        @images={{@model.images}}
      />
    </Main>
  </template>;

export default AuthBlogPostsBlogPostEditTemplate;
