import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Make sure these images exist in: /assets/images/
const courseDetails = {
  "first-aid": {
    title: "First Aid",
    image: require("../assets/images/first-aid.jpg"),
    description:
      "Learn life-saving first aid techniques to respond effectively during emergencies. Ideal for all skill levels.",
    duration: "6 Months",
    price: 1500,
  },
  sewing: {
    title: "Sewing",
    image: require("../assets/images/Sewing.jpg"),
    description:
      "Gain sewing and tailoring skills to create, alter, and design garments. Suitable for personal or business growth.",
    duration: "6 Months",
    price: 1500,
  },
  landscaping: {
    title: "Landscaping",
    image: require("../assets/images/Landscaping.jpg"),
    description:
      "Learn to design, plan, and maintain outdoor spaces. Develop creativity to build beautiful gardens and lawns.",
    duration: "6 Months",
    price: 1500,
  },
  "life-skills": {
    title: "Life Skills",
    image: require("../assets/images/life-skills.jpg"),
    description:
      "Enhance personal and professional development through communication, teamwork, and leadership training.",
    duration: "6 Months",
    price: 1500,
  },
  cooking: {
    title: "Cooking",
    image: require("../assets/images/Cooking.jpeg"),
    description:
      "Master cooking fundamentals and creative meal preparation. Great for beginners and aspiring caterers.",
    duration: "6 Weeks",
    price: 750,
  },
  "child-minding": {
    title: "Child Minding",
    image: require("../assets/images/child-minding.jpeg"),
    description:
      "Understand child safety, nutrition, and development to provide quality care for infants and children.",
    duration: "6 Weeks",
    price: 750,
  },
  "garden-maintenance": {
    title: "Garden Maintenance",
    image: require("../assets/images/garden-maintenance.jpg"),
    description:
      "Learn to maintain gardens and outdoor areas — from planting to pest control — for residential and commercial spaces.",
    duration: "6 Weeks",
    price: 750,
  },
};

export default function CourseDetail() {
  const { course } = useLocalSearchParams();
  const router = useRouter();
  const selected = courseDetails[course];

  if (!selected) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Course not found</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#f0f4ff", "#e8f0ff", "#ffffff"]}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.header}>{selected.title}</Text>

          <Image source={selected.image} style={styles.image} />

          <Text style={styles.description}>{selected.description}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.detail}>📅 Duration: {selected.duration}</Text>
            <Text style={styles.price}>💰 Price: R{selected.price}</Text>
          </View>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/enrolment",
                params: { course: course, price: selected.price },
              })
            }
          >
            <LinearGradient
              colors={["#28a745", "#34d058"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.enrolButton}
            >
              <Text style={styles.enrolText}>Enrol Now</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Text style={styles.backText}>⬅ Back to Courses</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  scroll: {
    padding: 20,
    alignItems: "center",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#2c3e50",
    textAlign: "center",
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    color: "#555",
    lineHeight: 22,
    textAlign: "center",
    marginBottom: 15,
  },
  infoBox: {
    backgroundColor: "#f8f9fa",
    padding: 10,
    borderRadius: 10,
    marginBottom: 20,
  },
  detail: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007bff",
    textAlign: "center",
  },
  enrolButton: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#28a745",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
  },
  enrolText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "#6c757d",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    fontSize: 18,
    textAlign: "center",
    marginVertical: 20,
  },
});
