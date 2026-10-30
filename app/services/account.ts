import Service from '@ember/service';
import { service } from '@ember/service';
import type SessionService from './session';
import { waitForPromise } from '@ember/test-waiters';
import { API_BASE_URL } from '../utils/api';
import { csrfHeaders, captureCsrfToken } from '../utils/csrf';

export default class AccountService extends Service {
  @service declare session: SessionService;

  changePassword(currentPassword: string, password: string): Promise<void> {
    return waitForPromise(
      this.requestPasswordChange(currentPassword, password),
    );
  }

  private async requestPasswordChange(
    currentPassword: string,
    password: string,
  ) {
    let response: Response;
    try {
      response = await fetch(`${API_BASE_URL}/users/change_password`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/vnd.api+json',
          ...csrfHeaders(),
        },
        body: JSON.stringify({
          data: {
            type: 'user',
            attributes: { current_password: currentPassword, password },
          },
        }),
      });
    } catch {
      throw new Error('Unable to reach the server. Please try again.');
    }

    captureCsrfToken(response);
    if (response.ok) return;
    if (response.status === 401) {
      this.session.notifySessionExpired();
      throw new Error('Your session expired. Please sign in again.');
    }

    const payload: unknown = await response.json().catch(() => null);
    if (
      payload &&
      typeof payload === 'object' &&
      'errors' in payload &&
      Array.isArray(payload.errors)
    ) {
      const error: unknown = payload.errors[0];
      if (error && typeof error === 'object') {
        if (
          'detail' in error &&
          typeof error.detail === 'string' &&
          error.detail
        ) {
          throw new Error(error.detail);
        }
        if (
          'title' in error &&
          typeof error.title === 'string' &&
          error.title
        ) {
          throw new Error(error.title);
        }
      }
    }

    throw new Error('Unable to change your password. Please try again.');
  }
}

declare module '@ember/service' {
  interface Registry {
    account: AccountService;
  }
}
