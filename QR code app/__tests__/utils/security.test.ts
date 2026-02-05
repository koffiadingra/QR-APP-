import {
  sanitizeString,
  validateEmail,
  validatePhone,
  validateUrl,
  validateName,
  validateAlphanumeric,
  isVCardSafe,
  createSecureVCard,
  obfuscate,
  deobfuscate,
  generateChecksum,
  verifyChecksum,
  SecurityLogger,
} from '../../utils/security';

describe('utils/security', () => {
  test('sanitizeString removes dangerous chars and trims', () => {
    const input = "  <script>alert('x')</script>  ";
    const sanitized = sanitizeString(input, 50);
    expect(sanitized).not.toContain('<');
    expect(sanitized).not.toContain('>');
    expect(sanitized).toContain('alert');
  });

  test('validators accept valid values', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validatePhone('+225 01 02 03 04')).toBe(true);
    expect(validateUrl('https://example.com')).toBe(true);
    expect(validateName('Jean-Pierre')).toBe(true);
    expect(validateAlphanumeric('My Company 123')).toBe(true);
  });

  test('validators reject invalid values', () => {
    expect(validateEmail('bad')).toBe(false);
    expect(validatePhone('12')).toBe(false);
    expect(validateUrl('ftp://example.com')).toBe(false);
    expect(validateName('')).toBe(false);
    expect(validateAlphanumeric('$$$$')).toBe(false);
  });

  test('createSecureVCard returns a valid vCard', () => {
    const vcard = createSecureVCard({
      firstName: 'Jean',
      lastName: 'Adingra',
      email: 'jean@example.com',
      phone: '+225 01 02 03 04',
    });
    expect(vcard).toContain('BEGIN:VCARD');
    expect(vcard).toContain('END:VCARD');
  });

  test('createSecureVCard returns null for invalid data', () => {
    const logSpy = jest.spyOn(SecurityLogger, 'log').mockImplementation(() => undefined);
    const vcard = createSecureVCard({
      firstName: '',
      lastName: 'Adingra',
      email: 'jean@example.com',
      phone: '+225 01 02 03 04',
    });
    expect(vcard).toBeNull();
    expect(logSpy).toHaveBeenCalled();
    logSpy.mockRestore();
  });

  test('isVCardSafe detects invalid structure', () => {
    const bad = 'BEGIN:VCARD\nBEGIN:VCARD\nEND:VCARD\nEND:VCARD';
    expect(isVCardSafe(bad)).toBe(false);
  });

  test('obfuscate/deobfuscate round trip', () => {
    const original = 'secret-data';
    const obf = obfuscate(original);
    const clear = deobfuscate(obf);
    expect(clear).toBe(original);
  });

  test('checksum verify works', () => {
    const data = 'hello';
    const checksum = generateChecksum(data);
    expect(verifyChecksum(data, checksum)).toBe(true);
    expect(verifyChecksum('other', checksum)).toBe(false);
  });
});
