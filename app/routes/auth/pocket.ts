import type Controller from '@ember/controller';
import { action } from '@ember/object';
import Route from '@ember/routing/route';
import type Transition from '@ember/routing/transition';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';

export interface AuthPocketParams {
  // state: 'unread' | 'archive' | 'all';
  // favorite?: boolean;
  // tag?: string | '_untagged_';
  // contentType?: 'article' | 'videos' | 'image';
  sort: 'newest' | 'oldest' | 'title' | 'site';
  // detailType?: 'simple' | 'complete';
  search?: string;
  number: number;
  size: number;
  // domain?: string;
  // since?: number;
  // count: number;
  // offset: number;
}

export default class AuthPocketRoute extends Route {
  @service declare store: StoreService;

  queryParams = {
    // state: {
    //   refreshModel: true,
    // },
    // favorite: {
    //   refreshModel: true,
    // },
    // tag: {
    //   refreshModel: true,
    // },
    // contentType: {
    //   refreshModel: true,
    // },
    // sort: {
    //   refreshModel: true,
    // },
    // detailType: {
    //   refreshModel: true,
    // },
    search: {
      refreshModel: true,
    },
    number: {
      refreshModel: true,
    },
    size: {
      refreshModel: true,
    },
    sort: {
      refreshModel: true,
    },
    // domain: {
    //   refreshModel: true,
    // },
    // since: {
    //   refreshModel: true,
    // },
    // count: {
    //   refreshModel: true,
    // },
    // offset: {
    //   refreshModel: true,
    // },
  };

  async model(params: AuthPocketParams) {
    const { number, size, search, sort } = params;
    const query: QueryParams = {
      page: { number, size },
      search,
      sort,
    };

    return this.store.query('pocket', query);
  }

  @action
  loading(transition: Transition) {
    const controller = this.controllerFor('auth.pocket.index');
    controller.isLoading = true;

    transition.promise?.finally(function () {
      controller.isLoading = false;
    });
  }
}

export type AuthPocketRouteModel = ModelFrom<AuthPocketRoute>;
