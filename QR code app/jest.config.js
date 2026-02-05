module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: [
    '@testing-library/jest-native/extend-expect',
    '<rootDir>/jest.setup.ts',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|expo|@expo|expo-haptics|react-native-svg|react-native-qrcode-svg|react-native-nfc-manager|@react-native-async-storage/async-storage)/)',
  ],
  testPathIgnorePatterns: ['/node_modules/', '/dist/'],
};
