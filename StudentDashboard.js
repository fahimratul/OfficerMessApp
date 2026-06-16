import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Modal,
  TouchableWithoutFeedback
} from 'react-native';

export default function StudentDashboard({ navigation }) {
  // State to manage drop-down menu visibility
  const [menuVisible, setMenuVisible] = useState(false);

  const [user] = useState({
    id: 'SO001',
    name: 'Lt Tanvir Ahmed',
    role: 'student'
  });

  // Keep your existing requests data array here...
  const [requests] = useState([
    { id: 1, date: '2026-06-16', status: 'pending', cause: 'Research work at CSE Lab after hours', outTime: '1800', expectedReturn: '2330' },
    { id: 2, date: '2026-06-14', status: 'approved', cause: 'Family dinner in Dhaka Cantonment', outTime: '1700', expectedReturn: '2200' }
  ]);

  // Keep your metrics calculation logic...
  const totalRequests = requests.length;
  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const approvedCount = requests.filter(r => r.status === 'approved').length;
  const todayCount = requests.filter(r => r.date === '2026-06-16').length;
  const lastRequest = requests[0];

  const getFormattedDate = () => {
    return new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case 'approved': return { color: '#56d364', text: 'APPROVED', bg: '#1f2c20' };
      case 'pending': return { color: '#e3b341', text: 'PENDING', bg: '#2d2514' };
      default: return { color: '#f85149', text: 'DENIED', bg: '#2c191a' };
    }
  };

  const handleNavigation = (routeName) => {
    setMenuVisible(false); // Close menu
    if (routeName === 'Auth') {
      navigation.reset({ index: 0, routes: [{ name: 'Auth' }] });
    } else {
      navigation.navigate(routeName);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0d1117" />
      
      {/* ── TOP NAV BAR WITH DROP-DOWN TRIGGER ── */}
      <View style={styles.topbar}>
        <TouchableOpacity style={styles.menuTrigger} onPress={() => setMenuVisible(true)}>
          <Text style={styles.topbarBrand}>  ≡  Menu   </Text>
        </TouchableOpacity>

      </View>

      {/* ── DROP-DOWN MENU MODAL OVERLAY ── */}
      <Modal
        visible={menuVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
          <View style={styles.modalOverlay}>
            <View style={styles.dropdownMenu}>
              <Text style={styles.menuHeader}>Menu</Text>
              
              <TouchableOpacity style={styles.menuItem} onPress={() => setMenuVisible(false)}>
                <Text style={[styles.menuItemText, { color: '#cda250' }]}>⊞ Dashboard</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigation('StudentProfile')}>
                <Text style={styles.menuItemText}>◉ My Profile</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigation('HistoryDashboard')}>
                <Text style={styles.menuItemText}>≡ Request History</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.menuItem} onPress={() => handleNavigation('NewRequest')}>
                <Text style={styles.menuItemText}>↑ New Request</Text>
              </TouchableOpacity>
                    
              <TouchableOpacity style={styles.signOutBtn} onPress={() => handleNavigation('Auth')}>
                <Text style={styles.signOutText}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </Modal>

      {/* ── REST OF YOUR DASHBOARD BODY ── */}
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Dashboard</Text>
          <Text style={styles.pageSub}>Welcome back, {user.name}</Text>
          <Text style={styles.dateText}>{getFormattedDate()}</Text>
        </View>

        {/* Metrics Grid */}
        <View style={styles.metricGrid}>
          <View style={styles.metricCard}><Text style={[styles.metricVal, { color: '#c9d1d9' }]}>{totalRequests}</Text><Text style={styles.metricLabel}>Total Requests</Text></View>
          <View style={styles.metricCard}><Text style={[styles.metricVal, { color: '#e3b341' }]}>{pendingCount}</Text><Text style={styles.metricLabel}>Pending</Text></View>
          <View style={styles.metricCard}><Text style={[styles.metricVal, { color: '#56d364' }]}>{approvedCount}</Text><Text style={styles.metricLabel}>Approved</Text></View>
          <View style={styles.metricCard}><Text style={[styles.metricVal, { color: '#58a6ff' }]}>{todayCount}</Text><Text style={styles.metricLabel}>Today</Text></View>
        </View>

        <View style={styles.twoColRow}>
          <View style={styles.quickReqCard}>
            <Text style={styles.cardTitle}>⊕ <Text style={styles.accentText}>Quick Request</Text></Text>
            <Text style={styles.quickReqPara}>Need to stay out past 2200 hrs? Submit a late-return request to your GSO-2 for approval before departure.</Text>
            <TouchableOpacity style={styles.btnGold} onPress={() => handleNavigation('NewRequest')}>
              <Text style={styles.btnGoldText}>NEW OUT-OF-MESS REQUEST</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>⊙ <Text style={styles.accentText}>Last Request</Text></Text>
            {lastRequest ? (
              <View style={{ marginTop: 6 }}>
                <Text style={styles.lastReqDate}>{lastRequest.date}</Text>
                <View style={[styles.badge, { backgroundColor: getStatusStyle(lastRequest.status).bg }]}>
                  <Text style={[styles.badgeText, { color: getStatusStyle(lastRequest.status).color }]}>{getStatusStyle(lastRequest.status).text}</Text>
                </View>
                <Text style={styles.lastReqCause} numberOfLines={2}>{lastRequest.cause}</Text>
                <Text style={styles.lastReqMeta}>Return by: {lastRequest.expectedReturn} hrs</Text>
              </View>
            ) : <Text style={styles.emptyText}>No requests yet</Text>}
          </View>
        </View>

        {/* Recent Activity Timeline */}
        <View style={[styles.card, { marginTop: 16 }]}>
          <View style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <TouchableOpacity onPress={() => handleNavigation('HistoryDashboard')}>
              <Text style={styles.viewAllText}>View All →</Text>
            </TouchableOpacity>
          </View>

          {requests.slice(0, 3).map((item) => (
            <View key={item.id} style={styles.tlItem}>
              <View style={styles.tlDotWrap}>
                <View style={[styles.tlDot, { backgroundColor: getStatusStyle(item.status).color }]} />
                <View style={styles.tlLine} />
              </View>
              <View style={styles.tlBody}>
                <View style={styles.tlHeaderRow}>
                  <Text style={styles.tlTitle}>{item.date}</Text>
                  <View style={[styles.badge, { backgroundColor: getStatusStyle(item.status).bg, paddingVertical: 2, paddingHorizontal: 6 }]}><Text style={[styles.badgeText, { color: getStatusStyle(item.status).color, fontSize: 10 }]}>{getStatusStyle(item.status).text}</Text></View>
                </View>
                <Text style={styles.tlMeta}>Out: {item.outTime} hrs · Return by: {item.expectedReturn} hrs</Text>
                <Text style={styles.tlDesc} numberOfLines={1}>{item.cause}</Text>
              </View>
            </View>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0d1117' },
  topbar: { height: 56, backgroundColor: '#161b22', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, borderBottomWidth: 1, borderColor: '#30363d', justifyContent: 'space-between', zIndex: 10 },
  menuTrigger: { paddingVertical: 8 },
  topbarBrand: { color: '#cda250', fontWeight: 'bold', fontSize: 16 },
  signOutBtn: { backgroundColor: '#2c191a', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 4, borderWidth: 1, borderColor: '#f85149' },
  signOutText: { color: '#f85149', fontSize: 12, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' },
  dropdownMenu: { position: 'absolute', top: 56, left: 16, width: 200, backgroundColor: '#161b22', borderRadius: 8, borderWidth: 1, borderColor: '#30363d', paddingVertical: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  menuHeader: { color: '#8b949e', fontSize: 11, fontWeight: 'bold', textTransform: 'uppercase', paddingHorizontal: 16, paddingVertical: 4, letterSpacing: 0.5 },
  menuItem: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#21262d' },
  menuItemText: { color: '#c9d1d9', fontSize: 14, fontWeight: '500' },
  scrollContainer: { padding: 16 },
  pageHeader: { marginBottom: 20 },
  pageTitle: { fontSize: 24, fontWeight: 'bold', color: '#cda250' },
  pageSub: { fontSize: 15, color: '#c9d1d9', marginTop: 4, fontWeight: '500' },
  dateText: { fontSize: 12, color: '#8b949e', marginTop: 2 },
  metricGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 16 },
  metricCard: { width: '48%', backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 8, padding: 16, marginBottom: 12, alignItems: 'center' },
  metricVal: { fontSize: 22, fontWeight: 'bold' },
  metricLabel: { fontSize: 12, color: '#8b949e', marginTop: 4 },
  twoColRow: { gap: 16 },
  card: { backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 8, padding: 16 },
  quickReqCard: { backgroundColor: '#1f242c', borderWidth: 1, borderColor: '#38444d', borderRadius: 8, padding: 16 },
  cardTitle: { fontSize: 14, fontWeight: 'bold', color: '#8b949e', textTransform: 'uppercase', letterSpacing: 0.5 },
  accentText: { color: '#cda250' },
  quickReqPara: { color: '#8b949e', fontSize: 13, lineHeight: 18, marginVertical: 12 },
  btnGold: { backgroundColor: '#cda250', borderRadius: 6, paddingVertical: 10, alignItems: 'center' },
  btnGoldText: { color: '#0d1117', fontSize: 12, fontWeight: 'bold' },
  emptyText: { color: '#8b949e', fontSize: 13, textAlign: 'center', marginVertical: 12 },
  lastReqDate: { fontSize: 13, color: '#c9d1d9', fontWeight: '500' },
  lastReqCause: { color: '#8b949e', fontSize: 12, marginTop: 8, lineHeight: 16 },
  lastReqMeta: { color: '#8b949e', fontSize: 11, marginTop: 4, fontWeight: '500' },
  badge: { alignSelf: 'flex-start', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 4, marginTop: 6 },
  badgeText: { fontSize: 11, fontWeight: 'bold', letterSpacing: 0.5 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#c9d1d9' },
  viewAllText: { color: '#cda250', fontSize: 12 },
  tlItem: { flexDirection: 'row', minHeight: 70 },
  tlDotWrap: { alignItems: 'center', marginRight: 12, width: 16 },
  tlDot: { width: 10, height: 10, borderRadius: 5, marginTop: 6 },
  tlLine: { flex: 1, width: 2, backgroundColor: '#30363d', marginVertical: 4 },
  tlBody: { flex: 1, paddingBottom: 16 },
  tlHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tlTitle: { fontSize: 13, fontWeight: 'bold', color: '#c9d1d9' },
  tlMeta: { fontSize: 11, color: '#8b949e', marginTop: 2 },
  tlDesc: { fontSize: 12, color: '#8b949e', marginTop: 4 }
});