import Component from '@glimmer/component';
import { action } from '@ember/object';
import { service } from '@ember/service';
import { assert } from '@ember/debug';
import truncatePagination from 'ember-ui/utils/truncate-pagination';

import type RouterService from '@ember/routing/router-service';
import type { DataArrayMeta } from 'global';

export interface TablePaginationComponentSignature {
  Element: HTMLElement;
  Args: {
    meta: DataArrayMeta;
  };
}

export default class TablePaginationComponent extends Component<TablePaginationComponentSignature> {
  @service declare router: RouterService;

  get pagesCount() {
    const pages = Math.max(1, Math.ceil(this.totalItems / this.size));
    return truncatePagination(this.currentPage, pages, { offset: 2 });
  }

  get size() {
    return this.args.meta.pagination.perPage;
  }

  get totalItems() {
    return this.args.meta.pagination.records;
  }

  get currentPage() {
    return this.args.meta.pagination.current;
  }

  get lastPage() {
    return this.pagesCount.at(-1) || 0;
  }

  get previousPage() {
    return Math.max(1, this.currentPage - 1);
  }

  get hasPreviousPage() {
    return this.previousPage >= 1;
  }

  get isFirstPage() {
    return this.currentPage <= 1;
  }

  get nextPage() {
    return Math.min(this.lastPage, this.currentPage + 1);
  }

  get hasNextPage() {
    return this.nextPage < this.lastPage;
  }

  get isLastPage() {
    return !this.hasNextPage;
  }

  get indexOfFirstItem() {
    return this.size * (this.currentPage - 1) + 1;
  }
  get indexOfLastItem() {
    return Math.min(this.indexOfFirstItem + this.size - 1, this.totalItems);
  }

  @action
  changeSize(event: Event) {
    assert(
      'event has a bound element',
      event.target instanceof HTMLInputElement,
    );

    const size = event.target.value;
    this.router.transitionTo({ queryParams: { size: size } });
  }
}

declare module '@glint/environment-ember-loose/registry' {
  export default interface Registry {
    TablePagination: typeof TablePaginationComponent;
    'Table::Pagination': typeof TablePaginationComponent;
  }
}
