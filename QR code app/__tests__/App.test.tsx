import React from 'react';
import { render, act } from '@testing-library/react-native';
import App from '../App';

jest.mock('../utils/storage', () => ({
  loadContacts: jest.fn().mockResolvedValue([]),
  saveContacts: jest.fn(),
}));

jest.mock('../components/SecurityStatusRN', () => ({
  SecurityStatusRN: () => null,
}));

jest.mock('../components/AuthorizationModalRN', () => ({
  AuthorizationModalRN: () => null,
}));

jest.mock('../components/QRCodeDisplayRN', () => ({
  QRCodeDisplayRN: () => null,
}));

jest.mock('../components/ContactFormRN', () => ({
  ContactFormRN: () => null,
}));

jest.mock('../components/ContactCardRN', () => ({
  ContactCardRN: () => null,
}));

describe('App', () => {
  test('renders header', async () => {
    const { getByText } = render(<App />);
    await act(async () => {});
    expect(getByText(/ShareContact/i)).toBeTruthy();
  });
});
