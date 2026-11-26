import { useState } from 'react'
import{
    Button,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native'

const image = require("./assets/heart.png")

export default function Annexe3(){
    const [clic, SetClic] = useState(false);

    const gestion = () => SetClic(!clic);

    const couleur = clic ? style.rouge : style.pale;
    
    
    return (
        <TouchableOpacity onPress={gestion} style={style.conteneur}>
            <View style={style.conteneur}>
                <Image source={image} style={couleur}/>
                <Text>{texteAffiche(clic)}</Text>
            </View>
        </TouchableOpacity>
    )
}

function texteAffiche(clic){
    if(clic)
        return "J'aime"
    else
        return "J'aime pas"
}

const style = StyleSheet.create(
    {
        conteneur:{
            flex:1, // joue le role de l'enfant de l'écran, prends toute la place disponnible
            justifyContent:'center',
            alignItems:'center',    // joue le role du parent, ses enfants sont organisés centrés

        },
        pale:{
            tintColor:"#f1f1f1"
        },
        rouge:{
            tintColor:"#ff0000"
        },
        texte:{
            fontSize:24,
            textAlign:"center"
        },
        centrerTexte:{
            textAlign:"center",
            fontSize:38
        }
    }
)
