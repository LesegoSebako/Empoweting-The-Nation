import { Link } from "expo-router";
import {
    ScrollView,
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

export default function Courses() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Courses Offered</Text>

      {courses.map((course) => (
        <View key={course.id} style={styles.card}>
          <Text style={styles.courseName}>{course.name}</Text>
          <Text style={styles.details}>
            Duration: {course.duration} | Price: {course.price}
          </Text>
          <Text style={styles.description}>{course.description}</Text>

          <Link href={`/CourseDetail?course=${course.id}`} asChild>
            <TouchableOpacity style={styles.moreInfo}>
              <Text style={styles.moreInfoText}>More Info</Text>
            </TouchableOpacity>
          </Link>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#f8f9fa",
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  courseName: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007bff",
  },
  details: {
    fontSize: 14,
    color: "#444",
    marginBottom: 5,
  },
  description: {
    fontSize: 15,
    color: "#555",
    marginBottom: 10,
  },
  moreInfo: {
    backgroundColor: "#007bff",
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  moreInfoText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});
