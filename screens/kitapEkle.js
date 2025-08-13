import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  Image, Alert, ImageBackground, ScrollView
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { FontAwesome } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';


export default function KitapEkle({ navigation, route }) {
  const [kitapAdi, setKitapAdi] = useState('');
  const [yazarAdi, setYazarAdi] = useState('');
  const [aciklama, setAciklama] = useState('');
  const [tarih, setTarih] = useState('');
  const [puan, setPuan] = useState(0);
  const [resimUri, setResimUri] = useState(null);

  useEffect(() => {
    if (route.params?.duzenle && route.params?.kitap) {
      const kitap = route.params.kitap;
      setKitapAdi(kitap.isim);
      setYazarAdi(kitap.yazar);
      setAciklama(kitap.yorum);
      setTarih(kitap.tarih);
      setPuan(kitap.puan);
      setResimUri(kitap.kapak);
    }
  }, [route.params]);


  const fotoSec = async () => {
    const izin = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!izin.granted) {
      Alert.alert('İzin Gerekli', 'Fotoğraf seçmek için izin vermeniz gerekiyor.');
      return;
    }

    const sonuc = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.5,
    });

    if (!sonuc.canceled && sonuc.assets && sonuc.assets.length > 0) {
      setResimUri(sonuc.assets[0].uri);
    }


    if (!sonuc.cancelled && sonuc.assets?.[0]?.uri) {
      setResimUri(sonuc.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!kitapAdi || !yazarAdi) {
      Alert.alert('Hata', 'Lütfen kitap adı ve yazar adını girin.');
      return;
    }

    const yeniKitap = {
      id: route.params?.duzenle ? route.params.kitap.id : Date.now().toString(),
      isim: kitapAdi,
      yazar: yazarAdi,
      yorum: aciklama,
      tarih: tarih,
      puan: puan,
      kapak: resimUri || null,
    };

    try {
      const mevcutVeri = await AsyncStorage.getItem('kitaplar');
      let kitapListesi = mevcutVeri ? JSON.parse(mevcutVeri) : [];

      if (route.params?.duzenle) {
        kitapListesi = kitapListesi.filter(k => k.id !== route.params.kitap.id);
      }

      kitapListesi.push(yeniKitap);
      await AsyncStorage.setItem('kitaplar', JSON.stringify(kitapListesi));

      Alert.alert('Başarılı', route.params?.duzenle ? 'Kitap güncellendi.' : 'Kitap kaydedildi.');
      navigation.goBack();
    } catch (error) {
      console.log('Kaydetme hatası:', error);
      Alert.alert('Hata', 'Veri kaydedilemedi.');
    }
  };


  return (
    <ImageBackground source={require('../assets/cf.jpg')} style={styles.background}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Kitap Ekle</Text>

        <TouchableOpacity style={styles.imageBox} onPress={fotoSec}>
          {resimUri ? (
            <Image source={{ uri: resimUri }} style={{ width: '100%', height: '100%', borderRadius: 16 }} />
          ) : (
            <>
              <FontAwesome name="plus" size={40} color="#555" />
              <Text style={{ color: 'white' }}>Fotoğraf seç</Text>
            </>
          )}
        </TouchableOpacity>

        <TextInput placeholder="Kitap ismi" value={kitapAdi} onChangeText={setKitapAdi} style={styles.input} />
        <TextInput placeholder="Yazar ismi" value={yazarAdi} onChangeText={setYazarAdi} style={styles.input} />
        <TextInput
          placeholder="Açıklama – Yorum"
          value={aciklama}
          onChangeText={setAciklama}
          multiline
          style={[styles.input, { height: 80 }]}
        />
        <TextInput placeholder="Tarih seç" value={tarih} onChangeText={setTarih} style={styles.input} />

        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((item) => (
            <TouchableOpacity key={item} onPress={() => setPuan(item)}>
              <FontAwesome name={item <= puan ? 'star' : 'star-o'} size={30} color="gold" />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
            <Text>İptal</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.button}
            onPress={async () => {
              if (route.params?.duzenle) {
                try {
                  const mevcutVeri = await AsyncStorage.getItem('kitaplar');
                  let kitapListesi = mevcutVeri ? JSON.parse(mevcutVeri) : [];
                  kitapListesi = kitapListesi.filter(k => k.id !== route.params.kitap.id);
                  await AsyncStorage.setItem('kitaplar', JSON.stringify(kitapListesi));
                  Alert.alert('Silindi', 'Kitap silindi.');
                  navigation.goBack();
                } catch (error) {
                  console.log('Silme hatası:', error);
                  Alert.alert('Hata', 'Kitap silinemedi.');
                }
              } else {
                Alert.alert('Uyarı', 'Sadece düzenleme modunda silme yapılabilir.');
              }
            }}
          >
            <Text>Sil</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleSave}><Text>Kaydet</Text></TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { padding: 20 },
  title: {
    fontSize: 28,
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
  },
  imageBox: {
    width: '40%',
    alignSelf: 'center',
    height: 200,
    backgroundColor: '#ffffffa0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    overflow: 'hidden',
  },
  input: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});
