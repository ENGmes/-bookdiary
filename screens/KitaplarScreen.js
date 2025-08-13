import React, { useState, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, TextInput, Image, ImageBackground, TouchableOpacity
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

export default function KitaplarScreen({ navigation }) {
  const [kitaplar, setKitaplar] = useState([]);
  const [arama, setArama] = useState('');

  useFocusEffect(
    useCallback(() => {
      const kitaplariYukle = async () => {
        try {
          const veri = await AsyncStorage.getItem('kitaplar');
          const liste = veri ? JSON.parse(veri) : [];
          setKitaplar(liste.reverse());
        } catch (error) {
          console.log('Kitapları çekme hatası:', error);
        }
      };

      kitaplariYukle();
    }, [])
  );

  const filtrelenmisKitaplar = kitaplar.filter((kitap) =>
    kitap.isim.toLowerCase().includes(arama.toLowerCase())
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.kitapBox}
      onPress={() => navigation.navigate('KitapDetay', { kitap: item })}
    >
      {item.kapak && <Image source={{ uri: item.kapak }} style={styles.kapak} />}
      <View style={styles.kitapBilgi}>
        <Text style={styles.kitapIsmi}>{item.isim}</Text>
        <Text>Yazar: {item.yazar}</Text>
        <Text>Tarih: {item.tarih}</Text>
        <Text>Açıklama: {item.yorum}</Text>
        <Text>{"⭐".repeat(item.puan)}{"☆".repeat(5 - item.puan)}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <ImageBackground
      source={require('../assets/cb.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <TextInput
          style={styles.araInput}
          placeholder="Kitap Ara"
          placeholderTextColor="#888"
          value={arama}
          onChangeText={setArama}
        />
        <FlatList
          data={filtrelenmisKitaplar}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.liste}
        />
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    padding: 16,
  },
  araInput: {
    backgroundColor: '#ffffff66',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  kitapBox: {
    backgroundColor: '#ffffff66',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
  },
  kitapBilgi: {
    flex: 1,
    marginLeft: 10,
  },
  kitapIsmi: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  kapak: {
    width: 80,
    height: 120,
    borderRadius: 8,
  },
  liste: {
    paddingBottom: 20,
  },
});
