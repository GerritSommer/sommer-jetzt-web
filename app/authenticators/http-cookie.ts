import Base from 'ember-simple-auth/authenticators/base';
import ApplicationAdapter from '../adapters/application';
import { service } from '@ember/service';
import { reject, resolve } from 'rsvp';
import { getOwner } from '@ember/owner';
import { csrfHeaders } from '../utils/csrf';

import type CurrentService from '../services/current';
import type UserModel from '../models/user';
import type StoreService from '@ember-data/store';

type JsonApiAttributes = Record<string, unknown>;

type UserPayload = {
  data: {
    id: string;
    type: string;
    attributes?: JsonApiAttributes;
    relationships?: Record<string, unknown>;
  };
} & Record<string, unknown>;

export default class HttpCookieAuthenticator extends Base {
  @service declare store: StoreService;
  @service declare current: CurrentService;

  authenticationPath = 'api/sessions';

  get applicationAdapter() {
    const owner = getOwner(this);

    if (!owner) {
      throw new Error('no application adapter resolved');
    }

    // TODO: How do I resolve the correct type? Shouldn't this work automatically
    return owner.lookup('adapter:application') as ApplicationAdapter;
  }

  get host() {
    return this.applicationAdapter.host;
  }

  async restore() {
    const response = await this.sendRequest('GET');
    if (response.ok) {
      const userPayload = (await response.json()) as UserPayload;

      this.store.pushPayload(userPayload);
      const user = this.store.peekRecord(
        'user',
        userPayload.data.id,
      ) as UserModel | null;

      if (user) {
        this.current.user = user;
      }

      return {};
    } else {
      console.log(response);

      return reject();
    }
  }

  async authenticate(options?: { name: string; password: string }) {
    const response = await this.sendRequest('POST', options);

    if (response.ok) {
      const userPayload = (await response.json()) as UserPayload;

      this.store.pushPayload(userPayload);
      const user = this.store.peekRecord(
        'user',
        userPayload.data.id,
      ) as UserModel | null;
      if (user) {
        this.current.user = user;
      }

      return {};
    } else {
      return reject();
    }
  }

  async invalidate() {
    const response = await this.sendRequest('DELETE');

    return response.ok ? resolve() : reject();
  }

  private async sendRequest(
    type: 'DELETE' | 'POST' | 'GET',
    body?: Record<string, string>,
  ) {
    const options: RequestInit = {
      method: type,
      credentials: 'include',
      mode: 'cors',
      headers: {
        ...csrfHeaders(),
        'Content-Type': 'application/vnd.api+json',
      },
    };

    if (body) {
      options['body'] = JSON.stringify(body);
    }

    return fetch(`${this.host}/${this.authenticationPath}`, options);
  }
}
