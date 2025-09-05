

import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
  };

  const handleGoogleLogin = () => {
    console.log("Google Login");
  };

  const handleFacebookLogin = () => {
    console.log("Facebook Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#CCCCCC"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#CCCCCC"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>── OR ──</Text>

      {/* Google Login */}
      <TouchableOpacity style={styles.googleButton} onPress={handleGoogleLogin}>
        <Text style={styles.googleText}>🔴 Continue with Google</Text>
      </TouchableOpacity>

      {/* Facebook Login */}
      <TouchableOpacity style={styles.facebookButton} onPress={handleFacebookLogin}>
        <Text style={styles.facebookText}>🔵 Continue with Facebook</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 130,
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    backgroundColor: "#f0f0f0", // Page background
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333", // White
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    backgroundColor: "#2E2E3E", // Input background
    color: "#FFFFFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#444444",
  },
  button: {
    backgroundColor: "#6C63FF", // Main login button
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  orText: {
    color: "#AAAAAA",
    textAlign: "center",
    marginVertical: 10,
  },
  googleButton: {
    backgroundColor: "#FFFFFF", // White for Google
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#DD4B39", // Google red
    marginBottom: 10,
  },
  googleText: {
    color: "#DD4B39", // Google red text
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  facebookButton: {
    backgroundColor: "#1877F2", // Facebook blue
    paddingVertical: 12,
    borderRadius: 8,
  },
  facebookText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
});
