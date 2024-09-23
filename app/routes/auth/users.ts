import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type StoreService from '../../services/store';
import type UserModel from '../../models/user';
// eslint-disable-next-line ember/use-ember-data-rfc-395-imports
import type DS from 'ember-data';
import type { DataArrayMeta } from '../../../types/global';
import type { ModelFrom } from '../../helpers/types/model-from';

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
    role: {
      refreshModel: true,
    },
  };

  async model(params: {
    number: number;
    size: number;
    sortDirection: string;
    sortProperty: string;
    role: string;
  }) {
    const {
      number,
      size,
      role,
      sortDirection: direction,
      sortProperty: property,
    } = params;

    return (await this.store.query('user', {
      page: { number, size },
      sort: { direction, property },
      role,
    })) as DS.AdapterPopulatedRecordArray<UserModel> & { meta: DataArrayMeta };
  }
}

export type AuthUsersRouteModel = ModelFrom<AuthUsersRoute>;
