import { Link } from "expo-router";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const courses = [
  {
    id: "first-aid",
    name: "First Aid",
    duration: "6 Months",
    price: "R1500",
    description:
      "Learn essential first aid techniques to handle emergencies and save lives. Ideal for anyone wanting to gain certified life-saving skills.",
  },
  {
    id: "sewing",
    name: "Sewing",
    duration: "6 Months",
    price: "R1500",
    description:
      "Gain practical sewing skills to design and repair garments for personal or business use. Perfect for domestic workers and entrepreneurs.",
  },
  {
    id: "landscaping",
    name: "Landscaping",
    duration: "6 Months",
    price: "R1500",
    description:
      "Develop skills in garden design, maintenance, and outdoor aesthetics. Turn green spaces into beautiful, functional environments.",
  },
  {
    id: "life-skills",
    name: "Life Skills",
    duration: "6 Months",
    price: "R1500",
    description:
      "Empowers learners with communication, decision-making, and problem-solving abilities to navigate everyday challenges effectively.",
  },
  {
    id: "cooking",
    name: "Cooking",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Master basic to intermediate cooking skills with practical lessons focused on meal preparation and nutrition awareness.",
  },
  {
    id: "child-minding",
    name: "Child Minding",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Learn childcare basics, including safety, hygiene, nutrition, and development, to work confidently as a professional child minder.",
  },
  {
    id: "garden-maintenance",
    name: "Garden Maintenance",
    duration: "6 Weeks",
    price: "R750",
    description:
      "Get hands-on experience in maintaining lawns, plants, and outdoor spaces for both households and commercial clients.",
  },
];

// Calculate card width based on screen width
const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 60) / 2; // 20 padding + 10 margin * 2

export default function Courses() {
  const renderItem = ({ item }) => (
    <View style={[styles.card, { width: cardWidth }]}>
      <Text style={styles.courseName}>{item.name}</Text>
      <Text style={styles.details}>
        Duration: {item.duration} | Price: {item.price}
      </Text>
      <Text style={styles.description}>{item.description}</Text>

      <Link href={`/CourseDetail?course=${item.id}`} asChild>
        <TouchableOpacity style={styles.moreInfo}>
          <Text style={styles.moreInfoText}>More Info</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );

  return (
    <FlatList
      data={courses}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      numColumns={2}
      contentContainerStyle={styles.container}
      columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 20 }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  courseName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007bff",
    marginBottom: 5,
  },
  details: {
    fontSize: 13,
    color: "#444",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 10,
  },
  card: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  moreInfo: {
    backgroundColor: "#007bff",
    paddingVertical: 6,
    borderRadius: 8,
    alignItems: "center",
  },
  moreInfoText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});
