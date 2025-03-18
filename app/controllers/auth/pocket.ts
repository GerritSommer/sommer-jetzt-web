import Controller from '@ember/controller';
import { action } from '@ember/object';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import type CurrentService from 'ember-ui/services/current';
import type { AuthPocketRouteModel } from '../../routes/auth/pocket';

export default class AuthPocketController extends Controller {
  @service declare current: CurrentService;
  declare model: AuthPocketRouteModel;

  queryParams = [
    // 'state', // string		unread, archive, all (default)
    // 'favorite', // boolean
    // 'tag', // string		tag_name _untagged_
    // 'contentType', // string		article, videos, image
    'sort', // string		newest, oldest, title, site
    // 'detailType', // string		simple, complete
    'search', // string		Only return items whose title or url contain the search string
    'number',
    'size',
    // 'domain', // string		Only return items from a particular domain
    // 'since', // timestamp	Only return items modified since the given since unix timestamp
    // 'count', // integer		Only return count number of items. Note: There is a 30 item per request limit, any requests that go beyond this will be truncated to 30.
    // 'offset', // integer		Used only with count; start returning from offset position of results
    // 'total', // boolean		Use with offset and count to determine if there are more pages of results to retrieve.
  ];

  // @tracked state: 'unread' | 'archive' | 'all' = 'all';
  // @tracked favorite?: boolean;
  // @tracked tag?: string | '_untagged_';
  // @tracked contentType?: 'article' | 'videos' | 'image';
  // @tracked sort: 'newest' | 'oldest' | 'title' | 'site' = 'newest';
  // @tracked detailType?: 'simple' | 'complete';
  @tracked search: string = '';
  @tracked number: number = 1;
  @tracked size: number = 30;
  @tracked sort: 'newest' | 'oldest' | 'title' | 'site' = 'newest';
  // @tracked domain?: string;
  // @tracked since?: number;
  // @tracked count: number = 30;
  // @tracked offset: number = 0;

  @action
  async authenticate() {
    const response = await fetch(
      'https://localhost:3000/api/pocket/authenticate',
      {
        method: 'POST',
        credentials: 'include',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/vnd.api+json',
        },
      },
    );

    const json = await response.json();
    if (response.ok) {
      const { url } = json;
      window.location.assign(url);
    } else {
      console.log(json);
    }
  }

  @action
  async authorize() {
    const response = await fetch(
      'https://localhost:3000/api/pocket/authorize',
      {
        method: 'POST',
        credentials: 'include',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/vnd.api+json',
        },
      },
    );

    if (response.ok) {
      this.current.user?.reload();
    } else {
      const json = await response.json();
      console.log(json);
    }
  }
}
