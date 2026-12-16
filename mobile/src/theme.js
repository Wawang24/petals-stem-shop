import { StyleSheet, Text, TouchableOpacity, ActivityIndicator } from 'react-native';

export const colors = { green: '#2c4a3e', tan: '#d4a373', red: '#a63d40', bg: '#f6f8f5' };

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg, padding: 16 },
  input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#cfd8d3', borderRadius: 8, padding: 12, marginBottom: 12, color: '#222' },
  row: { backgroundColor: '#fff', borderRadius: 8, padding: 14, marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '700', color: colors.green, marginBottom: 4 },
  button: { backgroundColor: colors.green, borderRadius: 8, padding: 14, alignItems: 'center', marginTop: 8 },
  error: { color: colors.red, marginVertical: 8 },
});

export const Button = ({ title, onPress, busy, color }) => (
  <TouchableOpacity style={[s.button, color && { backgroundColor: color }]} onPress={onPress} disabled={busy}>
    {busy ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontWeight: '600' }}>{title}</Text>}
  </TouchableOpacity>
);
