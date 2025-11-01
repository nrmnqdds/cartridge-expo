import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View style={styles.container}>
        <Text>Open up App.tsx to start working on your app!</Text>

        <TouchableOpacity
          style={{
            backgroundColor: "#DDD",
          }}
          onPress={async () => {
            await WebBrowser.openBrowserAsync(
              "http://localhost:3001/account/qud/inventory",
              {
                presentationStyle:
                  WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET,
              },
            );
          }}
        >
          <Text>Open Controller2</Text>
        </TouchableOpacity>

        <StatusBar style="auto" />
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
