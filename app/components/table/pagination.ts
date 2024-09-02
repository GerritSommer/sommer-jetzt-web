import Component from '@glimmer/component';
import type { MetaData } from '../../controllers/types';
import { action } from '@ember/object';
import { service } from '@ember/service';
import type RouterService from '@ember/routing/router-service';
import { assert } from '@ember/debug';

interface Args {
  meta: MetaData;
}

function countArray(size: number) {
  return Array.from(Array(size).keys()).map((n) => n + 1);
}

export default class TablePaginationComponent extends Component<Args> {
  @service declare router: RouterService;

  get pagesCount() {
    return countArray(this.args.meta.page.pagesCount);
  }

  get size() {
    return this.args.meta.page.size;
  }

  get totalItems() {
    return this.args.meta.page.itemsCount;
  }

  get currentPage() {
    return this.args.meta.page.number;
  }

  get lastPage() {
    return this.pagesCount.at(-1) || 0;
  }

  get previousPage() {
    return Math.max(1, this.currentPage - 1);
  }

  get hasPreviousPage() {
    return this.previousPage > 1;
  }

  get nextPage() {
    return Math.min(this.lastPage, this.currentPage + 1);
  }

  get hasNextPage() {
    return this.nextPage <= this.lastPage;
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
