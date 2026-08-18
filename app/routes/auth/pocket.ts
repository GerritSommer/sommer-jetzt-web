import type Controller from '@ember/controller';
import { action } from '@ember/object';
import Route from '@ember/routing/route';
import type Transition from '@ember/routing/transition';
import { service } from '@ember/service';
import type { ModelFrom } from 'ember-ui/helpers/types/model-from';
import type StoreService from '@ember-data/store';
import type AuthPocketIndexController from '../../controllers/auth/pocket/index';
import type PocketModel from '../../models/pocket';
import type { QueryParams } from 'global';
import { numberParam, stringParam } from '../../utils/route-params';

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

  async model(params: Record<string, unknown>) {
    const number = numberParam(params, 'number', 1);
    const size = numberParam(params, 'size', 30);
    const search = stringParam(params, 'search');
    const sort = pocketSortParam(params);
    const query: QueryParams = {
      page: { number, size },
      search,
      sort,
    };

    return this.store.query<PocketModel>('pocket', query);
  }

  @action
  loading(transition: Transition) {
    const controller = this.controllerFor('auth.pocket.index');
    assertAuthPocketIndexController(controller);

    controller.isLoading = true;

    transition.promise?.finally(function () {
      controller.isLoading = false;
    });
  }
}

export type AuthPocketRouteModel = ModelFrom<AuthPocketRoute>;

function assertAuthPocketIndexController(
  controller: Controller,
): asserts controller is AuthPocketIndexController {
  if (!('isLoading' in controller)) {
    throw new Error('Expected auth.pocket.index controller');
  }
}

function pocketSortParam(
  params: Record<string, unknown>,
): AuthPocketParams['sort'] {
  const sort = params['sort'];

  if (
    sort === 'newest' ||
    sort === 'oldest' ||
    sort === 'title' ||
    sort === 'site'
  ) {
    return sort;
  }

  return 'newest';
}
