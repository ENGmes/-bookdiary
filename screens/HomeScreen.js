import React, { useState, useEffect } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View, Image, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation }) {
  const [sonKitaplar, setSonKitaplar] = useState([]);

  useEffect(() => {
    const kitaplariYukle = async () => {
      try {
        const veri = await AsyncStorage.getItem('kitaplar');
        const liste = veri ? JSON.parse(veri) : [];
        const son3 = liste.slice(-3).reverse();
        setSonKitaplar(son3);
      } catch (error) {
        console.log('Kitapları çekme hatası:', error);
      }
    };

    const unsubscribe = navigation.addListener('focus', kitaplariYukle);

    return unsubscribe;
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../assets/ab.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={[styles.title, { marginTop: 100 }]}>KİTAP GÜNLÜĞÜM</Text>
        <Image source={require('../assets/kglogo.png')}
          style={styles.logo} />

        <View style={styles.sonKitaplarContainer}>
          <Text style={styles.sonKitaplarBaslik}>Son Eklenen Kitaplar</Text>
          {sonKitaplar.length === 0 && <Text style={{ color: '#ffffff96' }}>Henüz kitap yok.</Text>}

          {sonKitaplar.map((kitap) => (
            <TouchableOpacity
              key={kitap.id}
              style={styles.kitapBox}
              onPress={() => navigation.navigate('KitapDetay', { kitap })}
            >
              {kitap.kapak && <Image source={{ uri: kitap.kapak }} style={styles.kapak} />}
              <View style={{ flex: 1, marginLeft: 10 }}>
                <Text style={styles.kitapIsmi}>{kitap.isim}</Text>
                <Text style={{ color: 'white' }}>{kitap.yazar}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={() => navigation.navigate('Kitaplar')}
          style={[styles.button, { marginTop: -20 }]}
        >
          <Text style={styles.buttonText}>Tüm Kitapları Görüntüle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('KitapEkle')}
          style={[styles.button, { marginTop: 50 }]}
        >
          <Text style={styles.buttonText}>Kitap Ekle</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 100,
    backgroundColor: 'transparent',
  },
  title: {
    fontWeight: 'bold',
    fontStyle: 'italic',
    fontSize: 50,
    color: 'rgba(255, 255, 255, 0.44)',
    marginBottom: 20,
    textAlign: 'center',
  },
  sonKitaplarContainer: {
    marginBottom: 20,
  },
  sonKitaplarBaslik: {
    marginTop: 20,
    fontSize: 22,
    fontWeight: 'bold',
    color: 'rgba(255, 255, 255, 0.44)',
    marginBottom: 5,
  },
  kitapBox: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  kapak: {
    width: 50,
    height: 70,
    borderRadius: 6,
  },
  kitapIsmi: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  button: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logo: {
    height: 250,
    width: 250,
    position: "absolute",
    top: 30,
    left: 80,
    opacity: 0.60,
  },
});
