import * as SecureStore from 'expo-secure-store';

const BASE = process.env.EXPO_PUBLIC_API_URL;
let onExpired = () => {};
export const setOnExpired = (fn) => { onExpired = fn; };

export async function api(path, method = 'GET', body) {
  const token = await SecureStore.getItemAsync('token');
  let res;
  try {
    res = await fetch(BASE + path, {
      method,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Cannot reach the server. Check your Wi-Fi and API URL.');
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && path !== '/login') onExpired();
  if (!res.ok) {
    throw new Error(data.errors ? Object.values(data.errors).flat().join('\n') : data.message || 'Request failed.');
  }
  return data;
}
