import { Ionicons } from "@expo/vector-icons"; // 👈 original icons
import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  Dimensions,
  FlatList,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const courses = [
  {
    id: "first-aid",
    name: "First Aid",
    icon: "medical",
    duration: "6 Months",
    price: "R1500",
    description:
      "Learn essential first aid techniques to handle emergencies and save lives. Ideal for anyone wanting to gain certified life-saving skills.",
  },
  {
    id: "sewing",
    name: "Sewing",
    icon: "cut",
    duration: "6 Months",
    price: "R1500",
    description:
      "Gain practical sewing skills to design and repair garments for personal or business use. Perfect for domestic workers and entrepreneurs.",
  },
  {
    id: "landscaping",
    name: "Landscaping",
    icon: "leaf",
    duration: "6 Months",
    price: "R1500",
    description:
      "Develop skills in garden design, maintenance, and outdoor aesthetics. Turn green spaces into beautiful, functional environments.",
  },
  {
    id: "life-skills",
    name: "Life Skills",
    icon: "people",
    duration: "6 Months",
    price: "R1500",
    description:
      "Empowers learners with communication, decision-making, and problem-solving abilities to navigate everyday challenges effectively.",
  },
  {
    id: "cooking",
    name: "Cooking",
    icon: "restaurant",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Master basic to intermediate cooking skills with practical lessons focused on meal preparation and nutrition awareness.",
  },
  {
    id: "child-minding",
    name: "Child Minding",
    icon: "happy",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Learn childcare basics, including safety, hygiene, nutrition, and development, to work confidently as a professional child minder.",
  },
  {
    id: "garden-maintenance",
    name: "Garden Maintenance",
    icon: "flower",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Get hands-on experience in maintaining lawns, plants, and outdoor spaces for both households and commercial clients.",
  },
];

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 60) / 2;

export default function Courses() {
  const renderItem = ({ item }) => (
    <LinearGradient
      colors={["#0f172a", "#0d9488", "#22c55e"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, { width: cardWidth }]}
    >
      <View style={styles.cardContent}>
        <View style={styles.iconTitle}>
          <Ionicons
            name={item.icon}
            size={20}
            color="#fff"
            style={{ marginRight: 6 }}
          />
          <Text style={styles.courseName}>{item.name}</Text>
        </View>
        <Text style={styles.details}>
          Duration: {item.duration} | Price: {item.price}
        </Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>

      <Link href={`/CourseDetail?course=${item.id}`} asChild>
        <TouchableOpacity>
          <LinearGradient
            colors={["#16a34a", "#22c55e", "#86efac"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.moreInfo}
          >
            <Text style={styles.moreInfoText}>More Info</Text>
          </LinearGradient>
        </TouchableOpacity>
      </Link>
    </LinearGradient>
  );

  return (
    <ImageBackground
      source={require("../assets/images/courses-bg.jpg")} // Your background image
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.container}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  card: {
    borderRadius: 14,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
    justifyContent: "space-between",
    height: 300,
  },
  cardContent: {
    flex: 1,
  },
  iconTitle: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  courseName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
  },
  details: {
    fontSize: 13,
    color: "#e0f7f7",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#d0f0f0",
    marginBottom: 10,
  },
  moreInfo: {
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  moreInfoText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
