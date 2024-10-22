import Model, { attr } from '@ember-data/model';
import { service } from '@ember/service';
import type CurrentService from '../services/current';

export type UserRole = 'admin' | 'guest';
export interface Avatar {
  file_name: string;
  url: string;
  created_at: Date;
  updated_at: Date;
}

export default class UserModel extends Model {
  @service declare current: CurrentService;

  @attr('string') declare name: string;
  @attr('string') declare role: UserRole;

  @attr('date') declare createdAt: Date;
  @attr('date') declare updatedAt: Date;

  @attr() declare avatar: Avatar;

  get isCurrentUser() {
    return this.current.user && this.id === this.current.user?.id;
  }
}

declare module 'ember-data/types/registries/model' {
  export default interface ModelRegistry {
    user: UserModel;
  }
}
