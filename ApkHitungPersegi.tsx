<<<<<<< HEAD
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
} from 'react-native';

const App = () => {
    const [sisi, setSisi] = useState('');
    const [luas, setLuas] = useState<number | null>(null);

    const hitungLuas = () => {
        Keyboard.dismiss();
        const nilaiSisi = parseFloat(sisi);
        if (!isNaN(nilaiSisi) && nilaiSisi > 0) {
            setLuas(nilaiSisi * nilaiSisi);
        } else {
            setLuas(null); // Reset hasil jika input tidak valid
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="light-content" backgroundColor="#1a237e" />

                <View style={styles.card}>
                    <Text style={styles.title}>📐 Kalkulator Persegi</Text>
                    <Text style={styles.label}>Masukkan panjang sisi (cm)</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Contoh: 5"
                        keyboardType="numeric"
                        value={sisi}
                        onChangeText={text => {
                            setSisi(text);
                            setLuas(null); // Hapus hasil lama saat input berubah
                        }}
                    />

                    <TouchableOpacity style={styles.button} onPress={hitungLuas}>
                        <Text style={styles.buttonText}>HITUNG LUAS</Text>
                    </TouchableOpacity>

                    {/* Menampilkan hasil perhitungan jika 'luas' tidak null */}
                    {luas !== null && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.resultLabel}>Hasilnya adalah:</Text>
                            <Text style={styles.resultValue}>{luas} cm²</Text>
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
        backgroundColor: '#1a237e', // Latar belakang biru gelap
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 25,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
        color: '#333',
    },
    label: {
        fontSize: 16,
        marginBottom: 10,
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
        backgroundColor: '#3949ab', // Warna tombol biru yang lebih cerah
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        elevation: 3,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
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
        fontSize: 48,
        fontWeight: 'bold',
        color: '#1a237e',
    },
});

=======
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
} from 'react-native';

const App = () => {
    const [sisi, setSisi] = useState('');
    const [luas, setLuas] = useState<number | null>(null);

    const hitungLuas = () => {
        Keyboard.dismiss();
        const nilaiSisi = parseFloat(sisi);
        if (!isNaN(nilaiSisi) && nilaiSisi > 0) {
            setLuas(nilaiSisi * nilaiSisi);
        } else {
            setLuas(null); // Reset hasil jika input tidak valid
        }
    };

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <SafeAreaView style={styles.container}>
                <StatusBar barStyle="light-content" backgroundColor="#1a237e" />

                <View style={styles.card}>
                    <Text style={styles.title}>📐 Kalkulator Persegi</Text>
                    <Text style={styles.label}>Masukkan panjang sisi (cm)</Text>

                    <TextInput
                        style={styles.input}
                        placeholder="Contoh: 5"
                        keyboardType="numeric"
                        value={sisi}
                        onChangeText={text => {
                            setSisi(text);
                            setLuas(null); // Hapus hasil lama saat input berubah
                        }}
                    />

                    <TouchableOpacity style={styles.button} onPress={hitungLuas}>
                        <Text style={styles.buttonText}>HITUNG LUAS</Text>
                    </TouchableOpacity>

                    {/* Menampilkan hasil perhitungan jika 'luas' tidak null */}
                    {luas !== null && (
                        <View style={styles.resultContainer}>
                            <Text style={styles.resultLabel}>Hasilnya adalah:</Text>
                            <Text style={styles.resultValue}>{luas} cm²</Text>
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
        backgroundColor: '#1a237e', // Latar belakang biru gelap
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        width: '85%',
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 25,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
        color: '#333',
    },
    label: {
        fontSize: 16,
        marginBottom: 10,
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
        backgroundColor: '#3949ab', // Warna tombol biru yang lebih cerah
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        elevation: 3,
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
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
        fontSize: 48,
        fontWeight: 'bold',
        color: '#1a237e',
    },
});

>>>>>>> e3db6d8088b04aadca0fbcfed0ffeeca5adea1c6
export default App;