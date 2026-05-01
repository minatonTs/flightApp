import React, { useState } from "react";
import { View, TextInput, Button } from "react-native";
import { searchFlights } from "../api/flightApi";

export default function SearchScreen() {
  const [origin, setOrigin] = useState("NRT");
  const [destination, setDestination] = useState("LAX");

  const handleSearch = async () => {
    const data = await searchFlights({
      origin,
      destination,
      date_from: "01/05/2026",
      date_to: "05/05/2026",
    });

    console.log("FLIGHTS:", data);
  };

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        value={origin}
        onChangeText={setOrigin}
        placeholder="Origen"
      />

      <TextInput
        value={destination}
        onChangeText={setDestination}
        placeholder="Destino"
      />

      <Button title="Buscar vuelos" onPress={handleSearch} />
    </View>
  );
}