export default {
  requireModule: ['tsx/cjs'],
  require: [
    'features/support/**/*.ts',
    'features/step-definitions/**/*.ts'
  ],
  paths: ['features/**/*.feature'],
  format: ['progress'],
  publishQuiet: true
};