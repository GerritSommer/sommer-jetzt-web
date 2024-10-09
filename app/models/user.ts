import Model, { attr } from '@ember-data/model';
import { service } from '@ember/service';
import type CurrentService from '../services/current';

export type UserRole = 'admin' | 'guest';

export default class UserModel extends Model {
  @service declare current: CurrentService;

  @attr('string') declare name: string;
  @attr('string') declare role: UserRole;

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;

  @attr('string') declare avatarUrl: string;

  get isCurrentUser() {
    return this.current.user && this.id === this.current.user?.id;
  }
}

declare module 'ember-data/types/registries/model' {
  export default interface ModelRegistry {
    user: UserModel;
  }
}
