import AsyncStorage from '@react-native-async-storage/async-storage';
import { saveContacts, loadContacts, clearContacts } from '../../utils/storage';

describe('utils/storage', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  test('saveContacts stores data', async () => {
    const data = [{ id: '1', firstName: 'A', lastName: 'B', email: 'a@b.com', phone: '123456' }];
    await saveContacts(data as any);
    const stored = await AsyncStorage.getItem('@sharecontact_contacts');
    expect(stored).toBe(JSON.stringify(data));
  });

  test('loadContacts returns parsed data', async () => {
    const data = [{ id: '1', firstName: 'A', lastName: 'B', email: 'a@b.com', phone: '123456' }];
    await AsyncStorage.setItem('@sharecontact_contacts', JSON.stringify(data));
    const result = await loadContacts();
    expect(result).toEqual(data);
  });

  test('clearContacts removes data', async () => {
    await AsyncStorage.setItem('@sharecontact_contacts', JSON.stringify([{ id: '1' }]));
    await clearContacts();
    const result = await AsyncStorage.getItem('@sharecontact_contacts');
    expect(result).toBeNull();
  });
});
