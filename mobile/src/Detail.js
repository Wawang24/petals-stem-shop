import { useCallback, useState } from 'react';
import { ScrollView, Text, Alert, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from './api';
import { s, colors, Button } from './theme';

export default function Detail({ route, navigation }) {
  const { id } = route.params;
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const run = async (fn) => {
    setBusy(true); setError('');
    try { await fn(); } catch (e) { setError(e.message); }
    setBusy(false);
  };
  const load = () => run(async () => setItem(await api(`/products/${id}`)));
  useFocusEffect(useCallback(() => { load(); }, [id]));

  const sell = () => run(async () => setItem(await api(`/products/${id}`, 'PATCH', { stock: item.stock - 1 })));
  const remove = () => Alert.alert('Delete this arrangement?', item.name, [
    { text: 'Cancel' },
    { text: 'Delete', style: 'destructive', onPress: () => run(async () => { await api(`/products/${id}`, 'DELETE'); navigation.goBack(); }) },
  ]);

  return (
    <ScrollView style={s.screen} refreshControl={<RefreshControl refreshing={busy} onRefresh={load} />}>
      {!!error && <Text style={s.error}>{error}</Text>}
      {item && (
        <>
          <Text style={s.title}>{item.name}</Text>
          <Text>{item.category}</Text>
          <Text>₱{Number(item.price).toFixed(2)}</Text>
          <Text>Stock: {item.stock}</Text>
          <Text>{item.description || 'No description yet.'}</Text>
          {item.stock > 0 && <Button title="Sell 1 stem or bouquet" busy={busy} onPress={sell} />}
          <Button title="Edit" color={colors.tan} onPress={() => navigation.navigate('Form', { item })} />
          <Button title="Delete" color={colors.red} busy={busy} onPress={remove} />
        </>
      )}
    </ScrollView>
  );
}
