import Application from '@ember/application';
import Resolver from 'ember-resolver';
import loadInitializers from 'ember-load-initializers';
import config from './config/environment';
import compatModules from '@embroider/virtual/compat-modules';
import 'ember-ui/styles/app.css';
import { setConfig } from 'ember-basic-dropdown/config';

const dropdownRootElement =
  typeof config.APP.rootElement === 'string'
    ? config.APP.rootElement
    : undefined;

setConfig({
  rootElement: dropdownRootElement,
});

export default class App extends Application {
  modulePrefix = config.modulePrefix;
  podModulePrefix = config.podModulePrefix;
  Resolver = Resolver.withModules(compatModules);
}

loadInitializers(App, config.modulePrefix, compatModules);

/**
 * @typedef {import('ember-source/types')} EmberTypes
 */
