import React from "react";
import {ScrollView, KeyboardAvoidingView, Platform, StyleSheet} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import Title from "./src/components/Title";
import Form from "./src/components/Form";

export default function App() {
  return (
    <LinearGradient
      colors={["#fff8e7", "#f5d6a7"]}
      style={styles.container}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView 
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={true}
          persistentScrollbar={true}
          keyboardShouldPersistTaps="handled"
        >
          <Title />
          <Form />
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    paddingBottom: 40,
  },
});