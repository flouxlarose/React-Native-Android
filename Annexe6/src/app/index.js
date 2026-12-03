import { Link, router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Ecran d'accueil</Text>
      <Link href='/page2'>Vers page 2</Link>
      <Pressable onPress={() => router.push("/page3")}>
        <Text>Vers page3</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
