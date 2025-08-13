import { View, Text, Image, StyleSheet, ScrollView, ImageBackground, TouchableOpacity } from 'react-native';

export default function KitapDetay({ route, navigation }) {
  const { kitap } = route.params;

  return (
    <ImageBackground
      source={require('../assets/ab.jpg')}
      style={styles.background}
      resizeMode="cover"
      blurRadius={3}
    >
      <ScrollView contentContainerStyle={styles.container}>
        {kitap.kapak && <Image source={{ uri: kitap.kapak }} style={styles.kapak} />}
        <Text style={styles.isim}>{kitap.isim}</Text>
        <Text style={styles.yazar}>Yazar: {kitap.yazar}</Text>
        <Text style={styles.tarih}>Tarih: {kitap.tarih}</Text>
        <Text style={styles.yorum}>{kitap.yorum}</Text>
        <Text style={styles.puan}>Puan: {kitap.puan} ⭐</Text>


        <TouchableOpacity
          style={styles.duzenleButon}
          onPress={() => navigation.navigate('KitapEkle', { duzenle: true, kitap })}
        >
          <Text style={styles.duzenleText}>Düzenle</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    padding: 50,
    alignItems: 'center',
  },
  kapak: {
    width: 200,
    height: 300,
    borderRadius: 12,
    marginBottom: 20,
  },
  isim: {
    color: 'white',
    fontSize: 25,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  yazar: {
    color: 'white',
    fontSize: 18,
    marginBottom: 6,
  },
  tarih: {
    color: 'white',
    fontSize: 16,
    marginBottom: 6,
  },
  yorum: {
    color: 'white',
    fontSize: 16,
    marginBottom: 12,
  },
  puan: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  duzenleButon: {
    marginTop: 40,
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  duzenleText: {
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
  },
});
