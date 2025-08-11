import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet, Image } from 'react-native';
import axios from 'axios';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const API_BASE = 'https://YOUR-SCRAPER-URL.com';

function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('./assets/header.jpg')} style={styles.header} resizeMode="contain" />
      <Text style={styles.title}>Crveni Đavoli Kragujevac</Text>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('News', { source: 'crvenidjavoli' })}>
        <Text style={styles.cardTitle}>Vesti - Crveni Đavoli</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('News', { source: 'radnicki' })}>
        <Text style={styles.cardTitle}>Vesti - FK Radnički 1923</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function NewsScreen({ route }) {
  const { source } = route.params;
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const endpoint = source === 'crvenidjavoli' ? '/api/news/crvenidjavoli' : '/api/news/radnicki';
    axios.get(API_BASE + endpoint).then(r => {
      if (r.data.ok) setItems(r.data.items);
      setLoading(false);
    }).catch(e => { setLoading(false); });
  }, []);

  if (loading) return <ActivityIndicator style={{flex:1}} />;

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item, idx) => idx.toString()}
        renderItem={({ item }) => (
          <View style={styles.newsItem}>
            <Text style={styles.newsTitle}>{item.title}</Text>
            {item.link ? <Text style={styles.newsLink}>{item.link}</Text> : null}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#7B0000' }, headerTintColor: '#fff' }}>
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: '' }} />
        <Stack.Screen name="News" component={NewsScreen} options={({route}) => ({ title: route.params.source === 'crvenidjavoli' ? 'Crveni Đavoli' : 'FK Radnički' })} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { width: '100%', height: 140, alignSelf: 'center', marginTop: 6 },
  title: { fontSize: 22, fontWeight: '700', color: '#B00020', textAlign: 'center', marginVertical: 8 },
  card: { backgroundColor: '#7B0000', padding: 16, borderRadius: 12, marginVertical: 8 },
  cardTitle: { color: '#fff', fontWeight: '700' },
  newsItem: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  newsTitle: { fontSize: 16, color: '#220000' },
  newsLink: { fontSize: 12, color: '#555' }
});
