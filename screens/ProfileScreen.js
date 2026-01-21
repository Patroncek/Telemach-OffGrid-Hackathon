// SHRANI KOT: screens/ProfileScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Smartphone, Wifi, Tv, TrendingUp, Watch, Activity, Link } from 'lucide-react-native';

export default function ProfileScreen() {
  
  const familyDevices = [
    { name: 'Očetov iPhone', status: 'Master', saving: '2.40', active: '3h 12m' },
    { name: 'Mamin Samsung', status: 'Linked', saving: '1.80', active: '2h 40m' },
    { name: 'Luka (Sin)', status: 'Linked', saving: '4.50', active: '5h 10m' },
  ];

  const totalSaving = 2.40 + 1.80 + 4.50; 

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#101015', '#151520', '#000']} style={styles.background} />

      <View style={styles.header}>
         <Text style={styles.title}>MOJ PAKET</Text>
         <Text style={styles.subtitle}>EON PREMIUM DRUŽINA</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* PRIHRANEK */}
        <View style={styles.masterCard}>
            <View style={styles.cardHeader}>
                <Text style={styles.cardLabel}>MESEČNI PRIHRANEK</Text>
                <TrendingUp color="#00C8FF" size={20} />
            </View>
            <Text style={styles.bigPrice}>- {totalSaving.toFixed(2)} €</Text>
            <Text style={styles.desc}>Zmanjšanje na naslednji položnici (03/2026)</Text>
            <View style={styles.progressBarBg}><View style={[styles.progressBarFill, {width: '65%'}]} /></View>
            <Text style={styles.limitText}>Limit: 15.00 € / mesec</Text>
        </View>

        {/* --- NOVO: ZDRUŽLJIVE NAPRAVE (EKOSISTEM) --- */}
        <Text style={styles.sectionTitle}>MOJ EKOSISTEM</Text>
        <View style={styles.ecosystemCard}>
            <View style={{flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', width: '100%'}}>
                {/* Garmin */}
                <View style={styles.ecoItem}>
                    <Watch color="#00C8FF" size={24} />
                    <Text style={styles.ecoText}>Garmin</Text>
                    <Text style={styles.statusOn}>● Povezano</Text>
                </View>
                {/* Apple Health */}
                <View style={[styles.ecoItem, {opacity: 0.5}]}>
                    <Activity color="white" size={24} />
                    <Text style={styles.ecoText}>Apple</Text>
                    <Text style={styles.statusOff}>Poveži</Text>
                </View>
                {/* Strava */}
                <View style={[styles.ecoItem, {opacity: 0.5}]}>
                    <Link color="#E6007E" size={24} />
                    <Text style={styles.ecoText}>Strava</Text>
                    <Text style={styles.statusOff}>Poveži</Text>
                </View>
            </View>
            <Text style={styles.ecoInfo}>Sinhronizacija podatkov poteka vsakih 15 minut.</Text>
        </View>

        {/* POVEZANI DRUŽINSKI ČLANI */}
        <Text style={styles.sectionTitle}>DRUŽINA</Text>
        {familyDevices.map((device, index) => (
            <View key={index} style={styles.deviceRow}>
                <View style={[styles.iconBox, {backgroundColor: index === 0 ? 'rgba(0,200,255,0.2)' : '#222'}]}>
                    <Smartphone size={20} color={index === 0 ? '#00C8FF' : '#888'} />
                </View>
                <View style={{flex: 1}}>
                    <Text style={styles.deviceName}>{device.name}</Text>
                    <Text style={styles.deviceStatus}>Fokus: {device.active}</Text>
                </View>
                <View style={styles.savingBadge}>
                    <Text style={styles.savingText}>- {device.saving} €</Text>
                </View>
            </View>
        ))}

        {/* STORITVE */}
        <Text style={styles.sectionTitle}>AKTIVNE STORITVE</Text>
        <View style={styles.servicesGrid}>
            <View style={styles.serviceCard}>
                <Wifi size={24} color="#A100FF" style={{marginBottom:10}}/>
                <Text style={styles.serviceTitle}>Internet</Text>
                <Text style={styles.serviceSub}>1 Gbit/s</Text>
            </View>
            <View style={styles.serviceCard}>
                <Tv size={24} color="#E6007E" style={{marginBottom:10}}/>
                <Text style={styles.serviceTitle}>EON TV</Text>
                <Text style={styles.serviceSub}>Full Paket</Text>
            </View>
            <View style={styles.serviceCard}>
                <Users size={24} color="#00C8FF" style={{marginBottom:10}}/>
                <Text style={styles.serviceTitle}>Mobilna</Text>
                <Text style={styles.serviceSub}>3 SIM</Text>
            </View>
        </View>

        <View style={{height: 50}}/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101015', paddingTop: 60 },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  
  header: { paddingHorizontal: 20, marginBottom: 20 },
  title: { fontSize: 32, fontWeight: '900', color: 'white', letterSpacing: 1 },
  subtitle: { color: '#00C8FF', marginTop: 5, fontWeight: 'bold', letterSpacing: 2 },

  scrollContent: { paddingHorizontal: 20 },

  masterCard: { backgroundColor: 'rgba(255,255,255,0.05)', padding: 25, borderRadius: 20, borderWidth: 1, borderColor: '#00C8FF', marginBottom: 30 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  cardLabel: { color: '#888', fontSize: 12, fontWeight: 'bold' },
  bigPrice: { color: '#00C8FF', fontSize: 42, fontWeight: '900' },
  desc: { color: '#666', fontSize: 12, marginBottom: 20 },
  
  progressBarBg: { height: 6, backgroundColor: '#333', borderRadius: 3, marginBottom: 8 },
  progressBarFill: { height: 6, backgroundColor: '#00C8FF', borderRadius: 3 },
  limitText: { color: '#444', fontSize: 10, textAlign: 'right' },

  sectionTitle: { color: '#666', fontSize: 12, fontWeight: 'bold', marginBottom: 15, letterSpacing: 1 },

  // ECOSYSTEM (NOVO)
  ecosystemCard: { backgroundColor: 'rgba(255,255,255,0.03)', padding: 20, borderRadius: 15, marginBottom: 20, borderWidth: 1, borderColor: '#333' },
  ecoItem: { alignItems: 'center' },
  ecoText: { color: 'white', fontSize: 12, marginTop: 5, fontWeight: 'bold' },
  statusOn: { color: '#00FF94', fontSize: 10, marginTop: 2 },
  statusOff: { color: '#666', fontSize: 10, marginTop: 2 },
  ecoInfo: { color: '#444', fontSize: 10, textAlign: 'center', marginTop: 15 },

  // DEVICES
  deviceRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1A1A22', padding: 15, borderRadius: 15, marginBottom: 10, borderWidth: 1, borderColor: '#333' },
  iconBox: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  deviceName: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  deviceStatus: { color: '#666', fontSize: 11, marginTop: 2 },
  savingBadge: { backgroundColor: 'rgba(0, 200, 255, 0.1)', paddingVertical: 5, paddingHorizontal: 10, borderRadius: 8 },
  savingText: { color: '#00C8FF', fontWeight: 'bold', fontSize: 12 },

  // SERVICES GRID
  servicesGrid: { flexDirection: 'row', justifyContent: 'space-between' },
  serviceCard: { width: '31%', backgroundColor: 'rgba(255,255,255,0.03)', padding: 15, borderRadius: 15, alignItems: 'center', borderWidth: 1, borderColor: '#222' },
  serviceTitle: { color: 'white', fontWeight: 'bold', fontSize: 12, marginBottom: 2 },
  serviceSub: { color: '#666', fontSize: 10 }
});