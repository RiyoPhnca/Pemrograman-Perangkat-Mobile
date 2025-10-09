import React, { useState } from "react";
import { View, Text, Button } from "react-native";

export default function App() {
    const [count, setCount] = useState(0); //state awal = 0

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text style={{ fontSize: 24 }}>Jumlah: {count}</Text>
            <Button title="Tambah" onPress={() => setCount(count + 1)} />
            <Button title="Reset" onPress={() => setCount(0)} />
        </View>
    );
}