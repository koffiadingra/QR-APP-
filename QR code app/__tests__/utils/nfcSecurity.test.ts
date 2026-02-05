import NfcManager from 'react-native-nfc-manager';
import { SecureNFCHandler } from '../../utils/nfcSecurity';
import * as security from '../../utils/security';

describe('utils/nfcSecurity', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('canUseNFC returns not allowed when unsupported', async () => {
    jest.spyOn(NfcManager, 'isSupported').mockResolvedValue(false as any);
    const handler = new SecureNFCHandler({ enableRateLimiting: false });
    const result = await handler.canUseNFC();
    expect(result.allowed).toBe(false);
  });

  test('writeSecure blocks unsafe vCard', async () => {
    jest.spyOn(security, 'isVCardSafe').mockReturnValue(false);
    const handler = new SecureNFCHandler({ enableRateLimiting: false });
    const result = await handler.writeSecure('BAD');
    expect(result.success).toBe(false);
    expect(result.error).toMatch(/secur/i);
  });
});
