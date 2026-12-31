import { BACKEND_URL, API } from './config/api';

test('API config defaults to local backend', () => {
  expect(BACKEND_URL).toBe('http://localhost:8000');
  expect(API).toBe('http://localhost:8000/api');
});
