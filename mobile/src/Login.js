import { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useAuth } from './auth';
import { s, Button } from './theme';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    setBusy(true); setError('');
    try { await login(email.trim(), password); }
    catch (e) { setError(e.message); setBusy(false); }
  };

  return (
    <View style={[s.screen, { justifyContent: 'center' }]}>
      <Text style={s.title}>Petals & Stem Shop</Text>
      <TextInput style={s.input} placeholder="Email" autoCapitalize="none" keyboardType="email-address" value={email} onChangeText={setEmail} />
      <TextInput style={s.input} placeholder="Password" secureTextEntry value={password} onChangeText={setPassword} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title="Log in" onPress={submit} busy={busy} />
    </View>
  );
}
