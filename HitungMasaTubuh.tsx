import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
    StyleSheet,
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Keyboard,
    TouchableWithoutFeedback,
    StatusBar,
    Alert,
} from 'react-native';

const App = () => {
    // State untuk menyimpan input berat, tinggi, dan hasil IMT
    const [berat, setBerat] = useState('');
    const [tinggi, setTinggi] = useState('');
    const [imt, setImt] = useState<number | null>(null);
    const [kategori, setKategori] = useState('');

    const hitungIMT = () => {
        // Menutup keyboard saat tombol ditekan
        Keyboard.dismiss();

        // Mengubah input string menjadi angka
        const beratKg = parseFloat(berat);
        const tinggiCm = parseFloat(tinggi);

        // Validasi input: pastikan bukan teks dan lebih dari 0
        if (isNaN(beratKg) || isNaN(tinggiCm) || beratKg <= 0 || tinggiCm <= 0) {
            Alert.alert("Input Tidak Valid", "Mohon masukkan berat dan tinggi badan yang benar.");
            setImt(null);
            setKategori('');
            return;
        }

        // Konversi tinggi dari cm ke meter
        const tinggiM = tinggiCm / 100;

        // Menghitung IMT dengan rumus: berat / (tinggi dalam meter * tinggi dalam meter)
        const hasilImt = beratKg / (tinggiM * tinggiM);
        setImt(hasilImt);

        // Menentukan kategori IMT
        if (hasilImt < 18.5) {
            setKategori('Berat Badan Kurang');
        } else if (hasilImt >= 18.5 && hasilImt <= 24.9) {
            setKategori('Berat Badan Ideal');
        } else if (hasilImt >= 25.0 && hasilImt <= 29.9) {
            setKategori('Berat Badan Berlebih');
        } else {
            setKategori('Obesitas');
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="light-content" backgroundColor="#0277bd" />

                <View style={styles.card}>
                    <Text style={styles.title}>💪 Kalkulator IMT</Text>
                    <Text style={styles.label}>Masukkan Berat Badan (kg)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Contoh: 65"
                        keyboardType="numeric"
                        value={berat}
                        onChangeText={setBerat}
                    />

                    <Text style={styles.label}>Masukkan Tinggi Badan (cm)</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="Contoh: 170"
                        keyboardType="numeric"
                        value={tinggi}
                        onChangeText={setTinggi}
                    />

                    <TouchableOpacity style={styles.button} onPress={hitungIMT}>
                        <Text style={styles.buttonText}>HITUNG IMT</Text>
                    </TouchableOpacity>

                    {/* Menampilkan hasil jika state 'imt' tidak null */}
                    {imt !== null && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.resultLabel}>Indeks Massa Tubuh Anda:</Text>
                            <Text style={styles.resultValue}>{imt.toFixed(1)}</Text>
                            <Text style={styles.resultCategory}>{kategori}</Text>
                        </View>
                    )}
                </View>
            </SafeAreaView>
        </TouchableWithoutFeedback>
    );
};

// --- STYLING ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0277bd', // Latar belakang biru
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 25,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
        color: '#333',
    },
    label: {
        fontSize: 16,
        marginBottom: 8,
        color: '#555',
    },
    input: {
        height: 50,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 10,
        marginBottom: 20,
        paddingHorizontal: 15,
        fontSize: 18,
        backgroundColor: '#f9f9f9',
    },
    button: {
        backgroundColor: '#039be5', // Warna tombol biru cerah
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        elevation: 3,
    },
    buttonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    resultContainer: {
        marginTop: 30,
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        paddingTop: 20,
    },
    resultLabel: {
        fontSize: 18,
        color: '#555',
    },
    resultValue: {
        fontSize: 52,
        fontWeight: 'bold',
        color: '#0277bd',
        marginVertical: 5,
    },
    resultCategory: {
        fontSize: 20,
        fontWeight: '600',
        color: '#333',
    },
});

export default App;