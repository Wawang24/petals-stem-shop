import { useCallback, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from './api';
import { useAuth } from './auth';
import { s, colors, Button } from './theme';

export default function List({ navigation }) {
  const { logout } = useAuth();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setItems(await api(`/products?search=${encodeURIComponent(search)}`)); }
    catch (e) { setError(e.message); }
    setLoading(false);
  }, [search]);

  useFocusEffect(useCallback(() => { load(); }, [load]));

  return (
    <View style={s.screen}>
      <TextInput style={s.input} placeholder="Search flowers" value={search} onChangeText={setSearch} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <FlatList
        data={items}
        keyExtractor={(p) => String(p.id)}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} />}
        ListEmptyComponent={!loading && <Text>No arrangements found. Pull to refresh or add one.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity style={s.row} onPress={() => navigation.navigate('Detail', { id: item.id })}>
            <Text style={s.title}>{item.name}</Text>
            <Text>₱{Number(item.price).toFixed(2)}</Text>
            <Text style={item.stock < 5 && { color: colors.red }}>{item.stock < 5 ? 'Low stock: ' : 'Stock: '}{item.stock}</Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Add arrangement" onPress={() => navigation.navigate('Form')} />
      <Button title="Log out" color={colors.tan} onPress={logout} />
    </View>
  );
}
