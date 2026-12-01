import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { useState } from 'react';

const image = require("./assets/demidov.png");

export default function App() {
  const [clic, SetClic] = useState(false);
  
  const gestion = () => SetClic(!clic);

  return (
    <View style={styles.container}>
      <Text>{clic ? "Cliquer sur la photo pour ne pas voir mon nom" : "Cliquer sur la photo pour voir mon nom"}</Text>
      <TouchableOpacity onPress={gestion}>
        <Image source={image}/>
      </TouchableOpacity>
      <Text style={styles.nom}>{texteAffiche(clic)}</Text>
    </View>
  );
}

function texteAffiche(clic){
  if(clic)
    return "Ivan Demidov, #93";
  else
    return "";
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nom: {
    color:"red"
  },
});
