import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import { Input } from '@ember/component';
import { on } from '@ember/modifier';
import confirmUnsavedChanges from '../../../../modifiers/confirm-unsaved-changes';
import type AuthBlogPostsBlogPostEditController from '../../../../controllers/auth/blog-posts/blog-post/edit';
import type { AuthBlogPostsBlogPostEditRouteModel } from '../../../../routes/auth/blog-posts/blog-post/edit';
import TextEditor from '../../../../components/text-editor';

interface AuthBlogPostsBlogPostEditTemplateSignature {
  Args: {
    controller: AuthBlogPostsBlogPostEditController;
    model: AuthBlogPostsBlogPostEditRouteModel;
  };
}

const AuthBlogPostsBlogPostEditTemplate: TOC<AuthBlogPostsBlogPostEditTemplateSignature> =
  <template>
    {{pageTitle "Edit post"}}
    <main>
      <h1>Edit post</h1>

      <form
        {{on "submit" @controller.saveBlogPost}}
        {{confirmUnsavedChanges
          @controller.router
          @controller.hasUnsavedChanges
        }}
      >
        <fieldset class="container">
          <label>
            Title
            <Input class="input" @type="text" @value={{@model.title}} />
          </label>
          <label>
            Description
            <Input class="input" @type="text" @value={{@model.description}} />
          </label>
        </fieldset>

        <div class="container">
          <TextEditor
            @onChange={{@controller.updateBody}}
            @content={{@model.body}}
          />
        </div>
        <div class="editor-save">
          <button
            type="submit"
            class="button is-primary {{if @model.isSaving 'is-loading'}}"
            disabled={{@model.isSaving}}
            data-test-blog-post-save
          >
            {{if @model.isSaving "Saving..." "Save post"}}
          </button>
          {{#if @controller.saveFailed}}
            <span role="alert">Could not save the post. Try again.</span>
          {{/if}}
        </div>
      </form>
    </main>
  </template>;

export default AuthBlogPostsBlogPostEditTemplate;
