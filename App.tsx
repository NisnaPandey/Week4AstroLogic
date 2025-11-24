import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={styles.safeContainer}>
      <View style={styles.navbar}>
        <Text style={styles.logo}>The AstroLogic</Text>
        <TouchableOpacity onPress={() => setMenuOpen(!menuOpen)} style={styles.hamburger}>
          <View style={styles.bar} />
          <View style={styles.bar} />
          <View style={styles.bar} />
        </TouchableOpacity>
      </View>

      {menuOpen && (
        <View style={styles.mobileMenu}>
          <TouchableOpacity onPress={() => setMenuOpen(false)}>
            <Text style={styles.menuItem}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMenuOpen(false)}>
            <Text style={styles.menuItem}>Numerology</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMenuOpen(false)}>
            <Text style={styles.menuItem}>Astrology</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setMenuOpen(false)}>
            <Text style={styles.menuItem}>About</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView style={styles.scrollView}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Unlock Your Cosmic Identity</Text>
          <Text style={styles.heroText}>
            Discover your destiny through the stars and numbers that define you.
          </Text>
        </View>

        <View style={styles.cards}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>✨ Your Life Path Number</Text>
            <Text style={styles.cardText}>
              Calculate your life path number and discover your core personality.
            </Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🌙 Zodiac Personality Traits</Text>
            <Text style={styles.cardText}>
              Explore the characteristics of your zodiac sign.
            </Text>
          </View>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>🔮 Personalized Astro Insights</Text>
            <Text style={styles.cardText}>
              Get guidance based on your astrological profile.
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2025 The AstroLogic</Text>
        </View>
      </ScrollView>
    </View>
  );
}

export default App;

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#0d0d24' },
  navbar: { height: 60, backgroundColor: '#0f0f28', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20 },
  logo: { color: '#c09bff', fontSize: 20, fontWeight: 'bold' },
  hamburger: { width: 30, height: 25, justifyContent: 'space-between' },
  bar: { height: 3, backgroundColor: '#fff', borderRadius: 2 },
  mobileMenu: { backgroundColor: '#191940', paddingVertical: 10, paddingHorizontal: 20 },
  menuItem: { color: 'white', fontWeight: 'bold', paddingVertical: 5 },
  scrollView: { flex: 1 },
  hero: { paddingTop: 20, paddingHorizontal: 20, alignItems: 'center' },
  heroTitle: { fontSize: 28, fontWeight: 'bold', color: '#c09bff', textAlign: 'center', marginBottom: 10 },
  heroText: { color: 'white', fontSize: 16, textAlign: 'center' },
  cards: { marginTop: 30, paddingHorizontal: 20, paddingBottom: 20 },
  card: { backgroundColor: 'rgba(255,255,255,0.08)', padding: 20, borderRadius: 15, marginBottom: 20 },
  cardTitle: { color: '#c09bff', fontWeight: 'bold', fontSize: 16, marginBottom: 8 },
  cardText: { color: 'white' },
  footer: { padding: 20, alignItems: 'center', marginTop: 20 },
  footerText: { color: 'rgba(255,255,255,0.7)' },
});