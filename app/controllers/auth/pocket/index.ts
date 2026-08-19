import Controller from '@ember/controller';
import { action } from '@ember/object';
import type RouterService from '@ember/routing/router-service';
import { debounce } from '@ember/runloop';
import { service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { buildQueryParams } from '@ember-data/request-utils';
import type PocketModel from '../../../models/pocket';
import type { AuthPocketIndexRouteModel } from '../../../routes/auth/pocket/index';
import { API_BASE_URL } from '../../../utils/api';

export default class AuthPocketIndexController extends Controller {
  @service declare router: RouterService;

  declare model: AuthPocketIndexRouteModel;

  // declare model: PocketIndeMod;

  @tracked
  isLoading = false;

  @tracked
  searchValue = '';

  @tracked number = 1;

  @tracked size = 30;

  @tracked sort = 'newest';

  @tracked
  selected: PocketModel[] = [];

  get search() {
    return this.searchValue;
  }

  set search(value) {
    this.searchValue = value;
    debounce(this, this.debounceSearch, value, 250);
  }

  get allIds() {
    return this.model.map((pocket) => pocket.id);
  }

  @action
  debounceSearch(value: string) {
    this.router.transitionTo({ queryParams: { search: value, number: 1 } });
  }

  get allSelected() {
    return this.selected.length === this.allIds.length;
  }

  get selectionEmpty() {
    return this.selected.length === 0;
  }

  get someSelected() {
    return !this.allSelected && !this.selectionEmpty;
  }

  @action
  selectAll() {
    if (this.allSelected) {
      this.selected = [];
    } else {
      this.selected = [...this.model];
    }
  }

  @action
  select(item: PocketModel) {
    if (this.selected.includes(item)) {
      this.selected = this.selected.filter((selectedItem) => {
        return selectedItem.id !== item.id;
      });
    } else {
      this.selected = [item, ...this.selected];
    }
  }

  @action
  deleteItem(item: PocketModel) {
    void this.deleteItems([item]);
  }

  @action
  async deleteItems(items: PocketModel[]) {
    this.isLoading = true;
    const queryParams = buildQueryParams(
      { ids: items.map((item) => item.id) },
      { arrayFormat: 'bracket' },
    );
    const url = `${API_BASE_URL}/pocket?${queryParams}`;
    const body = { action: 'delete', ids: items.map((item) => item.id) };

    const options: RequestInit = {
      method: 'DELETE',
      credentials: 'include',
      mode: 'cors',
      body: JSON.stringify(body),
      headers: {
        'Content-Type': 'application/vnd.api+json',
      },
    };

    const response = await fetch(`${url}`, options);

    if (response.ok) {
      items.forEach((item) => item.unloadRecord());
      this.router.refresh();
      this.selected = [];
    } else {
      this.isLoading = false;
      // const json = await response.json();
      // ignore for now
    }
  }
}
