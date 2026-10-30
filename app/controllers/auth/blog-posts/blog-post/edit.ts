import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type { UploadFile } from 'ember-file-upload';
import type { AuthBlogPostsBlogPostEditRouteModel } from 'ember-ui/routes/auth/blog-posts/blog-post/edit';
import type StoreService from '@ember-data/store';
import type SessionService from '../../../../services/session';
import { saveRecord } from '@ember-data/legacy-compat/builders';
import { API_BASE_URL } from '../../../../utils/api';
import { csrfHeaders } from '../../../../utils/csrf';
import type BlogPostModel from '../../../../models/blog-post';

interface BlogPostUploadPayload {
  data: {
    id: string;
  };
}

export default class AuthBlogPostsBlogPostEditController extends Controller {
  @service declare store: StoreService;
  @service declare session: SessionService;

  declare model: AuthBlogPostsBlogPostEditRouteModel;

  @action
  async onSave(content: string) {
    this.model.body = content;
    await this.store.request(saveRecord(this.model));
  }

  @action
  async uploadImage(file: UploadFile) {
    try {
      const response = await file.upload(
        `${API_BASE_URL}/blog_posts/${this.model.id}/upload_images`,
        {
          fileKey: 'blog_post[images]',
          withCredentials: true,
          headers: csrfHeaders(),
        },
      );
      if (response.status === 401) this.session.notifySessionExpired();
      const data: unknown = await response.json();
      if (response.ok) {
        assertBlogPostUploadPayload(data);
        this.store.peekRecord<BlogPostModel>('blog-post', data.data.id);
      } else {
        console.log(data);
      }
    } catch (response) {
      if (
        response &&
        typeof response === 'object' &&
        'status' in response &&
        response.status === 401
      ) {
        this.session.notifySessionExpired();
      }
      console.error('File upload failed', response);
    }
  }
}

function assertBlogPostUploadPayload(
  payload: unknown,
): asserts payload is BlogPostUploadPayload {
  if (
    typeof payload !== 'object' ||
    payload === null ||
    !('data' in payload) ||
    typeof payload.data !== 'object' ||
    payload.data === null ||
    !('id' in payload.data) ||
    typeof payload.data.id !== 'string'
  ) {
    throw new Error('Invalid blog post upload payload');
  }
}
