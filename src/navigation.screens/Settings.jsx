import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import LinearGradient from "react-native-linear-gradient"; // 👈 Gradient background

const Settings = () => {
  const settingsOptions = [
    { title: "Accounts", icon: "person" },
    { title: "Privacy", icon: "lock" },
    { title: "Security", icon: "security" },
    { title: "Notifications", icon: "notifications" },
    { title: "Language", icon: "language" },
    { title: "Theme", icon: "color-lens" },
    { title: "Help", icon: "help-outline" },
    { title: "About", icon: "info" },
    { title: "Logout", icon: "exit-to-app" },
  ];

  return (
    <LinearGradient
      colors={["#6a11cb", "#2575fc"]}
      style={styles.gradient}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Settings</Text>

        {settingsOptions.map((item, index) => (
          <TouchableOpacity key={index} style={styles.option}>
            <View style={styles.optionLeft}>
              <Icon name={item.icon} size={24} color="#6200EE" />
              <Text style={styles.optionText}>{item.title}</Text>
            </View>
            <Icon name="chevron-right" size={24} color="#777" />
          </TouchableOpacity>
        ))}
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: "transparent", // 👈 transparent so gradient shows
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    padding: 20,
    color: "#333",
  },
  option: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "rgba(255,255,255,0.9)", // 👈 semi-transparent card
    borderRadius: 10,
    marginHorizontal: 15,
    marginVertical: 6,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  optionText: {
    fontSize: 16,
    marginLeft: 15,
    color: "#333",
  },
});

export default Settings;
