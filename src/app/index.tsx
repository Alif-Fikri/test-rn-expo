import { useState } from "react";
import {
  Button,
  Pressable,
  Text,
  TextInput,
  TextStyle,
  View,
} from "react-native";

const PressableButton = () => {
  return (
    <Pressable
      onPress={() => alert("Button Pressed!")}
      style={({ pressed }) => ({
        backgroundColor: pressed ? "#4b10ec" : "#add411",
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        marginTop: 8,
      })}
    >
      <Text style={{ color: "black", fontWeight: "bold" }}>
        Pressable Button
      </Text>
    </Pressable>
  );
};

const textStyles: TextStyle = {
  fontSize: 20,
  color: "black",
  fontWeight: "medium",
  fontStyle: "italic",
  fontFamily: "Inter",
  textDecorationLine: "underline",
  textAlign: "center",
  textTransform: "uppercase",
  letterSpacing: 2,
  lineHeight: 30,
};

export default function App() {
  const [inputnama, setinputnama] = useState("");
  return (
    <View
      style={{
        justifyContent: "center",
        alignItems: "center",
        flex: 1,
        backgroundColor: "white",
      }}
    >
      <Text style={textStyles}>Hello, World!</Text>
      <Text style={[textStyles, { color: "blue" }]}>
        Welcome to React Native!
      </Text>
      <Button title="Click Me" onPress={() => alert("Button Pressed!")} />
      <Button
        title="Another Button"
        onPress={() => alert("Another Button Pressed!")}
      />
      <PressableButton />
      <TextInput
        style={{
          height: 40,
          borderColor: "gray",
          borderWidth: 1,
          marginVertical: 8,
          paddingHorizontal: 10,
        }}
        placeholder="Enter your name"
        value={inputnama}
        onChangeText={setinputnama}
        focusable={false}
      />
    </View>
  );
}
