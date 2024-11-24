import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from 'ember-ui/services/store';

interface AuthPocketParams {
  state: 'unread' | 'archive' | 'all';
  favorite?: boolean;
  tag?: string | '_untagged_';
  contentType?: 'article' | 'videos' | 'image';
  sort: 'newest' | 'oldest' | 'title' | 'site';
  detailType?: 'simple' | 'complete';
  search?: string;
  domain?: string;
  since?: number;
  count: number;
  offset: number;
}

export default class AuthPocketRoute extends Route {
  @service declare store: StoreService;

  queryParams = {
    state: {
      refreshModel: true,
    },
    favorite: {
      refreshModel: true,
    },
    tag: {
      refreshModel: true,
    },
    contentType: {
      refreshModel: true,
    },
    sort: {
      refreshModel: true,
    },
    detailType: {
      refreshModel: true,
    },
    search: {
      refreshModel: true,
    },
    domain: {
      refreshModel: true,
    },
    since: {
      refreshModel: true,
    },
    count: {
      refreshModel: true,
    },
    offset: {
      refreshModel: true,
    },
  };

  async model(params: AuthPocketParams) {
    return this.store.query('pocket', params);
  }
}

export type AuthPocketRouteModel = ModelFrom<AuthPocketRoute>;
