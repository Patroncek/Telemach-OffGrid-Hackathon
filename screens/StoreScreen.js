// SHRANI KOT: screens/StoreScreen.js
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { ShoppingBag, Smartphone, Ticket, ChevronRight, Star, ExternalLink, Leaf, Dumbbell, Activity, Gamepad2, Users, Music } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function StoreScreen() {
  const openLink = (url) => Linking.openURL(url).catch(err => console.error(err));

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#101015', '#151520', '#000']} style={styles.background} />

      <View style={styles.headerRow}>
        <View>
          <Text style={styles.header}>UGODNOSTI</Text>
          <Text style={styles.subHeader}>Stanje: <Text style={{color:'#fff'}}>💎 42 TC</Text></Text>
        </View>
      </View>
      
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* HERO: TELEMACH */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>MOJ TELEMACH</Text>
          <TouchableOpacity 
            style={[styles.bigCard, {borderColor: '#00C8FF', shadowColor: '#00C8FF'}]}
            onPress={() => openLink('https://telemach.si/moj-telemach')}
          >
            <View style={[styles.iconCircle, {backgroundColor: 'rgba(0, 200, 255, 0.2)'}]}>
              <Smartphone color="#00C8FF" size={24} />
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Znižaj položnico (-5€)</Text>
              <Text style={styles.cardDesc}>Najbolj popularno.</Text>
            </View>
            <View style={styles.priceBadge}><Text style={styles.priceText}>500 TC</Text></View>
          </TouchableOpacity>
        </View>

        {/* SHOPPSTER */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>SHOPPSTER: HEALTHY LIFE</Text>
          <TouchableOpacity 
            style={[styles.bigCard, {borderColor: '#E6007E'}]}
            onPress={() => openLink('https://www.shoppster.si/kategorija/sport-in-prosti-cas/sportna-prehrana')}
          >
            <View style={[styles.iconCircle, {backgroundColor: 'rgba(230, 0, 126, 0.2)'}]}>
              <Leaf color="#E6007E" size={24} /> 
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle}>Športna Prehrana</Text>
              <Text style={styles.cardDesc}>Proteini in vitamini.</Text>
            </View>
             <View style={[styles.priceBadge, {backgroundColor:'#E6007E'}]}><Text style={styles.priceText}>150 TC</Text></View>
          </TouchableOpacity>

          <View style={styles.grid}>
             <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.shoppster.si')}>
                <Dumbbell size={24} color="#E6007E" style={{marginBottom:10}} />
                <Text style={styles.gridTitle}>Fitnes Oprema</Text>
                <Text style={styles.gridPrice}>200 TC</Text>
             </TouchableOpacity>
             <TouchableOpacity style={styles.gridCard} onPress={() => openLink('https://www.shoppster.si')}>
                <Activity size={24} color="#E6007E" style={{marginBottom:10}} />
                <Text style={styles.gridTitle}>Pametne Ure</Text>
                <Text style={styles.gridPrice}>300 TC</Text>
             </TouchableOpacity>
          </View>
        </View>

        {/* --- NOVO: DOŽIVETJA & ZABAVA --- */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>DOŽIVETJA & ZABAVA</Text>
          
          {/* Escape Room */}
          <TouchableOpacity style={styles.itemRow} onPress={() => openLink('https://escape-room.si/')}>
             <View style={[styles.miniIcon, {backgroundColor: 'rgba(255, 165, 0, 0.2)'}]}>
                <Gamepad2 color="#FFA500" size={18}/>
             </View>
             <View style={{flex:1}}>
                <Text style={styles.itemTitle}>Enigmarium Escape Room</Text>
                <Text style={styles.itemSub}>20% popust za ekipe (4-6 oseb)</Text>
             </View>
             <View style={styles.btnBuy}><Text style={styles.btnBuyText}>250 TC</Text></View>
          </TouchableOpacity>

          {/* Bowling */}
          <TouchableOpacity style={styles.itemRow} onPress={() => openLink('https://www.woop.fun/bowling/')}>
             <View style={[styles.miniIcon, {backgroundColor: 'rgba(161, 0, 255, 0.2)'}]}>
                <Users color="#A100FF" size={18}/>
             </View>
             <View style={{flex:1}}>
                <Text style={styles.itemTitle}>WOOP! Bowling</Text>
                <Text style={styles.itemSub}>1 ura bowlinga + pijača gratis</Text>
             </View>
             <View style={styles.btnBuy}><Text style={styles.btnBuyText}>200 TC</Text></View>
          </TouchableOpacity>

          {/* Paintball / Laser Tag */}
          <TouchableOpacity style={styles.itemRow} onPress={() => openLink('https://paintball-ljubljana.si/')}>
             <View style={[styles.miniIcon, {backgroundColor: 'rgba(0, 200, 255, 0.2)'}]}>
                <Activity color="#00C8FF" size={18}/>
             </View>
             <View style={{flex:1}}>
                <Text style={styles.itemTitle}>Paintball / Laser Tag</Text>
                <Text style={styles.itemSub}>50 kroglic gratis na osebo</Text>
             </View>
             <View style={styles.btnBuy}><Text style={styles.btnBuyText}>150 TC</Text></View>
          </TouchableOpacity>
          
          {/* Koncerti */}
          <TouchableOpacity style={styles.itemRow} onPress={() => openLink('https://www.eventim.si/')}>
             <View style={[styles.miniIcon, {backgroundColor: 'rgba(230, 0, 126, 0.2)'}]}>
                <Music color="#E6007E" size={18}/>
             </View>
             <View style={{flex:1}}>
                <Text style={styles.itemTitle}>Eventim Koncerti</Text>
                <Text style={styles.itemSub}>-10% na izbrane festivale</Text>
             </View>
             <View style={styles.btnBuy}><Text style={styles.btnBuyText}>300 TC</Text></View>
          </TouchableOpacity>

          {/* Kino */}
          <TouchableOpacity style={styles.itemRow} onPress={() => openLink('https://www.cineplexx.si/')}>
             <View style={[styles.miniIcon, {backgroundColor: 'rgba(255, 255, 255, 0.1)'}]}>
                <Ticket color="#FFF" size={18}/>
             </View>
             <View style={{flex:1}}>
                <Text style={styles.itemTitle}>Cineplexx Kino</Text>
                <Text style={styles.itemSub}>Brezplačna pokovka (Srednje)</Text>
             </View>
             <View style={styles.btnBuy}><Text style={styles.btnBuyText}>80 TC</Text></View>
          </TouchableOpacity>
          
        </View>
        
        <View style={{height: 50}}/>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101015', paddingTop: 60 },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  
  headerRow: { paddingHorizontal: 20, marginBottom: 20 },
  header: { fontSize: 32, fontWeight: '900', color: 'white', letterSpacing: 1 },
  subHeader: { color: '#666', marginTop: 5, fontWeight: 'bold' },
  
  scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },
  sectionContainer: { marginBottom: 30 },
  sectionTitle: { color: '#888', fontSize: 10, fontWeight: 'bold', letterSpacing: 1.5, marginBottom: 15 },
  
  // Big Cards
  bigCard: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 20, padding: 20, alignItems: 'center', borderWidth: 1, marginBottom: 15 },
  iconCircle: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  cardContent: { flex: 1 },
  cardTitle: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  cardDesc: { color: '#888', fontSize: 12, marginTop: 2 },
  
  priceBadge: { backgroundColor: '#00C8FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 10 },
  priceText: { color: 'white', fontWeight: 'bold', fontSize: 12 },

  // Grid
  grid: { flexDirection: 'row', justifyContent: 'space-between' },
  gridCard: { backgroundColor: 'rgba(255,255,255,0.05)', width: '48%', padding: 15, borderRadius: 15, alignItems: 'center', borderWidth: 1, borderColor: '#333' },
  gridTitle: { color: 'white', fontWeight: 'bold', marginBottom: 5 },
  gridPrice: { color: '#E6007E', fontWeight: 'bold' },

  // List Items
  itemRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, backgroundColor: 'rgba(255,255,255,0.03)', padding: 12, borderRadius: 15, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
  miniIcon: { width: 36, height: 36, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  itemTitle: { color: 'white', fontWeight: 'bold', fontSize: 14 },
  itemSub: { color: '#666', fontSize: 11 },
  btnBuy: { backgroundColor: '#222', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  btnBuyText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' }
});