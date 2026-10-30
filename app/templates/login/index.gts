import { on } from '@ember/modifier';
import { Input } from '@ember/component';
import type { TOC } from '@ember/component/template-only';
import type LoginIndexController from '../../controllers/login/index';

interface LoginIndexTemplateSignature {
  Args: {
    controller: LoginIndexController;
  };
}

const LoginIndexTemplate: TOC<LoginIndexTemplateSignature> = <template>
  {{outlet}}
  <main class="login-page">
    <h2>
      Sign in
    </h2>
    <form {{on "submit" @controller.signIn}} id="login-form">
      <div>
        <label class="label" for="name">
          User name
        </label>
        <Input id="name" @value={{@controller.name}} class="input" />
      </div>
      <div>
        <label class="label" for="password">
          Password
        </label>
        <Input
          id="password"
          @value={{@controller.password}}
          @type="password"
          class="input"
        />
      </div>
      <button
        type="submit"
        class="button is-full-width has-text-centered is-primary
          {{if @controller.isAuthenticating 'is-loading'}}"
      >
        Sign in
      </button>
    </form>
  </main>
</template>;

export default LoginIndexTemplate;
