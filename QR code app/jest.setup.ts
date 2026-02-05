import mockAsyncStorage from '@react-native-async-storage/async-storage/jest/async-storage-mock';

if (typeof global.btoa === 'undefined') {
  global.btoa = (data: string) => Buffer.from(data, 'binary').toString('base64');
}

if (typeof global.atob === 'undefined') {
  global.atob = (data: string) => Buffer.from(data, 'base64').toString('binary');
}

jest.mock('@react-native-async-storage/async-storage', () => mockAsyncStorage);

jest.mock('expo-haptics', () => ({
  notificationAsync: jest.fn(),
  impactAsync: jest.fn(),
  NotificationFeedbackType: {
    Success: 'success',
    Warning: 'warning',
    Error: 'error',
  },
  ImpactFeedbackStyle: {
    Light: 'light',
    Medium: 'medium',
    Heavy: 'heavy',
  },
}));

jest.mock('react-native-qrcode-svg', () => 'QRCode');

jest.mock('react-native-nfc-manager', () => ({
  isSupported: jest.fn().mockResolvedValue(true),
  isEnabled: jest.fn().mockResolvedValue(true),
  start: jest.fn().mockResolvedValue(undefined),
  requestTechnology: jest.fn().mockResolvedValue(undefined),
  cancelTechnologyRequest: jest.fn().mockResolvedValue(undefined),
  ndefHandler: {
    writeNdefMessage: jest.fn().mockResolvedValue(undefined),
    getNdefMessage: jest.fn().mockResolvedValue({ records: [] }),
  },
  NfcTech: {
    Ndef: 'Ndef',
  },
  Ndef: {
    textRecord: (data: string) => ({ tnf: 1, payload: data }),
    encodeMessage: (records: any[]) => records,
    TNF_WELL_KNOWN: 1,
  },
}));
