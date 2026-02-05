import React from 'react';
import { Share } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { QRCodeDisplayRN } from '../../components/QRCodeDisplayRN';

jest.mock('../../utils/security', () => {
  const actual = jest.requireActual('../../utils/security');
  return {
    ...actual,
    createSecureVCard: jest.fn(),
  };
});

import { createSecureVCard } from '../../utils/security';

describe('QRCodeDisplayRN', () => {
  const contact = {
    id: '1',
    firstName: 'Jean',
    lastName: 'Adingra',
    email: 'jean@example.com',
    phone: '+225 01 02 03 04',
  };

  test('renders QR and share link', () => {
    (createSecureVCard as jest.Mock).mockReturnValue('VCARD');
    const { getByText } = render(
      <QRCodeDisplayRN contact={contact as any} onClose={jest.fn()} />
    );

    const link = `https://sharecontact.app/?contact=${encodeURIComponent('VCARD')}`;
    expect(getByText(link)).toBeTruthy();
  });

  test('shares link via Share API', async () => {
    (createSecureVCard as jest.Mock).mockReturnValue('VCARD');
    const shareSpy = jest.spyOn(Share, 'share').mockResolvedValue({} as any);
    const { getByText } = render(
      <QRCodeDisplayRN contact={contact as any} onClose={jest.fn()} />
    );

    fireEvent.press(getByText(/Partager le lien/i));
    expect(shareSpy).toHaveBeenCalled();
    shareSpy.mockRestore();
  });
});
