// SHRANI KOT: screens/OnboardingScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from 'react-native';
import { ShieldCheck, Zap, Gift, ArrowRight, Users, Smartphone, Info } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  
  const handleStart = () => {
    // PREJ: navigation.replace('Main');
    // ZDAJ:
    navigation.replace('Login'); 
  };

  return (
    <View style={styles.container}>
      {/* Ozadje z Gradientom za premium izgled */}
      <LinearGradient
        colors={['#051820', '#101015', '#1A0520']}
        style={styles.background}
      />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.headerContainer}>
            <View style={styles.logoBadge}>
                <ShieldCheck color="#00C8FF" size={32} />
            </View>
            <Text style={styles.logo}>OFF/GRID</Text>
            <Text style={styles.subtitle}>Powered by Damacia Tech</Text>
        </View>

        <Text style={styles.sectionTitle}>KAKO DELUJE?</Text>

        {/* --- KARTICE Z NAVODILI --- */}
        
        {/* 1. FOCUS */}
        <View style={styles.card}>
            <View style={[styles.iconBox, {backgroundColor: 'rgba(0, 200, 255, 0.1)'}]}>
                <ShieldCheck color="#00C8FF" size={24} />
            </View>
            <View style={styles.cardText}>
                <Text style={styles.cardTitle}>1. Digitalni Odklop</Text>
                <Text style={styles.cardDesc}>
                    Obrni telefon na mizo ali ga pospravi v žep.
                    Senzorji samodejno zaznajo mir.
                </Text>
            </View>
        </View>

        {/* 2. SQUAD (Poudarjeno) */}
        <LinearGradient colors={['rgba(161, 0, 255, 0.1)', 'rgba(161, 0, 255, 0.05)']} style={styles.cardSquad}>
            <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 5}}>
                <Users color="#A100FF" size={24} style={{marginRight: 10}}/>
                <Text style={[styles.cardTitle, {color: '#A100FF'}]}>2. SQUAD Način (Viralno!)</Text>
            </View>
            <Text style={styles.cardDesc}>
                Druženje v živo? Aktiviraj Squad. Če vsi v skupini odložite telefone, 
                se točke množijo <Text style={{fontWeight: 'bold', color: 'white'}}>x2</Text>!
            </Text>
            <View style={styles.tag}><Text style={styles.tagText}>MULTIPLAYER</Text></View>
        </LinearGradient>

        {/* 3. COINS */}
        <View style={styles.card}>
            <View style={[styles.iconBox, {backgroundColor: 'rgba(255, 215, 0, 0.1)'}]}>
                <Zap color="#FFD700" size={24} />
            </View>
            <View style={styles.cardText}>
                <Text style={styles.cardTitle}>3. Zbiraj T-Coins</Text>
                <Text style={styles.cardDesc}>
                    Hoja (koraki) in čas brez telefona ti prinašata valuto.
                </Text>
            </View>
        </View>

        {/* 4. NAGRADE */}
        <View style={styles.card}>
            <View style={[styles.iconBox, {backgroundColor: 'rgba(230, 0, 126, 0.1)'}]}>
                <Gift color="#E6007E" size={24} />
            </View>
            <View style={styles.cardText}>
                <Text style={styles.cardTitle}>4. Zdrave Nagrade</Text>
                <Text style={styles.cardDesc}>
                    Unovči za fitnes opremo, smoothije ali popust na položnici.
                </Text>
            </View>
        </View>

        {/* OPOZORILO */}
        <View style={styles.infoBox}>
            <Info color="#666" size={16} style={{marginRight: 8}}/>
            <Text style={styles.infoText}>Sistem zaznava spanje. Limit je 17h/dan.</Text>
        </View>

        {/* --- QR PRENOS --- */}
        <View style={styles.qrSection}>
            <View style={styles.qrLeft}>
                <Text style={styles.qrTitle}>Prenesi App</Text>
                <Text style={styles.qrDesc}>Skeniraj za povezavo senzorjev na svojem telefonu.</Text>
            </View>
            <View style={styles.qrBox}>
                 {/* QR Koda za Expo Go */}
                <Image 
                    style={styles.qrImage}
                    source={{uri: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=DamaciaTechDemo'}}
                />
            </View>
        </View>

        <View style={{height: 100}} /> 
      </ScrollView>

      {/* FLOAT BUTTON */}
      <View style={styles.floatButtonContainer}>
        <TouchableOpacity style={styles.btn} onPress={handleStart}>
          <Text style={styles.btnText}>ZAŽENI DEMO</Text>
          <ArrowRight color="white" size={20} style={{marginLeft: 10}}/>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101015' },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  scrollContent: { paddingTop: 60, paddingHorizontal: 20 },
  
  headerContainer: { alignItems: 'center', marginBottom: 30 },
  logoBadge: { width: 60, height: 60, backgroundColor: 'rgba(0, 200, 255, 0.1)', borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 1, borderColor: '#00C8FF' },
  logo: { fontSize: 36, fontWeight: '900', color: 'white', letterSpacing: 2 },
  subtitle: { color: '#888', letterSpacing: 1, fontWeight: 'bold', fontSize: 12, marginTop: 5, textTransform: 'uppercase' },
  
  sectionTitle: { color: 'white', fontSize: 18, fontWeight: 'bold', marginBottom: 15, marginLeft: 5 },

  // STYLE ZA KARTICE
  card: { flexDirection: 'row', backgroundColor: '#1A1A22', borderRadius: 16, padding: 16, marginBottom: 12, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  cardSquad: { backgroundColor: '#2A1A35', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#A100FF' },
  
  iconBox: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardText: { flex: 1 },
  cardTitle: { color: 'white', fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardDesc: { color: '#AAA', fontSize: 12, lineHeight: 18 },
  
  tag: { position: 'absolute', top: 10, right: 10, backgroundColor: '#A100FF', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 8 },
  tagText: { color: 'white', fontSize: 8, fontWeight: 'bold' },

  infoBox: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginVertical: 10, opacity: 0.7 },
  infoText: { color: '#666', fontSize: 12 },

  // QR CODE STYLE
  qrSection: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 20, padding: 20, marginTop: 20, alignItems: 'center' },
  qrLeft: { flex: 1, paddingRight: 10 },
  qrTitle: { color: 'black', fontSize: 18, fontWeight: '900' },
  qrDesc: { color: '#444', fontSize: 12, marginTop: 5 },
  qrBox: { padding: 5, backgroundColor: 'white' },
  qrImage: { width: 80, height: 80 },

  // GUMB
  floatButtonContainer: { position: 'absolute', bottom: 30, width: '100%', alignItems: 'center' },
  btn: { backgroundColor: '#00C8FF', paddingVertical: 18, paddingHorizontal: 40, borderRadius: 40, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', shadowColor: '#00C8FF', shadowOpacity: 0.4, shadowRadius: 15, elevation: 10 },
  btnText: { color: 'white', fontSize: 16, fontWeight: '900', letterSpacing: 1 }
});