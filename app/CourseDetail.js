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

// Course data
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
      <View style={styles.errorContainer}>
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
      colors={["#0f172a", "#0d9488", "#22c55e"]} // dark navy → teal → emerald
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>{selected.title}</Text>
        <Image source={selected.image} style={styles.image} />
        <Text style={styles.description}>{selected.description}</Text>
        <Text style={styles.detail}>Duration: {selected.duration}</Text>
        <Text style={styles.price}>Price: R{selected.price}</Text>

        <TouchableOpacity
          style={styles.enrolButton}
          onPress={() =>
            router.push({
              pathname: "/enrolment",
              params: { course: course, price: selected.price },
            })
          }
        >
          <LinearGradient
            colors={["#16a34a", "#22c55e", "#86efac"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            <Text style={styles.enrolText}>Enrol Now</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>Back to Courses</Text>
        </TouchableOpacity>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  container: {
    padding: 20,
    alignItems: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 15,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 16,
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: "#f0fdf4",
    textAlign: "center",
    marginBottom: 10,
  },
  detail: {
    fontSize: 16,
    color: "#e0f2fe",
    marginBottom: 5,
    textAlign: "center",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#bbf7d0",
    textAlign: "center",
    marginBottom: 25,
  },
  enrolButton: {
    width: "100%",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 12,
  },
  buttonGradient: {
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  enrolText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
  },
  backText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
  },
  error: { color: "#f87171", fontSize: 18, marginBottom: 10 },
});

