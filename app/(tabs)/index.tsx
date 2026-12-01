import { useRouter } from 'expo-router';
import { useEffect, useState, } from 'react';
import { ActivityIndicator, Button, FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Index() {
  const [items, setItems] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const {router} = useRouter(); 

  function getData() {
    setLoading(true);
    setError(false);
     
    fetch('https://rickandmortyapi.com/api/character') 
    .then((res) => res.json())
    .then((data) => {
      setItems(data.results);
      setLoading(false);
    })
    .catch(() => {
setError(true);
setLoading(false);
});
} 

useEffect(() => {
getData();
}, []);

const filtered = items.filter((item) =>
item.name.toLowerCase().includes(search.toLowerCase())
);

if (loading) {
return <ActivityIndicator size="large" style={styles.center} />;
}

if (error) {
return (
<View style={styles.center}>
<Text>Napaka pri nalaganju.</Text>
<Button title="Poskusi znova" onPress={getData} />
</View>
);
} 

return (
<View style={styles.page}>
<TextInput
placeholder="Išči..."
value={search}
onChangeText={setSearch}
style={styles.input}
/>

<FlatList
data={filtered}
keyExtractor={(item) => String(item.id)}
renderItem={({ item }) => (
<TouchableOpacity
style={styles.card}
onPress={() =>  router.push({
pathname: '/details',
params: { name: item.name, status: item.status, image: item.image },
})
}
>
<Image source={{ uri: item.image }} style={styles.pic} />
<Text>{item.name}</Text>
</TouchableOpacity>
)}
/>
</View>
);
} 

const styles = StyleSheet.create({
page: { flex: 1, padding: 10 },
center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
input: { borderWidth: 1, padding: 8, marginBottom: 10 },
card: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
pic: { width: 50, height: 50 },
}); 