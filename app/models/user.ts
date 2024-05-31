import Model, { attr } from '@ember-data/model';

export type UserRole = 'admin' | 'guest';

export default class UserModel extends Model {
  @attr('string') declare name: string;
  @attr('string') declare role: UserRole;

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;
}
