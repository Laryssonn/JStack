module.exports = {
  env: {
    commonjs: true,
    es2021: true,
    node: true
  },
  overrides: [],

  parserOptions: {
    ecmaVersion: 2021,
    ecmaFeatures: {
      experimentalObjectRestSpread: true,
      jsx: true
    }
  },

  rules: {
    'react/require-default-props': 'off',
    'react/jsx-no-bind': 'off',
    'no-nested-ternary': 'off',
    'no-param-reassign': 'off',
    'no-promise-executor-return': 'off',
    'object-curly-newline': 'off',
    'import/prefer-default-export': 'off',
    'no-unused-expressions': 'off',
    'no-lone-blocks': 'off',
    'linebreak-style': 0,
    'class-methods-use-this': 'off',
    'eol-last': 'off',
    'import/no-extraneous-dependencies': 'off',
    'consistent-return': 'off',
    camelcase: 'off',
    'no-unused-vars': 'off',
    'import/no-anonymous-default-export': 'off',
    'comma-dangle': ['error', 'never']
  }
};
