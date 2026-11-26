import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function Chanson({pos}) {
  const part = ["FLOWER MAN,", "FLOWER MAN,", "WITH HIS HEART", "IN THE SAND"]
  return (
    <View style={style.conteneur}>
      <Text style={style.texte}>{part[pos]}</Text>
    </View>
  )
}

export default function Playlist() {
  const tabChanson = []
  for (let i = 0; i < 4; i++){
    tabChanson[i] = <Chanson pos={i} key={i}/>
  }
  return (
    <SafeAreaView style={style.flexBox}>
      {tabChanson}
    </SafeAreaView>
  )
}

const style = StyleSheet.create(
  {
    texte: {
      fontSize: 15,
      fontStyle: "italic",
      padding: 8,
      textAlign: "center"
    },
    conteneur: {
      borderWidth: 3,
      borderRadius: 8,
      backgroundColor: "yellow",
      marginTop: 5,
      minWidth: "50%"
    },
    flexBox: {
      flexDirection: "row",
      justifyContent: "space-around",
      flexWrap: "wrap"
    }
  }
)
