import pageTitle from 'ember-page-title/helpers/page-title';
import type { TOC } from '@ember/component/template-only';
import TextEditor from 'ember-ui/components/text-editor';
import type AuthBlogPostsNewController from '../../../controllers/auth/blog-posts/new';
import { Input } from '@ember/component';
import { on } from '@ember/modifier';
import confirmUnsavedChanges from '../../../modifiers/confirm-unsaved-changes';

const NewBlogPost: TOC<{ Args: { controller: AuthBlogPostsNewController } }> =
  <template>
    {{pageTitle "Create post"}}
    <main class="container">
      <h1>Create post</h1>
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
            <Input
              class="input"
              @type="text"
              @value={{@controller.model.title}}
            />
          </label>
          <label>
            Description
            <Input
              class="input"
              @type="text"
              @value={{@controller.model.description}}
            />
          </label>
        </fieldset>
        <TextEditor
          @content={{@controller.model.body}}
          @onChange={{@controller.updateBody}}
        />
        <div class="editor-save">
          <button
            type="submit"
            class="button is-primary
              {{if @controller.model.isSaving 'is-loading'}}"
            disabled={{@controller.model.isSaving}}
            data-test-blog-post-save
          >
            {{if @controller.model.isSaving "Saving..." "Save post"}}
          </button>
          {{#if @controller.saveFailed}}
            <span role="alert">Could not save the post. Try again.</span>
          {{/if}}
        </div>
      </form>
    </main>
  </template>;

export default NewBlogPost;
