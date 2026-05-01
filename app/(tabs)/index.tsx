import React, { useState } from "react";
import { View, TextInput, Button, Text } from "react-native";
import { searchFlights } from "../../src/api/flightApi";

export default function HomeScreen() {
  const [origin, setOrigin] = useState("NRT");
  const [destination, setDestination] = useState("LAX");
  const [flights, setFlights] = useState<any[]>([]);

  const handleSearch = async () => {
    const data = await searchFlights({
      origin,
      destination,
      date_from: "01/05/2026",
      date_to: "05/05/2026",
    });

    console.log("FLIGHTS:", data);
    setFlights(data);
  };

  return (
    <View style={{ padding: 20, backgroundColor: "#fff", flex: 1 }}>

  <TextInput
    value={origin}
    onChangeText={setOrigin}
    placeholder="Origen"
    placeholderTextColor="#888"
    style={{
      color: "#000",
      borderBottomWidth: 1,
      marginBottom: 10
    }}
  />

  <TextInput
    value={destination}
    onChangeText={setDestination}
    placeholder="Destino"
    placeholderTextColor="#888"
    style={{
      color: "#000",
      borderBottomWidth: 1,
      marginBottom: 10
    }}
  />

  <Button title="Buscar vuelos" onPress={handleSearch} />

  <Text style={{ color: "#000", marginTop: 10 }}>
    Resultados: {flights.length}
  </Text>

  {flights.length > 0 ? (
    flights.map((f, i) => (
      <Text key={i} style={{ color: "#000" }}>
        ✈️ {f.airline || "N/A"} - ${f.price || "N/A"}
      </Text>
    ))
  ) : (
    <Text style={{ color: "#000" }}>No hay vuelos</Text>
  )}

</View>
  );
}