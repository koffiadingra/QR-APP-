import React from 'react';
import { Alert } from 'react-native';
import { render, fireEvent } from '@testing-library/react-native';
import { ContactCardRN } from '../../components/ContactCardRN';

describe('ContactCardRN', () => {
  const contact = {
    id: '1',
    firstName: 'Jean',
    lastName: 'Adingra',
    email: 'jean@example.com',
    phone: '+225 01 02 03 04',
  };

  test('renders contact info', () => {
    const { getByText } = render(
      <ContactCardRN
        contact={contact as any}
        onShareQR={jest.fn()}
        onShareNFC={jest.fn()}
        onDelete={jest.fn()}
      />
    );

    expect(getByText(/Jean/)).toBeTruthy();
    expect(getByText(/Adingra/)).toBeTruthy();
  });

  test('calls onShareQR and onShareNFC', () => {
    const onShareQR = jest.fn();
    const onShareNFC = jest.fn();
    const { getByText } = render(
      <ContactCardRN
        contact={contact as any}
        onShareQR={onShareQR}
        onShareNFC={onShareNFC}
        onDelete={jest.fn()}
      />
    );

    fireEvent.press(getByText(/QR Code/i));
    fireEvent.press(getByText(/NFC/i));

    expect(onShareQR).toHaveBeenCalledWith(contact);
    expect(onShareNFC).toHaveBeenCalledWith(contact);
  });

  test('calls onDelete after confirmation', () => {
    const onDelete = jest.fn();
    const alertSpy = jest.spyOn(Alert, 'alert').mockImplementation((_, __, buttons) => {
      const destructive = buttons?.find((b) => b.style === 'destructive');
      destructive?.onPress?.();
    });

    const { getByText } = render(
      <ContactCardRN
        contact={contact as any}
        onShareQR={jest.fn()}
        onShareNFC={jest.fn()}
        onDelete={onDelete}
      />
    );

    fireEvent.press(getByText(/🗑|ðŸ—|Supprimer/i));
    expect(onDelete).toHaveBeenCalledWith('1');

    alertSpy.mockRestore();
  });
});
