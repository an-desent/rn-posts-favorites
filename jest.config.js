module.exports = {
  preset: '@react-native/jest-preset',
  setupFiles: ['<rootDir>/jest/setup.js'],
  // The default preset only whitelists react-native packages for
  // transformation; these ESM-only packages need to be added too.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-native-async-storage/async-storage|@react-navigation|react-redux|@reduxjs/toolkit|redux-persist|immer|@faker-js/faker)/)',
  ],
};
