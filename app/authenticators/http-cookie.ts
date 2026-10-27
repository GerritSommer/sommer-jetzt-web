import Base from 'ember-simple-auth/authenticators/base';
import { service } from '@ember/service';
import { reject, resolve } from 'rsvp';
import { csrfHeaders, captureCsrfToken, clearCsrfToken } from '../utils/csrf';
import { API_BASE_URL } from '../utils/api';

import type CurrentService from '../services/current';
import type UserModel from '../models/user';
import type { CompatStore } from '@ember-data/legacy-compat';
import type { ObjectValue } from '@warp-drive/core-types/json/raw';

type JsonApiAttributes = ObjectValue;

interface UserPayload extends ObjectValue {
  data: {
    id: string;
    type: 'user';
    attributes?: JsonApiAttributes;
    relationships?: ObjectValue;
  };
}

export default class HttpCookieAuthenticator extends Base {
  static id = 'http-cookie';

  @service declare store: CompatStore;
  @service declare current: CurrentService;

  authenticationPath = 'api/sessions';

  async restore() {
    const response = await this.sendRequest('GET');
    if (response.ok) {
      const userPayload: unknown = await response.json();
      assertUserPayload(userPayload);

      this.setCurrentUser(userPayload);

      return {};
    } else {
      console.log(response);

      return reject();
    }
  }

  async authenticate(options?: { name: string; password: string }) {
    await this.sendRequest('GET');
    const response = await this.sendRequest('POST', options);

    if (response.ok) {
      const userPayload: unknown = await response.json();
      assertUserPayload(userPayload);

      this.setCurrentUser(userPayload);

      return {};
    } else {
      return reject();
    }
  }

  async invalidate() {
    const response = await this.sendRequest('DELETE');
    if (response.ok) clearCsrfToken();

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
        Accept: 'application/vnd.api+json',
        ...(type === 'GET' ? {} : csrfHeaders()),
      },
    };

    if (body) {
      options.headers = {
        ...options.headers,
        'Content-Type': 'application/vnd.api+json',
      };
      options['body'] = JSON.stringify(body);
    }

    const response = await fetch(`${API_BASE_URL}/sessions`, options);
    captureCsrfToken(response);
    return response;
  }

  private setCurrentUser(userPayload: UserPayload) {
    this.store.pushPayload('user', userPayload);
    const user = this.store.peekRecord<UserModel>('user', userPayload.data.id);

    if (user) {
      this.current.user = user;
    }
  }
}

function assertUserPayload(payload: unknown): asserts payload is UserPayload {
  if (
    typeof payload !== 'object' ||
    payload === null ||
    !('data' in payload) ||
    typeof payload.data !== 'object' ||
    payload.data === null ||
    !('id' in payload.data) ||
    typeof payload.data.id !== 'string' ||
    !('type' in payload.data) ||
    payload.data.type !== 'user'
  ) {
    throw new Error('Invalid user payload');
  }
}
