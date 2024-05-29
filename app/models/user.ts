import Model, { attr } from '@ember-data/model';

export default class UserModel extends Model {
  @attr('string') declare name: string;

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;
}
