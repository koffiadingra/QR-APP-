import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import { AuthorizationModalRN } from '../../components/AuthorizationModalRN';

jest.mock('../../utils/nfcSecurity', () => ({
  secureNFC: {
    writeSecure: jest.fn(),
  },
}));

jest.mock('../../utils/security', () => {
  const actual = jest.requireActual('../../utils/security');
  return {
    ...actual,
    createSecureVCard: jest.fn(),
  };
});

import { secureNFC } from '../../utils/nfcSecurity';
import { createSecureVCard } from '../../utils/security';

describe('AuthorizationModalRN', () => {
  const contact = {
    id: '1',
    firstName: 'Jean',
    lastName: 'Adingra',
    email: 'jean@example.com',
    phone: '+225 01 02 03 04',
  };

  test('confirm triggers onConfirm for QR', () => {
    const onConfirm = jest.fn();
    const { getByText } = render(
      <AuthorizationModalRN
        visible
        contact={contact as any}
        type="qr"
        onConfirm={onConfirm}
        onCancel={jest.fn()}
      />
    );

    fireEvent.press(getByText(/Autoriser/i));
    expect(onConfirm).toHaveBeenCalled();
  });

  test('confirm triggers NFC write and onCancel on success', async () => {
    (createSecureVCard as jest.Mock).mockReturnValue('VCARD');
    (secureNFC.writeSecure as jest.Mock).mockResolvedValue({ success: true });

    const onCancel = jest.fn();
    const onConfirm = jest.fn();
    const { getByText } = render(
      <AuthorizationModalRN
        visible
        contact={contact as any}
        type="nfc"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    );

    fireEvent.press(getByText(/Autoriser/i));
    await waitFor(() => expect(onCancel).toHaveBeenCalled());
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
