import Service from '@ember/service';
import { service } from '@ember/service';
import type SessionService from './session';

import { csrfHeaders } from '../utils/csrf';
import { API_BASE_URL } from '../utils/api';

export default class UploadService extends Service {
  @service declare session: SessionService;

  async upload(formData: FormData, path: string, options: RequestInit = {}) {
    const headers = csrfHeaders();
    const requestOptions: RequestInit = {
      method: 'POST',
      body: formData,
      credentials: 'include',
      mode: 'cors',
    };

    if (Object.keys(headers).length > 0) {
      requestOptions.headers = headers;
    }

    const response = await fetch(`${API_BASE_URL}/${path}`, {
      ...requestOptions,
      ...options,
    });

    if (response.status === 401) this.session.notifySessionExpired();
    const json: unknown = await response.json();

    return json;
  }
}

// Don't remove this declaration: this is what enables TypeScript to resolve
// this service using `Owner.lookup('service:upload')`, as well
// as to check when you pass the service name as an argument to the decorator,
// like `@service('upload') declare altName: UploadService;`.
declare module '@ember/service' {
  interface Registry {
    upload: UploadService;
  }
}
