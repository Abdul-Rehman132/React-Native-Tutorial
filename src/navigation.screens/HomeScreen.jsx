import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import LinearGradient from "react-native-linear-gradient";

const HomeScreen = () => {
  const categories = [
    { title: "Cupcakes", icon: { uri: "https://s.yimg.com/fz/api/res/1.2/Xxmruc4HWcZyhU.G5mNDTw--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD00MTI7cHhvZmY9NTA7cHlvZmY9MTAwO3E9ODA7c3M9MTt3PTQwMA--/https://i.pinimg.com/736x/59/d5/c0/59d5c0d72978c52f94a555bce132b045.jpg" } },
    { title: "Cookies", icon: { uri: "https://up.yimg.com/ib/th/id/OIP.v0n8Qqc3oSzLB5b9q-nDXAHaHa?pid=Api&rs=1&c=1&qlt=95&w=101&h=101" } },
    { title: "Ice Cream", icon: { uri: "https://wallpapers.com/images/hd/ice-cream-pictures-93ucnuf5kr7ghmhg.jpg" } },
    { title: "ChocolateCakes", icon: { uri: "https://tse2.mm.bing.net/th/id/OIP.nuHtAmCcbd9v6gr9dwkjoAHaLH?pid=Api&P=0&h=220" } },
    { title: "CreamCakes", icon: { uri: "https://tse2.mm.bing.net/th/id/OIP.V-w7rdI_sUlkdO7Z-f5jjgHaHa?pid=Api&P=0&h=220" } },
  ];

  const popular = [
    { title: "Brownie", image: { uri: "https://tse4.mm.bing.net/th/id/OIP.iNXO_tSpI1AU_qAwaj_aMAHaHa?pid=Api&P=0&h=220" } },
    { title: "Cheesecake", image: { uri: "https://tse2.mm.bing.net/th/id/OIP.jJJ5DojsrK1V8Bwt9SEpyQHaK8?pid=Api&P=0&h=220" } },
    { title: "Chocolate Cake", image: { uri: "https://tse2.mm.bing.net/th/id/OIP.nuHtAmCcbd9v6gr9dwkjoAHaLH?pid=Api&P=0&h=220" } },
  ];

  return (
    <LinearGradient
      colors={["#2c1a0c", "#000", "#fff"]}
      style={styles.container}
    >
      {/* Header */}
     {/* Header */}
<View style={styles.header}>
  {/* Center Section (Shop Name on top, User details below) */}
  <View style={styles.headerCenter}>
    <Text style={styles.shopName}>Zainab Sweet Parlor</Text>
    <Text style={styles.name}>ZAINAB IMAN</Text>
    <Text style={styles.time}>07:00</Text>
    <View style={styles.location}>
      <Icon name="location-on" size={16} color="blue" />
      <Text style={styles.locationText}>Gujrat, Lalamusa</Text>
    </View>
  </View>

  {/* Right Section */}
  <Icon name="notifications-none" size={26} color="#fff" />
</View>


      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Banner */}
        <Image
          source={{ uri: "https://tse2.mm.bing.net/th/id/OIP.fSnsmgNkj1fTB1EUUAbR0gHaEo?pid=Api&P=0&h=220" }}
          style={styles.banner}
          resizeMode="cover"
        />

        {/* Search Bar */}
        <View style={styles.searchBox}>
          <TextInput
            placeholder="Explore now"
            placeholderTextColor="#777"
            style={styles.searchInput}
          />
          <Icon name="search" size={24} color="#777" />
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
        >
          {categories.map((item, index) => (
            <View key={index} style={styles.categoryItem}>
              <Image source={item.icon} style={styles.categoryIcon} />
              <Text style={styles.categoryText}>{item.title}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Popular Sweets */}
        <Text style={styles.sectionTitle}>Popular Sweets</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.popularContainer}
        >
          {popular.map((item, index) => (
            <View key={index} style={styles.popularItem}>
              <Image source={item.image} style={styles.popularImage} />
              <Text style={styles.popularText}>{item.title}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Explore More */}
        <Text style={styles.sectionTitle}>Explore the More Items</Text>
        <View style={styles.moreItems}>
          <Image
            source={{ uri: "https://tse3.mm.bing.net/th/id/OIP.CtSrhp0pXZrybkqdzimBEAHaE-?pid=Api&P=0&h=220" }}
            style={styles.moreImage}
          />
          <Image
            source={{ uri: "https://tse3.mm.bing.net/th/id/OIP.8SLSv_LanMvDEM9Tr2E2swHaLH?pid=Api&P=0&h=220" }}
            style={styles.moreImage}
          />
          <Image
            source={{ uri: "https://tse2.mm.bing.net/th/id/OIP.BkaVQ96RKMDP6Sxa_c4tkgHaEo?pid=Api&P=0&h=220" }}
            style={styles.moreImage}
          />
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="home" size={26} color="#d2691e" />
          <Text style={styles.navTextActive}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="explore" size={26} color="#fff" />
          <Text style={styles.navText}>Discover</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <FontAwesome name="heart-o" size={24} color="#fff" />
          <Text style={styles.navText}>Reviews</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="search" size={26} color="#fff" />
          <Text style={styles.navText}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Icon name="person-outline" size={26} color="#fff" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },

  // Header
  header: {
  marginTop: 40,
  paddingHorizontal: 16,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "flex-start",
},
headerCenter: {
  flex: 1,
  alignItems: "center",
},
shopName: {
  fontSize: 22,
  fontWeight: "bold",
  color: "#d2691e",
  marginBottom: 4,
},
name: {
  fontSize: 14,
  fontWeight: "600",
  color: "#fff",
  marginBottom: 2,
},
time: {
  fontSize: 12,
  color: "#ccc",
  marginBottom: 2,
},
location: { flexDirection: "row", alignItems: "center" },
locationText: { fontSize: 12, color: "#fff", marginLeft: 4 },

  banner: {
    width: "100%",
    height: 150,
    borderRadius: 10,
    marginTop: 10,
  },

  searchBox: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f2f2f2",
    borderRadius: 10,
    marginHorizontal: 16,
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, height: 40, fontSize: 16, color: "#000" },

  categoryContainer: { marginTop: 20, paddingHorizontal: 10 },
  categoryItem: { alignItems: "center", marginHorizontal: 12 },
  categoryIcon: { width: 50, height: 50, borderRadius: 25 },
  categoryText: { fontSize: 12, marginTop: 5, textAlign: "center", color: "#fff" },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginVertical: 12,
    color: "#fff",
  },

  popularContainer: { paddingLeft: 10 },
  popularItem: { marginRight: 15, alignItems: "center" },
  popularImage: { width: 120, height: 120, borderRadius: 10 },
  popularText: { marginTop: 5, fontSize: 14, color: "#fff" },

  moreItems: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginHorizontal: 10,
  },
  moreImage: { width: 110, height: 100, borderRadius: 10 },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: "#444",
    backgroundColor: "transparent",
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 12, color: "#fff" },
  navTextActive: { fontSize: 12, color: "#d2691e", fontWeight: "bold" },
});
