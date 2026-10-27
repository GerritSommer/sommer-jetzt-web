import config from '../config/environment';

export const API_HOST =
  typeof config.apiHost === 'string' ? config.apiHost : '';
export const API_NAMESPACE = 'api';
export const API_BASE_URL = `${API_HOST}/${API_NAMESPACE}`;
