import { useState } from 'react';
import { ScrollView, Text, TextInput } from 'react-native';
import { api } from './api';
import { s, Button } from './theme';

export default function Form({ route, navigation }) {
  const item = route.params?.item;
  const [form, setForm] = useState({
    name: item?.name ?? '', price: String(item?.price ?? ''), category: item?.category ?? 'Bouquet',
    stock: String(item?.stock ?? ''), description: item?.description ?? '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true); setError('');
    try {
      await api(item ? `/products/${item.id}` : '/products', item ? 'PUT' : 'POST', form);
      navigation.goBack();
    } catch (e) { setError(e.message); setBusy(false); }
  };

  return (
    <ScrollView style={s.screen} keyboardShouldPersistTaps="handled">
      {['name', 'price', 'category', 'stock', 'description'].map((key) => (
        <TextInput key={key} style={s.input} placeholder={key[0].toUpperCase() + key.slice(1)} value={form[key]}
          keyboardType={key === 'price' || key === 'stock' ? 'numeric' : 'default'}
          onChangeText={(v) => setForm({ ...form, [key]: v })} />
      ))}
      {!!error && <Text style={s.error}>{error}</Text>}
      <Button title={item ? 'Save changes' : 'Add arrangement'} busy={busy} onPress={save} />
    </ScrollView>
  );
}
