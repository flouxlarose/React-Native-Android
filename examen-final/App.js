import { StatusBar } from 'expo-status-bar';
import { FlatList, Pressable, StyleSheet, Text, View, Image, } from 'react-native';
import { equipes } from './assets/equipes.js';
import { useState } from 'react';

export default function App() {
	const [equipeChoisi, setEquipeChoisi] = useState(null);
	const [image, setImage] = useState(null);
	// const [donnees, setDonnees] = useState(equipes);

	function gestion({item}){
		setEquipeChoisi(item.nom);
		setImage(item.image)
	}

	return (
	<View style={styles.container}>
		<Text style={styles.header}>Super Ligue du Nord</Text>
		<FlatList style={styles.list} ItemSeparatorComponent={<View style={styles.sep}/>} data={equipes} renderItem={({item}) =>
			<Pressable onPress={() => gestion({item})}  style={styles.equipes}>
				<View>
					<Text style={styles.text}>{item.ville}</Text>
				</View>
			</Pressable>}
		/>
		<View style={styles.viewImage}>
			{equipeChoisi ? <Image style={styles.image} source={image}/> : null}
			<Text style={styles.text}>{equipeChoisi ? equipeChoisi : null}</Text>
		</View>
	</View>
	);
}



const styles = StyleSheet.create({
	container: {
		// paddingTop: 20,	
		flex: 1,
		backgroundColor: '#fff',
		alignItems: 'center',
		justifyContent: 'center',
	},
	list:{
		height: 100
	},	
	sep: {
		padding: 10,
	},
	equipes: {
		color: 'red',
		padding: 9,
		borderWidth: 2,
		borderStyle:'solid',
		borderColor:'red',
	},
	text: {
		color: 'red',
		alignSelf: 'center',
		fontSize: 25,
	},
	image:{
		width:200,
		height:200,
		marginBottom:20,
	},
	viewImage:{
		marginBottom: 50,
		flex:1,
		alignItems:'center'
	},
	header:{
		paddingTop:30,
		fontSize:25,
		marginBottom:50,
	}
});
