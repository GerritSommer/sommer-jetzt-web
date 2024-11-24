import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type { UploadFile } from 'ember-file-upload/upload-file';
import type { AuthBlogPostsBlogPostRouteModel } from 'ember-ui/routes/auth/blog-posts/blog-post';
import type StoreService from 'ember-ui/services/store';

export default class AuthBlogPostsBlogPostEditController extends Controller {
  @service declare store: StoreService;

  declare model: AuthBlogPostsBlogPostRouteModel;

  @action
  onSave(content: string) {
    this.model.body = content;
    this.model.save();
  }

  @action
  async uploadImage(file: UploadFile) {
    const applicationAdapter = this.store.adapterFor('application');
    const { namespace, host } = applicationAdapter;
    try {
      const response = await file.upload(
        `${host}/${namespace}/blog_posts/${this.model.id}/upload_images`,
        {
          fileKey: 'blog_post[images]',
          withCredentials: true,
        },
      );
      const data = await response.json();
      if (response.ok) {
        const post = this.store.peekRecord('blog-post', data.data.id);
      } else {
        console.log(data);
      }
    } catch (response) {
      console.error(`File upload failed: ${response}`);
    }
  }
}
