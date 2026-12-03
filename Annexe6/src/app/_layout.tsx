import { Stack } from "expo-router";

export default function RootLayout() {
  return (<Stack>
      <Stack.Screen name='index' options={{ title:"Accueil", headerStyle:{backgroundColor:'orange'}}} />
      <Stack.Screen name='page2' options={{ title:"Page2", headerStyle:{backgroundColor:'blue'}}} />
      <Stack.Screen name='page3' options={{ headerShown: false, title:"ma page 3", headerStyle:{backgroundColor:'#33ee33'}}} />
    </Stack>);
}
