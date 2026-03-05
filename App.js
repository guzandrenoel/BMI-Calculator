import { useMemo, useState } from 'react';
import {StyleSheet, Text, TextInput, View, Pressable, Image, Alert,} from 'react-native';

const images = {
  underweight: require('./assets/underweight.png'),
  normal: require('./assets/normal.png'),
  overweight: require('./assets/overweight.png'),
  obese: require('./assets/obese.png'),
};

export default function App() {
  const [weight, setWeight] = useState(''); 
  const [height, setHeight] = useState(''); 
  const [bmi, setBmi] = useState(null); 

  const result = useMemo(() => {
    if (bmi === null) return null;

    if (bmi < 18.5) return { label: 'Underweight', key: 'underweight' };
    if (bmi <= 24.9) return { label: 'Normal weight', key: 'normal' };
    if (bmi <= 29.9) return { label: 'Overweight', key: 'overweight' };
    return { label: 'Obese', key: 'obese' };
  }, [bmi]);

  const calculate = () => {
    const w = Number(weight);
    const h = Number(height);

    if (!w || !h || Number.isNaN(w) || Number.isNaN(h) || h <= 0) {
      Alert.alert('Invalid input', 'Enter weight (kg) and height (m). Example: 70 and 1.75');
      return;
    }

    const computed = w / (h * h);
    setBmi(computed);
  };

  const reset = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          style={styles.input}
          value={weight}
          onChangeText={setWeight}
          keyboardType="decimal-pad"
        />

        <Text style={styles.label}>Height (m)</Text>
        <TextInput
          style={styles.input}
          value={height}
          onChangeText={setHeight}
          keyboardType="decimal-pad"
        />

        <View style={styles.row}>
          <Pressable style={styles.btn} onPress={calculate}>
            <Text style={styles.btnText}>Calculate</Text>
          </Pressable>

          <Pressable style={[styles.btn, styles.btnOutline]} onPress={reset}>
            <Text style={[styles.btnText, styles.btnOutlineText]}>Reset</Text>
          </Pressable>
        </View>
      </View>

      {bmi !== null && (
        <View style={styles.result}>
          <Text style={styles.bmiText}>BMI: {bmi.toFixed(1)}</Text>
          <Text style={styles.categoryText}>Category: {result.label}</Text>

          <Image
            source={images[result.key]}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', paddingTop: 60, paddingHorizontal: 20 },
  title: { fontSize: 26, fontWeight: '700', marginBottom: 16, textAlign: 'center' },

  card: { borderWidth: 1, borderColor: '#ddd', borderRadius: 12, padding: 16 },
  label: { fontWeight: '600', marginTop: 10, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#333', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 8 },

  row: { flexDirection: 'row', gap: 10, marginTop: 14 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 10, alignItems: 'center', backgroundColor: '#1e90ff' },
  btnText: { color: 'white', fontWeight: '700' },
  btnOutline: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#1e90ff' },
  btnOutlineText: { color: '#1e90ff' },

  result: { marginTop: 18, alignItems: 'center' },
  bmiText: { fontSize: 20, fontWeight: '700' },
  categoryText: { marginTop: 6, fontSize: 16, fontWeight: '600' },
  image: { width: '100%', height: 220, marginTop: 10 },
});


