// SHRANI KOT: screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ShieldCheck, Lock, User, ArrowRight } from 'lucide-react-native';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // HARDCODED LOGIN
    if (username.toLowerCase() === 'admin' && password === 'admin') {
      navigation.replace('Main'); // Gremo v aplikacijo, brez možnosti 'back'
    } else {
      Alert.alert('Napaka', 'Napačno uporabniško ime ali geslo! (Poskusi: admin / admin)');
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#051820', '#101015', '#000']} style={styles.background} />

      <View style={styles.logoContainer}>
        <View style={styles.iconCircle}>
           <ShieldCheck size={50} color="#00C8FF" />
        </View>
        <Text style={styles.title}>OFF/GRID</Text>
        <Text style={styles.subtitle}>Telemach | Damacia Tech</Text>
      </View>

      {/* LOGIN FORM */}
      <View style={styles.formContainer}>
        <Text style={styles.label}>Prijava v Moj Telemach</Text>
        
        {/* Username */}
        <View style={styles.inputBox}>
          <User color="#666" size={20} style={{marginRight: 10}} />
          <TextInput 
            style={styles.input}
            placeholder="E-mail ali uporabniško ime"
            placeholderTextColor="#666"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
        </View>

        {/* Password */}
        <View style={styles.inputBox}>
          <Lock color="#666" size={20} style={{marginRight: 10}} />
          <TextInput 
            style={styles.input}
            placeholder="Geslo"
            placeholderTextColor="#666"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.btnText}>PRIJAVA</Text>
          <ArrowRight color="white" size={20} style={{marginLeft: 10}} />
        </TouchableOpacity>

        <TouchableOpacity style={{marginTop: 20}}>
          <Text style={{color: '#00C8FF', fontSize: 12}}>Pozabljeno geslo?</Text>
        </TouchableOpacity>
      </View>
      
      <View style={{position: 'absolute', bottom: 30}}>
         <Text style={{color: '#444', fontSize: 10}}>Verzija 1.0.4 - Build 2026</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  background: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },

  logoContainer: { alignItems: 'center', marginBottom: 50 },
  iconCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(0, 200, 255, 0.1)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#00C8FF', marginBottom: 20 },
  title: { fontSize: 36, fontWeight: '900', color: 'white', letterSpacing: 3 },
  subtitle: { color: '#888', letterSpacing: 1, marginTop: 5 },

  formContainer: { width: '85%', backgroundColor: 'rgba(255,255,255,0.05)', padding: 25, borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', alignItems: 'center' },
  label: { color: 'white', alignSelf: 'flex-start', marginBottom: 20, fontWeight: 'bold', fontSize: 16 },

  inputBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#15151A', width: '100%', padding: 15, borderRadius: 12, marginBottom: 15, borderWidth: 1, borderColor: '#333' },
  input: { flex: 1, color: 'white', fontSize: 16 },

  loginBtn: { backgroundColor: '#00C8FF', width: '100%', padding: 15, borderRadius: 12, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 10, shadowColor: '#00C8FF', shadowOpacity: 0.4, shadowRadius: 10 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 }
});