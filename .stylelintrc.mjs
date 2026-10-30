export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'declaration-property-value-no-unknown': null,
    'import-notation': null,
  },
  overrides: [
    {
      files: ['app/styles/components/darkmode-select.css'],
      rules: {
        'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['container'] }],
      },
    },
  ],
};
