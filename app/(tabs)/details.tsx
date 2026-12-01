import { useLocalSearchParams } from 'expo-router';
import { Image, StyleSheet, Text, View } from 'react-native';

export default function Details() {
const params = useLocalSearchParams();

return (
<View style={styles.page}>
<Image source={{ uri: String(params.image) }} style={styles.pic} />
<Text style={styles.title}>{params.name}</Text>
<Text>Status: {params.status}</Text>
</View>
);
}

const styles = StyleSheet.create({
page: { flex: 1, padding: 15, gap: 8 },
pic: { width: 180, height: 180 },
title: { fontSize: 20, fontWeight: 'bold' },
});