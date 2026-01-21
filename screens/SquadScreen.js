// SHRANI KOT: screens/SquadScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Users, Wifi, Share2 } from 'lucide-react-native';

export default function SquadScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [squadConnected, setSquadConnected] = useState(false);

  const handleConnect = () => {
    setIsScanning(true);
    setTimeout(() => { setIsScanning(false); setSquadConnected(true); }, 2000);
  };

  return (
    <View style={styles.container}>
       <LinearGradient colors={['#1a0520', '#101015', '#000']} style={styles.background} />
      
      <View style={styles.header}>
         <Text style={styles.title}>SQUAD ZONE</Text>
         <Text style={styles.subtitle}>Poveži se in podvoji točke</Text>
      </View>
      
      {!squadConnected ? (
        <View style={styles.center}>
          {/* RADAR EFEKT */}
          <View style={[styles.radarCircle, isScanning && styles.radarScanning]}>
             <View style={styles.radarInner}>
                <Wifi size={60} color={isScanning ? "#A100FF" : "#666"} />
             </View>
          </View>
          
          <Text style={styles.status}>
            {isScanning ? "Skeniram okolico..." : "Dotakni se s telefoni (NFC)"}
          </Text>
          
          <TouchableOpacity style={styles.bigBtn} onPress={handleConnect}>
            <Text style={styles.btnText}>ZAŽENI POVEZAVO</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.center}>
          <View style={styles.successIcon}>
             <Users size={60} color="white" />
          </View>
          <Text style={styles.successTitle}>SQUAD AKTIVIRAN</Text>
          
          <View style={styles.glassCard}>
            <Text style={styles.cardInfo}>Člani: <Text style={{color:'white'}}>3/4</Text></Text>
            <Text style={styles.cardInfo}>Bonus: <Text style={{color:'#00C8FF', fontWeight:'bold'}}>2x Multiplier</Text></Text>
          </View>

          <Text style={styles.description}>
            Vsi člani morajo odložiti telefone, da se aktivira skupinski bonus.
          </Text>

          <TouchableOpacity 
            style={[styles.smallBtn, {backgroundColor: '#333', marginTop: 30}]} 
            onPress={() => setSquadConnected(false)}
          >
            <Text style={styles.smallBtnText}>ZAPUSTI SKUPINO</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 60 },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
  
  header: { alignItems: 'center', marginBottom: 40 },
  title: { fontSize: 28, fontWeight: '900', color: 'white', letterSpacing: 2 },
  subtitle: { color: '#A100FF', fontSize: 12, letterSpacing: 1, fontWeight: 'bold' },

  center: { flex: 1, justifyContent: 'center', alignItems: 'center', width: '100%' },
  
  radarCircle: { width: 200, height: 200, borderRadius: 100, borderWidth: 1, borderColor: '#333', justifyContent: 'center', alignItems: 'center', marginBottom: 30 },
  radarInner: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(161, 0, 255, 0.1)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#A100FF' },
  radarScanning: { borderColor: '#A100FF', backgroundColor: 'rgba(161, 0, 255, 0.05)' },
  
  status: { color: '#888', textAlign: 'center', marginBottom: 30, letterSpacing: 1 },
  
  bigBtn: { backgroundColor: '#A100FF', paddingVertical: 20, paddingHorizontal: 50, borderRadius: 50, shadowColor: '#A100FF', shadowOpacity: 0.5, shadowRadius: 20 },
  btnText: { fontWeight: '900', color: 'white', letterSpacing: 1 },
  
  successIcon: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#00C8FF', justifyContent: 'center', alignItems: 'center', marginBottom: 20, shadowColor: '#00C8FF', shadowRadius: 20 },
  successTitle: { color: 'white', fontSize: 24, fontWeight: 'bold', letterSpacing: 1, marginBottom: 20 },
  
  glassCard: { backgroundColor: 'rgba(255,255,255,0.05)', padding: 20, borderRadius: 15, width: '80%', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginBottom: 20 },
  cardInfo: { color: '#AAA', fontSize: 16, marginBottom: 5, textAlign: 'center' },
  description: { color: '#666', textAlign: 'center', width: '70%', lineHeight: 20 },

  smallBtn: { padding: 15, borderRadius: 30 },
  smallBtnText: { color: 'white', fontWeight: 'bold' }
});