import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VideoPlayer() {
  return (
    <SafeAreaView style={style.ecran}>
      <VideoArea></VideoArea>
      <ScrollBar></ScrollBar>
    </SafeAreaView>
  );
}

export function VideoArea() {
  const img = require("./images/video.jpg")
  return (
    <Image style={style.image} source={img}></Image>
  )
}

export function ScrollBar() {
  const play = require("./images/play.png")
  const hd = require("./images/hd-sign.png")
  const fullScreen = require("./images/full-screen.png")
  return (
    <View style={style.scroll}>
      <Image style={style.symbol} source={play}></Image>
      <Bar></Bar>
      <Image style={style.symbol} source={hd}></Image>
      <Image style={style.symbol} source={fullScreen}></Image>
    </View>
  )
}

export function Bar() {
  const sound = require("./images/sound.png")
  return (
    <View style={style.soundBar}>
      <Image style={style.symbol} source={sound}></Image>
      <View style={style.bar}>
        <View style={style.volume}/>
      </View>
    </View>
  )
}

const style = StyleSheet.create({
  ecran: {
    flex: 1,
    justifyContent: "center"
  },
  image: {
    height: "40%"
  },
  soundBar: {
    flexDirection: "row",
    flexGrow: "grow",
    width: "45%"
  },
  scroll: {
    height: "8%",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "black"
  },
  bar: {
    height: 5,
    width: "60%",
    alignSelf: "center",
    borderRadius: 20,
    backgroundColor: "gray"
  },
  volume: {
    backgroundColor: "red",
    width: "80%",
    height: "100%",
    borderRadius: 20
  }
})

