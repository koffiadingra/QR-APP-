import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import { SecurityStatusRN } from '../../components/SecurityStatusRN';
import { SecurityLogger } from '../../utils/security';

describe('SecurityStatusRN', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test('shows anomalies and logs when expanded', () => {
    jest.spyOn(SecurityLogger, 'getLogs').mockReturnValue([
      { timestamp: Date.now(), event: 'nfc_write_success', details: {} },
    ]);
    jest.spyOn(SecurityLogger, 'detectAnomalies').mockReturnValue(['Alerte test']);

    const { getByText, queryByText } = render(<SecurityStatusRN />);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    fireEvent.press(getByText(/Alerte|cur/i));

    expect(queryByText(/Alerte test/i)).toBeTruthy();
    expect(queryByText(/Nfc Write Success/i)).toBeTruthy();
  });

  test('clear button clears logs', () => {
    const clearSpy = jest.spyOn(SecurityLogger, 'clear').mockImplementation(() => undefined);
    jest.spyOn(SecurityLogger, 'getLogs').mockReturnValue([
      { timestamp: Date.now(), event: 'nfc_write_success', details: {} },
    ]);
    jest.spyOn(SecurityLogger, 'detectAnomalies').mockReturnValue([]);

    const { getByText } = render(<SecurityStatusRN />);

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    fireEvent.press(getByText(/Alerte|cur/i));
    fireEvent.press(getByText(/Effacer/i));

    expect(clearSpy).toHaveBeenCalled();
  });
});
