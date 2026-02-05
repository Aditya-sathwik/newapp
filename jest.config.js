module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation|@shopify/flash-list|react-native-vector-icons|react-native-linear-gradient)/)',
  ],
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
};
