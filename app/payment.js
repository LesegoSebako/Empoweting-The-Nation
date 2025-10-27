import { useLocalSearchParams, useRouter } from "expo-router";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const courseDetails = {
  "first-aid": {
    title: "First Aid",
    image: "https://via.placeholder.com/350x180.png?text=First+Aid",
    description:
      "Learn life-saving first aid techniques to respond effectively during emergencies. Ideal for all skill levels.",
    duration: "6 Months",
    price: "1500",
  },
  sewing: {
    title: "Sewing",
    image: "https://via.placeholder.com/350x180.png?text=Sewing+Course",
    description:
      "Gain sewing and tailoring skills to create, alter, and design garments. Suitable for personal or business growth.",
    duration: "6 Months",
    price: "1500",
  },
  landscaping: {
    title: "Landscaping",
    image: "https://via.placeholder.com/350x180.png?text=Landscaping",
    description:
      "Learn to design, plan, and maintain outdoor spaces. Develop creativity to build beautiful gardens and lawns.",
    duration: "6 Months",
    price: "1500",
  },
  "life-skills": {
    title: "Life Skills",
    image: "https://via.placeholder.com/350x180.png?text=Life+Skills",
    description:
      "Enhance personal and professional development through communication, teamwork, and leadership training.",
    duration: "6 Months",
    price: "1500",
  },
  cooking: {
    title: "Cooking",
    image: "https://via.placeholder.com/350x180.png?text=Cooking+Course",
    description:
      "Master cooking fundamentals and creative meal preparation. Great for beginners and aspiring caterers.",
    duration: "6 Weeks",
    price: "750",
  },
  "child-minding": {
    title: "Child Minding",
    image: "https://via.placeholder.com/350x180.png?text=Child+Minding",
    description:
      "Understand child safety, nutrition, and development to provide quality care for infants and children.",
    duration: "6 Weeks",
    price: "750",
  },
  "garden-maintenance": {
    title: "Garden Maintenance",
    image: "https://via.placeholder.com/350x180.png?text=Garden+Maintenance",
    description:
      "Learn to maintain gardens and outdoor areas — from planting to pest control — for residential and commercial spaces.",
    duration: "6 Weeks",
    price: "750",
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
    <ScrollView style={styles.container}>
      <Text style={styles.header}>{selected.title}</Text>
      <Image source={{ uri: selected.image }} style={styles.image} />
      <Text style={styles.description}>{selected.description}</Text>
      <Text style={styles.detail}>Duration: {selected.duration}</Text>
      <Text style={styles.price}>Price: R{selected.price}</Text>

      {/* ✅ Enrol Now Button */}
      <TouchableOpacity
        style={styles.enrolButton}
        onPress={() =>
          router.push({
            pathname: "/enrolment",
            params: { course: selected.title, price: selected.price },
          })
        }
      >
        <Text style={styles.enrolText}>Enrol Now</Text>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
        <Text style={styles.backText}>Back to Courses</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
    textAlign: "center",
  },
  detail: {
    fontSize: 16,
    marginBottom: 5,
    color: "#444",
    textAlign: "center",
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007bff",
    textAlign: "center",
    marginBottom: 20,
  },
  enrolButton: {
    backgroundColor: "#28a745",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  enrolText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  backButton: {
    backgroundColor: "#6c757d",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  backText: {
    color: "#fff",
    fontSize: 16,
  },
  error: {
    fontSize: 18,
    textAlign: "center",
    marginVertical: 20,
  },
});

