import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

// Fake implementations simulating your old store.js context hooks
// Replace these imports with your actual API endpoint handlers later!
const getSession = () => null;
const login = (id, pw) => ({ ok: true, user: { role: 'student' } });
const register = (fields) => ({ ok: true });

export default function AuthScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('login');

  // Login form fields
  const [loginId, setLoginId] = useState('');
  const [loginPw, setLoginPw] = useState('');
  const [loginErr, setLoginErr] = useState('');

  // Registration form fields
  const [regId, setRegId] = useState('');
  const [regRank, setRegRank] = useState('Lt');
  const [regName, setRegName] = useState('');
  const [regDept, setRegDept] = useState('CSE');
  const [regBatch, setRegBatch] = useState('2023');
  const [regEmail, setRegEmail] = useState('');
  const [regStudentId, setRegStudentId] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPw, setRegPw] = useState('');
  const [regCpw, setRegCpw] = useState('');
  const [regMsg, setRegMsg] = useState({ type: '', text: '' });

  useEffect(() => {
    const user = getSession();
    if (user) redirectByRole(user.role);
  }, []);

  const redirectByRole = (role) => {
    // Navigates to appropriate screens if you are using React Navigation
    Alert.alert("Redirecting", `Moving to dashboard for role: ${role}`);
  };

  const handleLogin = () => {
    if (!loginId.trim() || !loginPw) {
      setLoginErr('Please fill in all fields.');
      return;
    }
    const res = login(loginId.trim(), loginPw);
    if (!res.ok) {
      setLoginErr(res.error);
      return;
    }
    setLoginErr('');
    redirectByRole(res.user.role);
  };

  const handleRegister = () => {
    const fields = {
      id: regId.trim(), name: regName.trim(), rank: regRank,
      dept: regDept, batch: regBatch.trim(), email: regEmail.trim(),
      studentId: regStudentId.trim(),phone: regPhone.trim(), password: regPw, confirmPassword: regCpw
    };

    if (!fields.id || !fields.name || !fields.password || !fields.confirmPassword) {
      setRegMsg({ type: 'error', text: 'Please fill out all marked (*) fields.' });
      return;
    }
    if (fields.password !== fields.confirmPassword) {
      setRegMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    const res = register(fields);
    if (!res.ok) {
      setRegMsg({ type: 'error', text: res.error });
      return;
    }

    setRegMsg({ type: 'success', text: '✓ Registration successful. Please sign in.' });
    setTimeout(() => {
      setActiveTab('login');
      setRegMsg({ type: '', text: '' });
    }, 1500);
  };

  const fillDemo = (id, pw) => {
    setLoginId(id);
    setLoginPw(pw);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <View style={styles.authCard}>
          
          {/* Emblem Header Block */}
          <View style={styles.authEmblem}>
            <View style={styles.emblemRing}>
              <Image 
                source={require('./assets/mist_emblem.png')} 
                style={styles.logoImage} 
                resizeMode="contain"
              />
            </View>
            <Text style={styles.authTitle}>Officers' Mess</Text>
            <Text style={styles.authSubtitle}>IN / OUT DIGITAL REGISTER · BANGLADESH</Text>
          </View>

          {/* Functional Navigation Tabs */}
          <View style={styles.authTabs}>
            <TouchableOpacity 
              style={[styles.authTab, activeTab === 'login' && styles.activeTab]}
              onPress={() => setActiveTab('login')}
            >
              <Text style={[styles.tabText, activeTab === 'login' && styles.activeTabText]}>SIGN IN</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.authTab, activeTab === 'register' && styles.activeTab]}
              onPress={() => setActiveTab('register')}
            >
              <Text style={[styles.tabText, activeTab === 'register' && styles.activeTabText]}>REGISTER</Text>
            </TouchableOpacity>
          </View>

          {/* ── INTERACTIVE PANELS ── */}
          {activeTab === 'login' ? (
            <View>
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Service Number / ID</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="e.g. SO001" 
                  placeholderTextColor="#666"
                  value={loginId}
                  onChangeText={setLoginId}
                  autoCapitalize="characters"
                />
              </View>
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Password</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="Password" 
                  placeholderTextColor="#666"
                  secureTextEntry
                  value={loginPw}
                  onChangeText={setLoginPw}
                />
              </View>

              {loginErr ? <Text style={styles.errorMsg}>{loginErr}</Text> : null}

              <TouchableOpacity style={styles.btnGold} onPress={handleLogin}>
                <Text style={styles.btnGoldText}>SIGN IN</Text>
              </TouchableOpacity>

              <View style={styles.dividerContainer}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or use demo account</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.demoGrid}>
                <TouchableOpacity style={styles.demoBtn} onPress={() => fillDemo('SO001', '1234')}>
                  <Text style={styles.demoBtnBold}>Lt Tanvir Ahmed</Text>
                  <Text style={styles.demoBtnSub}>Student Officer · CSE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.demoBtn} onPress={() => fillDemo('SO002', '1234')}>
                  <Text style={styles.demoBtnBold}>Lt Rafiq Hossain</Text>
                  <Text style={styles.demoBtnSub}>Student Officer · EEE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.demoBtn} onPress={() => fillDemo('GSO2_CSE', 'admin')}>
                  <Text style={styles.demoBtnBold}>Maj Imran Hossain</Text>
                  <Text style={styles.demoBtnSub}>GSO-2 Coordinator</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.demoBtn} onPress={() => fillDemo('DEPTHEAD', 'admin')}>
                  <Text style={styles.demoBtnBold}>Col Kabir Uddin</Text>
                  <Text style={styles.demoBtnSub}>Dept Head · CSE</Text>
                </TouchableOpacity>
              </View>
              <View style={styles.developerNote}>
                <Text style={styles.developerNoteText}>
                  Developed by <Text style={{ fontWeight: 'bold' }}>Lt Shovon</Text> and <Text style={{ fontWeight: 'bold' }}>Flg Offr Morshed</Text>.  
                </Text>
              </View>
            </View>
          ) : (
            <View>
              <View style={styles.formRow}>
                <View style={[styles.formGroup, { flex: 2, marginRight: 8 }]}>
                  <Text style={styles.formLabel}>Service Number *</Text>
                  <TextInput 
                    style={styles.formInput} 
                    placeholder="e.g. SO004" 
                    placeholderTextColor="#666"
                    value={regId}
                    onChangeText={setRegId}
                  />
                </View>
              </View>
              
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Rank</Text>
                  <View style={styles.pickerWrapper}>
                    <Picker
                      selectedValue={regRank}
                      onValueChange={(val) => setRegRank(val)}
                      dropdownIconColor="#cda250"
                      style={styles.picker}
                    >
                      <Picker.Item label="Lt" value="Lt" />
                      <Picker.Item label="Capt" value="Capt" />
                      <Picker.Item label="Maj" value="Maj" />
                      <Picker.Item label="Flg Offr" value="FlgOffr" />
                      <Picker.Item label="Flt Lt" value="FltLt" />

                    </Picker>
                  </View>
                </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Full Name *</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="e.g. Lt Rahul Ahmed" 
                  placeholderTextColor="#666"
                  value={regName}
                  onChangeText={setRegName}
                />
              </View>

              <View style={styles.formRow}>
                <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
                  <Text style={styles.formLabel}>Department</Text>
                  <View style={styles.pickerWrapper}>
                    <Picker
                      selectedValue={regDept}
                      onValueChange={(val) => setRegDept(val)}
                      dropdownIconColor="#cda250"
                      style={styles.picker}
                    >
                      <Picker.Item label="CSE" value="CSE" />
                      <Picker.Item label="EEE" value="EEE" />
                      <Picker.Item label="ME" value="ME" />
                    </Picker>
                  </View>
                </View>
                <View style={[styles.formGroup, { flex: 1 }]}>
                  <Text style={styles.formLabel}>Batch Year</Text>
                  <TextInput 
                    style={styles.formInput} 
                    placeholder="2022" 
                    placeholderTextColor="#666"
                    keyboardType="numeric"
                    value={regBatch}
                    onChangeText={setRegBatch}
                  />
                </View>
              </View>

              
              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Student ID</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="123456" 
                  placeholderTextColor="#666"
                  keyboardType="numeric"
                  value={regStudentId}
                  onChangeText={setRegStudentId}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Email</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="name@mist.ac.bd" 
                  placeholderTextColor="#666"
                  keyboardType="email-address"
                  value={regEmail}
                  onChangeText={setRegEmail}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Phone</Text>
                <TextInput 
                  style={styles.formInput} 
                  placeholder="017XXXXXXXX" 
                  placeholderTextColor="#666"
                  keyboardType="phone-pad"
                  value={regPhone}
                  onChangeText={setRegPhone}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Password *</Text>
                <TextInput 
                  style={styles.formInput} 
                  secureTextEntry 
                  value={regPw}
                  onChangeText={setRegPw}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.formLabel}>Confirm Password *</Text>
                <TextInput 
                  style={styles.formInput} 
                  secureTextEntry 
                  value={regCpw}
                  onChangeText={setRegCpw}
                />
              </View>

              {regMsg.text ? (
                <Text style={regMsg.type === 'error' ? styles.errorMsg : styles.successMsg}>
                  {regMsg.text}
                </Text>
              ) : null}

              <TouchableOpacity style={styles.btnGold} onPress={handleRegister}>
                <Text style={styles.btnGoldText}>REGISTER AS STUDENT OFFICER</Text>
              </TouchableOpacity>
            </View>
          )}

        </View>
      </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// Global stylesheet mapped from your layout.css and theme.css
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0d1117', // Dark military aesthetic canvas
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 16,
  },
  authCard: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 12,
    padding: 24,
    borderTopWidth: 4,
    borderTopColor: '#cda250', // Traditional programmatic gold trim accent
  },
  authEmblem: {
    alignItems: 'center',
    marginBottom: 24,
  },
  emblemRing: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 2,
    borderColor: '#cda250',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#21262d',
    marginBottom: 12,
  },
  logoImage: {
    width: 60,
    height: 60,
  },
  emblemText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#cda250',
  },
  developerNote: {
    marginTop: 20,
    padding: 12,
    backgroundColor: '#21262d',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
  },
  developerNoteText: {
    color: '#cda250',
    fontSize: 11,
    textAlign: 'center',
  },
  authTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#cda250',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  authSubtitle: {
    fontSize: 11,
    color: '#8b949e',
    marginTop: 4,
    textAlign: 'center',
  },
  authTabs: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 20,
  },
  authTab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  activeTab: {
    backgroundColor: '#cda250',
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#8b949e',
  },
  activeTabText: {
    color: '#0d1117',
  },
  formGroup: {
    marginBottom: 10,
  },
  formRow: {
    flexDirection: 'row',
  },
  formLabel: {
    fontSize: 14,
    color: '#c9d1d9',
    marginBottom: 6,
    fontWeight: '500',
  },
  formInput: {
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    paddingHorizontal: 18,
    paddingVertical: 15,
    color: '#c9d1d9',
    fontSize: 18,
  },
  pickerWrapper: {
    backgroundColor: '#0d1117',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    justifyContent: 'center',
  },
  picker: {
    color: '#c9d1d9',
    height: 50,
  },
  btnGold: {
    backgroundColor: '#cda250',
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  btnGoldText: {
    color: '#0d1117',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  errorMsg: {
    color: '#f85149',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  successMsg: {
    color: '#56d364',
    fontSize: 13,
    marginBottom: 12,
    textAlign: 'center',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#30363d',
  },
  dividerText: {
    fontSize: 12,
    color: '#8b949e',
    paddingHorizontal: 10,
  },
  demoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  demoBtn: {
    width: '48%',
    backgroundColor: '#21262d',
    borderWidth: 1,
    borderColor: '#30363d',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  demoBtnBold: {
    color: '#c9d1d9',
    fontSize: 12,
    fontWeight: 'bold',
  },
  demoBtnSub: {
    color: '#8b949e',
    fontSize: 11,
    marginTop: 2,
  },
});