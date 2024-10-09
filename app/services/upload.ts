import Service from '@ember/service';
import { service } from '@ember/service';
import fetch from 'fetch';

import type Store from '@ember-data/store';

export default class UploadService extends Service {
  @service declare store: Store;

  upload(formData: FormData, path: string, options = {}) {
    const applicationAdapter = this.store.adapterFor('application');
    const { namespace, host } = applicationAdapter;
    // namespace;
    // host;

    fetch(`${host}/${namespace}/${path}`, {
      method: 'POST',
      body: formData,
      credentials: 'include',
      mode: 'cors',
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
