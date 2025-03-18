import ApplicationSerializer from './application';

export default class UserSerializer extends ApplicationSerializer {
  attrs = {
    updatedAt: { serialize: false },
    createdAt: { serialize: false },
  };
}

declare module 'ember-data/types/registries/serializer' {
  export default interface SerializerRegistry {
    user: UserSerializer;
  }
}
