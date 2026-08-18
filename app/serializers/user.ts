import ApplicationSerializer from './application';

export default class UserSerializer extends ApplicationSerializer {
  attrs = {
    updatedAt: { serialize: false },
    createdAt: { serialize: false },
  };
}
