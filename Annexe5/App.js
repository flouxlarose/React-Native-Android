import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, Text, View, Alert, TextInput } from 'react-native';
import { liste } from './assets/libs/pm.js';
import { useState } from 'react';

export default function App() {
  	const [texteRecherche, setTextRecherche] = useState('');
	const [donnees, setDonnees] = useState(liste);

  	function recherche(text) {
		setTextRecherche(text);
		text = text.toLowerCase();
		if(text === ''){
			setDonnees(liste);
		}
		else{
			let filtrees = liste.filter(item => item.nom.toLowerCase().startsWith(text));
			setDonnees(filtrees)
		}
  	}

  	return (
		<View style={styles.item}>
			<TextInput placeholder='Rechercher' value={texteRecherche} onChangeText={(text) => recherche(text)}></TextInput>
			<FlatList ItemSeparatorComponent={<View style={styles.sep}/>} data={donnees} renderItem={({item, index}) => 
				<Pressable onPress={() => gestion({item})}>
					<View styles={ index === 0 ? styles.special : styles.item}>
						<Text style={styles.texteNom}>{item.nom}</Text>
						<Text style={styles.texteParti}>{item.parti}</Text>
					</View>
				</Pressable>} 
			/>
		</View>
  	);
}

function gestion ({item}){
  Alert.alert("message", item.parti);
}

const styles = StyleSheet.create({
  sep:{
    borderBottomWidth:2
  },
  texteNom:{
    fontSize:22,
    fontWeight:'bold'
  },
  texteParti:{
    fontSize:19,
    fontStyle:'italic'
  },
  item:{
    marginBottom:19,
    marginTop:19
  }
});
