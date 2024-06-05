import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';

export default class AuthUsersController extends Controller {
  queryParams = ['number', 'size'];

  @tracked number = 1;
  @tracked size = null;
  @tracked meta = {};

  formatDate = (date?: Date) => {
    return date
      ? new Intl.DateTimeFormat(undefined, {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }).format(date)
      : '';
  };
}
