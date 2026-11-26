import { useState } from 'react';
import {
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { liste } from './assets/libs/donnees.js';

function Galerie() {
  const [index, SetIndex] = useState(0);
  const [desc, setDesc] = useState(false);

  const description = () => {
    setDesc(!desc)
  }

  const gestion = (mod) => {
    if(mod == "suiv"){
      if(index + 1 != liste.length){
        SetIndex(index + 1);
      }
      else {
        SetIndex(0)
      }
    }
    else{
      if(index - 1 != -1){
        SetIndex(index - 1);
      }
      else {
        SetIndex(3)
      }
    }
  }

  let oeuvre = liste[index];
  const image = { uri: oeuvre.url };
  return (
   
    <View style={styles.main}>
      {/* <Button onPress={() => gestion("prec")} title='précédent'/>
      <Button onPress={() => gestion("suiv")} title="suivant"/> */}
      <View style={styles.view}>
        <TouchableOpacity style={styles.button} onPress={() => gestion("prec")}>
            <Text style={styles.text}>précédent</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => gestion("suiv")}>
            <Text style={styles.text}>suivant</Text>
        </TouchableOpacity>
      </View>

      <Text>
        {oeuvre.name + " de " +oeuvre.artist}
      </Text>
      <Text>  
        ({index + 1} de {liste.length})
      </Text>
      <Image style={styles.image} source={image}/>

      <TouchableOpacity style={styles.button} onPress={description}>
        <Text style={styles.text}>{desc ? "fermer description" : "afficher description"}</Text>
      </TouchableOpacity>
      
      <ScrollView contentContainerStyle={styles.desc}>
        <Text style={styles.descText}>
          {desc ? oeuvre.desc : ""}
        </Text>
      </ScrollView>
     
    </View>
  );
}


const styles = StyleSheet.create(
  {
    image : {
      width:160,
      height:160,
    },

    main : {
      flex:1,
      alignItems:'center',
      marginTop:20,
      justifyContent:'center'
    },
    button:{
      margin:20,
      padding:10,
      backgroundColor:'blue',
      borderRadius:5
    },
    text:{
      color:'white'
    },
    view:{
      flexDirection:'row',
    },
    descText:{
      fontSize:20,
      color:'grey',
      textAlign:'justify'
    },
    desc:{
      paddingRight:15,
      paddingBottom:30,
      paddingLeft:15,

    }
  }
)
export default Galerie;

