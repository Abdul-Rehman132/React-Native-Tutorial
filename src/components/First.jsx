import React from "react";
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, Image } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import LinearGradient from "react-native-linear-gradient";

const First = () => {
  return (
    <LinearGradient
    colors={["#6a11cb", "#2575fc"]}
      style={styles.gradientContainer}
    >
      <ScrollView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello,</Text>
          <Text style={styles.name}>LadyBoss 👩‍🎓</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <Icon name="search" size={20} color="#777" />
          <TextInput placeholder="Search courses..." style={styles.searchInput} />
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
          {["Science", "Technology", "Business", "Math", "Design"].map((cat, i) => (
            <TouchableOpacity key={i} style={styles.categoryChip}>
              <Text style={styles.categoryText}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Popular Courses */}
        <Text style={styles.sectionTitle}>Popular Courses</Text>
        <View style={styles.cardContainer}>
          <TouchableOpacity style={styles.courseCard}>
            <Image
              source={{ uri: "https://img.freepik.com/free-vector/online-tutorials-concept_52683-37860.jpg" }}
              style={styles.courseImage}
            />
            <Text style={styles.courseTitle}>Introduction to AI</Text>
            <Text style={styles.courseSubtitle}>By Dr. John Smith</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.courseCard}>
            <Image
              source={{ uri: "https://img.freepik.com/free-vector/flat-design-science-concept_23-2149156198.jpg" }}
              style={styles.courseImage}
            />
            <Text style={styles.courseTitle}>Physics for Beginners</Text>
            <Text style={styles.courseSubtitle}>By Prof. Alice Brown</Text>
          </TouchableOpacity>
        </View>

        {/* Continue Learning */}
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <TouchableOpacity style={styles.continueCard}>
          <View>
            <Text style={styles.continueTitle}>Data Science Bootcamp</Text>
            <Text style={styles.continueSubtitle}>50% completed</Text>
          </View>
          <Icon name="play-circle-fill" size={32} color="#6200EE" />
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
};

export default First;

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 20,
    color: "#fff",
  },
  greeting: {
    fontSize: 18,
    color: "#ffebebff",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#dce21eff",
  },
  searchWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#fffcfcff",
  },
  categoryScroll: {
    marginBottom: 20,
  },
  categoryChip: {
    backgroundColor: "#24dc17ff",
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginRight: 10,
  },
  categoryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
  courseCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 15,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  courseImage: {
    width: "100%",
    height: 100,
    borderRadius: 8,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    color: "#fff8f8ff",
  },
  courseSubtitle: {
    fontSize: 12,
    color: "#4d4343ff",
    marginTop: 3,
  },
  continueCard: {
    backgroundColor: "#fff9f9ff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginBottom: 30,
  },
  continueTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#070707ff",
  },
  continueSubtitle: {
    fontSize: 12,
    color: "#777",
    marginTop: 3,
  },
});
