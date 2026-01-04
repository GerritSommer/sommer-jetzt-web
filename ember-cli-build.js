'use strict';

const EmberApp = require('ember-cli/lib/broccoli/ember-app');
const { Webpack } = require('@embroider/webpack');

module.exports = function (defaults) {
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

  return require('@embroider/compat').compatBuild(app, Webpack, {
    staticEmberSource: true,
    staticAddonTrees: true,
    staticAddonTestSupportTrees: true,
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
