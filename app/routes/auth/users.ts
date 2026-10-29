import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '@ember-data/store';
import { query as queryRequest } from '@ember-data/legacy-compat/builders';
import type UserModel from '../../models/user';
import type { QueryParams } from '../../../types/global';
import type { ModelFrom } from '../../helpers/types/model-from';
import type { UserRole } from '../../models/user';
import { numberParam, stringParam } from '../../utils/route-params';

export interface AuthUsersQueryParams {
  number: number;
  size: number;
  sortDirection: string;
  sortProperty: string;
  search: string;
  role: UserRole | '';
}

export default class AuthUsersRoute extends Route {
  @service declare store: StoreService;

  queryParams = {
    number: {
      refreshModel: true,
    },
    size: {
      refreshModel: true,
    },
    sortProperty: {
      refreshModel: true,
    },
    sortDirection: {
      refreshModel: true,
    },
    search: {
      refreshModel: true,
    },
    role: {
      refreshModel: true,
    },
  };

  async model(parameters: Record<string, unknown>) {
    const number = numberParam(parameters, 'number', 1);
    const size = numberParam(parameters, 'size', 10);
    const sortDirection = sortDirectionParam(parameters);
    const sortProperty = stringParam(parameters, 'sortProperty', 'name');
    const search = stringParam(parameters, 'search');
    const role = roleParam(parameters);
    const query: QueryParams = {
      page: { number, size },
      sort: { sortDirection, sortProperty },
    };

    if (search) {
      query['filter'] = {
        name_i_Cont: search,
      };
    }

    if (role) {
      query['filter'] = {
        ...query['filter'],
        roleEq: role,
      };
    }

    const { content } = await this.store.request(
      queryRequest<UserModel>('user', query),
    );
    return content;
  }
}

export type AuthUsersRouteModel = ModelFrom<AuthUsersRoute>;

function sortDirectionParam(params: Record<string, unknown>): 'asc' | 'desc' {
  return params['sortDirection'] === 'asc' ? 'asc' : 'desc';
}

function roleParam(params: Record<string, unknown>): UserRole | '' {
  const role = params['role'];

  return role === 'admin' || role === 'guest' || role === 'owner' ? role : '';
}
