import Route from '@ember/routing/route';

export default class AuthPocketVerifiedRoute extends Route {
  async model(params) {
    const response = await fetch(
      'https://localhost:3000/api/pocket/authorize',
      {
        method: 'POST',
        credentials: 'include',
        mode: 'cors',
        headers: {
          'Content-Type': 'application/vnd.api+json',
        },
      },
    );

    const json = await response.json();
    if (response.ok) {
      const { access_token: accessToken, username } = json;
      localStorage.setItem(accessToken, accessToken);
    } else {
      console.log(json);
    }
    // https://getpocket.com/v3/oauth/authorize
  }
}
