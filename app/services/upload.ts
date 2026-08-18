import Service from '@ember/service';
import { service } from '@ember/service';

import type Store from '@ember-data/store';
import { csrfHeaders } from '../utils/csrf';

export default class UploadService extends Service {
  @service declare store: Store;

  upload(formData: FormData, path: string, options = {}) {
    const applicationAdapter = this.store.adapterFor('application');
    const { namespace, host } = applicationAdapter;
    // namespace;
    // host;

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

    fetch(`${host}/${namespace}/${path}`, {
      ...requestOptions,
      ...options,
    }).then((response) => {
      if (response.ok) {
        return response.json();
      } else {
        response.json().then((errors) => errors);
      }
    });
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
