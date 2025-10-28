import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function About() {
  return (
    <LinearGradient
      colors={["#0f172a", "#0d9488", "#22c55e"]}
      start={[0, 0]}
      end={[1, 1]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.contentContainer}>
        {/* Header */}
        <Text style={styles.header}>About Us</Text>

        {/* About Text */}
        <Text style={styles.text}>
          Empowering the Nation is dedicated to providing accessible and
          practical courses to uplift individuals and communities. Our mission
          is to equip learners with essential skills in various fields including
          first aid, sewing, cooking, landscaping, and life skills.
        </Text>

        <Text style={styles.text}>
          We believe in hands-on learning and real-world applications. Our
          courses are designed to empower individuals, enhance employability,
          and promote personal growth. Join us and start your journey to success
          today!
        </Text>

        {/* Explore Courses Button */}
        <View style={styles.buttonRow}>
          <LinearGradient
            colors={["#16a34a", "#22c55e", "#86efac"]}
            start={[0, 0]}
            end={[1, 1]}
            style={styles.buttonGradient}
          >
            <Link href="/Courses" asChild>
              <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>EXPLORE COURSES</Text>
              </TouchableOpacity>
            </Link>
          </LinearGradient>
        </View>

        {/* Contact & Address Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoHeader}>Contact & Location</Text>
          <Text style={styles.infoText}>
            📍 3565 Toka Street, Soweto, Johannesburg
          </Text>
          <Text style={styles.infoText}>📞 Phone: +27 11 123 4567</Text>
          <Text style={styles.infoText}>
            ✉ Email: info@empoweringthenation.co.za
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  contentContainer: {
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  header: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#e0f2f1",
    textAlign: "center",
    marginBottom: 15,
    lineHeight: 24,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
    marginVertical: 20,
  },
  buttonGradient: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 12,
  },
  button: {
    paddingVertical: 18,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "700",
  },
  infoSection: {
    marginTop: 30,
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
  },
  infoHeader: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  infoText: {
    fontSize: 14,
    color: "#e0f2f1",
    marginBottom: 5,
    textAlign: "center",
  },
});
