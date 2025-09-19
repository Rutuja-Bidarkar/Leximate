import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Speech from 'expo-speech';

const SliderComp = require('react-native').Slider || (() => null);

const COLORS = [
  { name: 'Red', hex: '#E53935', objects: ['apple', 'fire truck', 'strawberry'] },
  { name: 'Blue', hex: '#1E88E5', objects: ['sky', 'ocean', 'blueberry'] },
  { name: 'Green', hex: '#43A047', objects: ['leaf', 'frog', 'grass'] },
  { name: 'Yellow', hex: '#FDD835', objects: ['sunflower', 'lemon', 'school bus'] },
  { name: 'Orange', hex: '#FB8C00', objects: ['orange', 'pumpkin', 'tiger'] },
  { name: 'Purple', hex: '#8E24AA', objects: ['grape', 'lavender', 'amethyst'] },
  { name: 'Pink', hex: '#EC407A', objects: ['flamingo', 'flower', 'candy'] },
  { name: 'Brown', hex: '#8D6E63', objects: ['tree bark', 'chocolate', 'bear'] },
  { name: 'Black', hex: '#212121', objects: ['panther', 'night', 'coal'] },
  { name: 'White', hex: '#FAFAFA', objects: ['cloud', 'snow', 'milk'] },
  { name: 'Gray', hex: '#9E9E9E', objects: ['elephant', 'stone', 'smoke'] },
];

const speak = (text) => {
  try {
    Speech.speak(text, { language: 'en', pitch: 1, rate: 0.9 });
  } catch (e) {}
};

const componentToHex = (c) => c.toString(16).padStart(2, '0');
const rgbToHex = (r, g, b) => `#${componentToHex(r)}${componentToHex(g)}${componentToHex(b)}`;

const getReadableTextColor = (hex) => {
  const h = hex.replace('#','');
  const r = parseInt(h.slice(0,2),16);
  const g = parseInt(h.slice(2,4),16);
  const b = parseInt(h.slice(4,6),16);
  const L = 0.2126*r + 0.7152*g + 0.0722*b;
  return L > 140 ? '#1A1A1A' : '#FFFFFF';
}

const ColorsScreen = () => {
  const [fontScale, setFontScale] = useState(1);
  const [bg, setBg] = useState('#F7FAFE');
  const [hc, setHc] = useState(false);
  const [r, setR] = useState(120);
  const [g, setG] = useState(120);
  const [b, setB] = useState(120);
  const mixed = useMemo(()=>rgbToHex(r,g,b),[r,g,b]);

  const base = 18 * fontScale;

  return (
    <LinearGradient colors={['#1a237e','#283593']} style={[styles.container, { backgroundColor: bg }]}
      accessible accessibilityLabel="Colors learning screen">
      <ScrollView contentContainerStyle={styles.content} scrollEnabled>
        <View style={styles.header}>
          <Text style={[styles.title,{ fontSize: Math.min(36, Math.max(22, base*1.6))}]}>Explore Colors</Text>
          <Text style={[styles.subtitle,{ fontSize: Math.min(22, Math.max(16, base))}]}>Tap a color to hear its name. Mix colors and play gentle games.</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Color Gallery</Text>
          <View style={styles.grid}>
            {COLORS.map(c=>{
              const txt = getReadableTextColor(c.hex);
              return (
                <TouchableOpacity key={c.name} style={[styles.card,{ backgroundColor:c.hex }]} onPress={()=>speak(c.name)}
                  accessibilityRole="button" accessibilityLabel={`Color ${c.name}`}>
                  <Text style={[styles.cardTitle,{ color: txt }]}>{c.name}</Text>
                  <Text style={[styles.cardObjects,{ color: txt }]}>{c.objects.join(', ')}</Text>
                </TouchableOpacity>
              )
            })}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Color Mixer</Text>
          <View style={[styles.mixed,{ backgroundColor: mixed }]} />
          <Text style={styles.mixedLabel}>{mixed.toUpperCase()} (RGB {r}, {g}, {b})</Text>
          <Text style={styles.sliderText}>R</Text>
          <SliderComp minimumValue={0} maximumValue={255} value={r} onValueChange={(v)=>setR(Math.round(v))} minimumTrackTintColor="#E53935" />
          <Text style={styles.sliderText}>G</Text>
          <SliderComp minimumValue={0} maximumValue={255} value={g} onValueChange={(v)=>setG(Math.round(v))} minimumTrackTintColor="#43A047" />
          <Text style={styles.sliderText}>B</Text>
          <SliderComp minimumValue={0} maximumValue={255} value={b} onValueChange={(v)=>setB(Math.round(v))} minimumTrackTintColor="#1E88E5" />
          <TouchableOpacity style={styles.sayBtn} onPress={()=>speak(`Color ${mixed}`)}>
            <Text style={styles.sayTxt}>🔊 Say Color</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customization</Text>
          <View style={styles.row}><Text style={styles.label}>High contrast</Text><Switch value={hc} onValueChange={setHc} /></View>
          <View style={styles.row}><Text style={styles.label}>Background</Text>
            <View style={styles.bgRow}>
              {['#F7FAFE','#F2F7F3','#FFF9F0'].map(c=> (
                <TouchableOpacity key={c} style={[styles.bgDot,{ backgroundColor:c, borderColor: bg===c?'#64ffda':'#ccc'}]} onPress={()=>setBg(c)} />
              ))}
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>© Leximate</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  header: { alignItems: 'center', marginBottom: 12 },
  title: { color: '#fff', fontWeight: 'bold', letterSpacing: 0.5 },
  subtitle: { color: '#e8eaf6', textAlign: 'center' },
  section: { marginTop: 18 },
  sectionTitle: { color: '#fff', fontWeight: 'bold', marginBottom: 8, fontSize: 22 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: { width: '48%', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.4)' },
  cardTitle: { fontSize: 20, fontWeight: 'bold' },
  cardObjects: { marginTop: 8 },
  mixed: { height: 120, borderRadius: 16, marginVertical: 12, borderWidth: 2, borderColor: 'rgba(255,255,255,0.5)' },
  mixedLabel: { color: '#fff', textAlign: 'center', marginBottom: 8 },
  sliderText: { color: '#e8eaf6', marginTop: 6 },
  sayBtn: { alignSelf: 'center', backgroundColor: '#64ffda', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 12, marginTop: 6 },
  sayTxt: { color: '#0a192f', fontWeight: 'bold' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 8 },
  label: { color: '#e8eaf6', width: 120 },
  bgRow: { flexDirection: 'row', gap: 10 },
  bgDot: { width: 28, height: 28, borderRadius: 14, borderWidth: 3 },
  footer: { marginTop: 24, alignItems: 'center' },
  footerText: { color: '#90a4ae' },
});

export default ColorsScreen;


