import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { ContactFormRN } from '../../components/ContactFormRN';

describe('ContactFormRN', () => {
  test('submits valid form', () => {
    const onSubmit = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <ContactFormRN onSubmit={onSubmit} onCancel={jest.fn()} />
    );

    fireEvent.changeText(getByPlaceholderText(/koffi/i), 'Jean');
    fireEvent.changeText(getByPlaceholderText(/Adingra/i), 'Adingra');
    fireEvent.changeText(getByPlaceholderText(/example.com/i), 'jean@example.com');
    fireEvent.changeText(getByPlaceholderText(/\+225/i), '+225 01 02 03 04');
    fireEvent.changeText(getByPlaceholderText(/Ma/i), 'My Company');
    fireEvent.changeText(getByPlaceholderText(/veloppeur/i), 'Dev');
    fireEvent.changeText(getByPlaceholderText(/https:\/\/example.com/i), 'https://example.com');

    fireEvent.press(getByText(/Ajouter/i));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: 'Jean',
        lastName: 'Adingra',
        email: 'jean@example.com',
        phone: '+225 01 02 03 04',
        company: 'My Company',
        position: 'Dev',
        website: 'https://example.com',
        id: expect.any(String),
      })
    );
  });

  test('shows validation errors on empty submit', () => {
    const { getByText } = render(
      <ContactFormRN onSubmit={jest.fn()} onCancel={jest.fn()} />
    );

    fireEvent.press(getByText(/Ajouter/i));

    expect(getByText(/Prenom invalide|PrÃ©nom invalide/i)).toBeTruthy();
    expect(getByText(/Nom invalide/i)).toBeTruthy();
    expect(getByText(/Email invalide/i)).toBeTruthy();
    expect(getByText(/Telephone invalide/i)).toBeTruthy();
  });
});
