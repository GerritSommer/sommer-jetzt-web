'use strict';
/* global module, require */

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { compatBuild } = require('@embroider/compat');

module.exports = async function (defaults) {
  const { setConfig } = await import('@warp-drive/build-config');
  const { buildOnce } = await import('@embroider/vite');

  const app = new EmberApp(defaults, {
    'ember-cli-babel': { enableTypeScriptTransform: true },
    'ember-simple-auth': {
      useSessionSetupMethod: true,
    },
    autoImport: {
      forbidEval: true,
    },
    // Add options here
  });

  setConfig(app, app.project.root, {
    deprecations: {
      DEPRECATE_TRACKING_PACKAGE: false,
      ENABLE_LEGACY_REQUEST_METHODS: false,
    },
  });

  return compatBuild(app, buildOnce, {
    staticHelpers: true,
    staticModifiers: true,
    staticComponents: true,
    // splitAtRoutes: ['route1', 'route2'],
    packagerOptions: {
      webpackConfig: {},
    },
    extraPublicTrees: [],
  });

  // return require('@embroider/compat').compatBuild(app, Webpack, {

  //   staticAddonTestSupportTrees: true,
  //   staticAddonTrees: true,
  //   staticHelpers: true,
  //   staticModifiers: true,
  //   staticComponents: true,
  //   // staticEmberSource: true,
  //   splitAtRoutes: ['route.name'], // can also be a RegExp
  //   // packagerOptions: {
  //   //   webpackConfig: {
  //   //     module: {
  //   //       rules: [
  //   //         {
  //   //           test: /\.css$/i,
  //   //           use: [
  //   //             {
  //   //               loader: 'postcss-loader',
  //   //               options: {
  //   //                 postcssOptions: {
  //   //                   config: 'postcss.config.js',
  //   //                 },
  //   //               },
  //   //             },
  //   //           ],
  //   //         },
  //   //       ],
  //   //     },
  //   //   },
  //   // },
  // });
};
