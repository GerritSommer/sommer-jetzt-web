import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../services/store';
import type UserModel from '../../models/user';
// eslint-disable-next-line ember/use-ember-data-rfc-395-imports
import type DS from 'ember-data';
import type {
  CollectionQueryParams,
  DataArrayMeta,
} from '../../../types/global';
import type { ModelFrom } from '../../helpers/types/model-from';
import type { UserRole } from '../../models/user';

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

  async model(params: AuthUsersQueryParams) {
    const { number, size, sortDirection, sortProperty, search, role } = params;
    const query: CollectionQueryParams = {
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
        roleEq: role,
      };
    }

    return (await this.store.query(
      'user',
      query,
    )) as DS.AdapterPopulatedRecordArray<UserModel> & { meta: DataArrayMeta };
  }
}

export type AuthUsersRouteModel = ModelFrom<AuthUsersRoute>;
