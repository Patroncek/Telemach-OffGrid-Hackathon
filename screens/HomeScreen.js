// SHRANI KOT: screens/HomeScreen.js
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Animated, Easing } from 'react-native';
import { Accelerometer, Pedometer } from 'expo-sensors';
import { Activity, ShieldCheck, Zap, Flame, Watch, Heart } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [coins, setCoins] = useState(42); 
  const [steps, setSteps] = useState(0); 
  const [sessionTime, setSessionTime] = useState(0);
  const [dailyFocusTime, setDailyFocusTime] = useState(0);
  const MAX_DAILY_SECONDS = 17 * 60 * 60; 
  
  // NOVA STANJA ZA URO
  const [watchConnected, setWatchConnected] = useState(false);
  const [heartRate, setHeartRate] = useState(0);

  const [demoMode, setDemoMode] = useState(Platform.OS === 'web');

  // ANIMACIJE
  const pulseAnim = useRef(new Animated.Value(1)).current; 
  const glowAnim = useRef(new Animated.Value(0)).current; 

  // --- SIMULACIJA SRČNEGA UTRIPA (Ko je ura povezana) ---
  useEffect(() => {
    let bpmInterval;
    if (watchConnected) {
      // Začnemo z realističnim utripom
      setHeartRate(72);
      bpmInterval = setInterval(() => {
        // Malo variacije (med 68 in 110)
        setHeartRate(prev => {
            const change = Math.floor(Math.random() * 5) - 2; // -2 do +2
            let newRate = prev + change;
            if (newRate < 60) newRate = 65;
            if (newRate > 120) newRate = 115;
            return newRate;
        });
      }, 2000);
    } else {
      setHeartRate(0);
    }
    return () => clearInterval(bpmInterval);
  }, [watchConnected]);

  // --- ANIMACIJA KROGA (NCS STYLE) ---
  useEffect(() => {
    if (isFocusMode) {
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(pulseAnim, { toValue: 1.15, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            Animated.timing(pulseAnim, { toValue: 1, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
          ]),
          Animated.sequence([
            Animated.timing(glowAnim, { toValue: 0.6, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
            Animated.timing(glowAnim, { toValue: 0.1, duration: 2000, easing: Easing.inOut(Easing.ease), useNativeDriver: true })
          ])
        ])
      ).start();
    } else {
      Animated.timing(pulseAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
      Animated.timing(glowAnim, { toValue: 0, duration: 500, useNativeDriver: true }).start();
    }
  }, [isFocusMode]);

  // --- SENZORJI ---
  useEffect(() => {
    if (Platform.OS === 'web') return;
    let accSub;
    let pedometerSub;
    const startSensors = async () => {
      try {
        const isAvailable = await Pedometer.isAvailableAsync();
        if (isAvailable) {
          pedometerSub = Pedometer.watchStepCount(result => {
            setSteps(prev => prev + result.steps);
          });
        }
        Accelerometer.setUpdateInterval(1000);
        accSub = Accelerometer.addListener(data => {
          const isFaceDown = data.z < -0.7; 
          const isPocket = data.y > 0.7; 
          if (isFaceDown || isPocket) setIsFocusMode(true);
          else setIsFocusMode(false);
        });
      } catch (err) { setDemoMode(true); }
    };
    startSensors();
    return () => { if (accSub) accSub.remove(); if (pedometerSub) pedometerSub.remove(); };
  }, []);

  // --- TIMER ---
  useEffect(() => {
    let interval;
    if (isFocusMode && dailyFocusTime < MAX_DAILY_SECONDS) {
      interval = setInterval(() => {
        setSessionTime(t => t + 1);
        setDailyFocusTime(d => d + 1);
        setSessionTime(currentSession => {
            if (currentSession > 0 && currentSession % 60 === 0) setCoins(c => c + 1);
            return currentSession;
        });
      }, 1000);
    } else { setSessionTime(0); }
    return () => clearInterval(interval);
  }, [isFocusMode, dailyFocusTime]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={isFocusMode ? ['#051015', '#000', '#001520'] : ['#101015', '#151520', '#000']}
        style={styles.background}
      />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.topRow}>
            <View style={styles.streakBadge}>
                <Flame color="#FF9500" size={16} fill="#FF9500" />
                <Text style={styles.streakText}>12 dni</Text>
            </View>
            <View style={styles.coinBadge}>
                <Text style={styles.coinText}>💎 {coins} TC</Text>
            </View>
        </View>

        {/* STATUS WATCH & MODE */}
        <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 5}}>
            {watchConnected && (
                <View style={styles.watchTag}>
                    <Watch size={10} color="#00FF94" style={{marginRight: 4}}/>
                    <Text style={{color:'#00FF94', fontSize: 10, fontWeight:'bold'}}>GARMIN PAIRED</Text>
                </View>
            )}
            <Text style={styles.statusText}>
            {dailyFocusTime >= MAX_DAILY_SECONDS 
                ? "DNEVNI LIMIT" 
                : isFocusMode ? "OFF/GRID ACTIVE" : "ONLINE MODE"}
            </Text>
        </View>
      </View>

      {/* --- GLAVNI KROG --- */}
      <View style={styles.circleContainer}>
        <Animated.View style={[
            styles.glowCircle, 
            { 
              transform: [{ scale: pulseAnim }], 
              opacity: glowAnim,
              backgroundColor: isFocusMode ? 'rgba(0, 200, 255, 0.2)' : 'transparent',
              borderColor: isFocusMode ? '#00C8FF' : 'transparent',
            } 
        ]} />

        <View style={[
            styles.circle, 
            { borderColor: isFocusMode ? '#00C8FF' : '#333' }
        ]}>
            {isFocusMode ? (
              <>
                <ShieldCheck size={60} color="#00C8FF" />
                <Text style={styles.timerText}>{formatTime(sessionTime)}</Text>
                <Text style={styles.subTimerText}>Trenutni Fokus</Text>
                
                {/* PRIKAZ SRČNEGA UTRIPA ČE JE URA POVEZANA */}
                {watchConnected ? (
                    <View style={styles.bpmContainer}>
                        <Heart size={14} color="#FF3B30" fill="#FF3B30" />
                        <Text style={styles.bpmText}> {heartRate} BPM</Text>
                    </View>
                ) : (
                    <Text style={styles.rateText}>Danes: {(dailyFocusTime / 60).toFixed(0)} min / 17h</Text>
                )}
              </>
            ) : (
              <>
                <Activity size={60} color="#444" />
                <Text style={styles.inactiveText}>Neaktivno</Text>
                <Text style={styles.hintText}>Obrni telefon za začetek</Text>
              </>
            )}
        </View>
      </View>

      {/* STATISTIKA */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>KORAKI</Text>
          <View style={{flexDirection: 'row', alignItems: 'center', marginTop: 8}}>
            <Zap size={24} color="#00C8FF" style={{marginRight: 5}}/>
            <Text style={styles.statValue}>{steps}</Text>
          </View>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>PRIHRANEK</Text>
          <View style={{marginTop: 8}}>
            <Text style={[styles.statValue, {color: '#00C8FF'}]}>€ {(coins * 0.01).toFixed(2)}</Text>
          </View>
        </View>
      </View>

      {/* DEMO KONTROLE */}
      {demoMode && (
        <View style={styles.demoControls}>
          <Text style={styles.demoTitle}>💻 DEMO & INTEGRACIJE</Text>
          <View style={styles.demoButtons}>
            <TouchableOpacity 
              style={[styles.btn, isFocusMode && styles.btnActive]}
              onPress={() => setIsFocusMode(!isFocusMode)}
            >
              <Text style={[styles.btnText, isFocusMode && {color: 'black'}]}>
                {isFocusMode ? "STOP" : "SIMULIRAJ ŽEP"}
              </Text>
            </TouchableOpacity>
            
            {/* NOV GUMB ZA URO */}
            <TouchableOpacity 
              style={[styles.btn, watchConnected && {backgroundColor: '#00FF94'}]}
              onPress={() => setWatchConnected(!watchConnected)}
            >
              <Text style={[styles.btnText, watchConnected && {color: 'black'}]}>
                 {watchConnected ? "URA: AKTIVNA" : "POVEŽI URO"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },

  header: { position: 'absolute', top: 50, width: '100%', alignItems: 'center', zIndex: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', width: '85%', marginBottom: 10 },
  
  streakBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(51, 26, 0, 0.6)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#FF9500' },
  streakText: { color: '#FF9500', fontWeight: 'bold', marginLeft: 5 },

  coinBadge: { backgroundColor: 'rgba(26, 26, 34, 0.8)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: '#00C8FF' },
  coinText: { color: 'white', fontWeight: 'bold' }, 
  
  statusText: { color: '#888', letterSpacing: 3, fontSize: 10, fontWeight: 'bold', marginLeft: 10 },
  watchTag: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(0, 255, 148, 0.1)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10, borderWidth: 1, borderColor: '#00FF94' },

  circleContainer: { alignItems: 'center', justifyContent: 'center', marginVertical: 40, width: 300, height: 300 },
  
  glowCircle: { position: 'absolute', width: 280, height: 280, borderRadius: 140, borderWidth: 1, zIndex: 1 },
  circle: { width: 280, height: 280, borderRadius: 140, borderWidth: 3, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.5, shadowRadius: 10 },

  timerText: { color: 'white', fontSize: 60, fontWeight: '200', marginTop: 10 },
  subTimerText: { color: '#00C8FF', fontSize: 14, letterSpacing: 1 },
  rateText: { color: '#666', fontSize: 10, marginTop: 5 },
  
  // BPM STYLE
  bpmContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: 'rgba(255, 59, 48, 0.1)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20 },
  bpmText: { color: '#FF3B30', fontWeight: 'bold', fontSize: 12 },

  inactiveText: { color: 'white', fontSize: 22, marginTop: 10, fontWeight: 'bold' },
  hintText: { color: '#666', fontSize: 12, marginTop: 5, textAlign: 'center', paddingHorizontal: 40 },

  statsRow: { flexDirection: 'row', width: '90%', justifyContent: 'space-between', marginTop: 20 },
  statBox: { backgroundColor: 'rgba(255, 255, 255, 0.05)', width: '48%', padding: 20, borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  statLabel: { color: '#888', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  statValue: { color: 'white', fontSize: 28, fontWeight: 'bold' },

  demoControls: { position: 'absolute', bottom: 30, width: '90%', backgroundColor: 'rgba(0,0,0,0.8)', padding: 15, borderRadius: 15, borderWidth: 1, borderColor: '#333' },
  demoTitle: { color: '#555', fontSize: 10, marginBottom: 10, textAlign: 'center' },
  demoButtons: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { backgroundColor: '#333', padding: 10, borderRadius: 8, width: '48%', alignItems: 'center' },
  btnActive: { backgroundColor: '#00C8FF' },
  btnText: { color: 'white', fontSize: 10, fontWeight: 'bold' }
});