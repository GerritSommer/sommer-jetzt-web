import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import { saveRecord } from '@ember-data/legacy-compat/builders';
import { tracked } from '@glimmer/tracking';
import type BlogPostModel from '../models/blog-post';
import type StoreService from '../services/store';

export default class BlogPostFormController extends Controller {
  @service declare router: RouterService;
  @service declare store: StoreService;
  declare model: BlogPostModel;
  @tracked saveFailed = false;

  updateBody = (content: string) => {
    this.model.body = content;
  };

  hasUnsavedChanges = () =>
    this.model.isSaving ||
    Object.keys(this.model.changedAttributes()).length > 0;

  @action
  async saveBlogPost(event: SubmitEvent) {
    event.preventDefault();
    const model = this.model;
    if (model.isSaving) return;

    const route = this.router.currentRoute;
    this.saveFailed = false;
    try {
      await this.store.request(saveRecord(model));
    } catch {
      if (this.router.currentRoute === route) this.saveFailed = true;
      return;
    }

    if (
      this.router.currentRoute === route &&
      model.id &&
      !this.hasUnsavedChanges()
    ) {
      this.router.transitionTo('auth.blog-posts.blog-post', model.id);
    }
  }
}
