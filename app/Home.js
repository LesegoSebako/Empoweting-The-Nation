import { LinearGradient } from "expo-linear-gradient";
import { Link } from "expo-router";
import {
  Dimensions,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { height } = Dimensions.get("window");

export default function Home() {
  return (
    <ImageBackground
      source={require("../assets/images/home-bg.jpg")} // Your background image with logo
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <View style={styles.contentContainer}>
          {/* Welcome Section */}
          <Text style={styles.title}>Welcome to Empowering the Nation!</Text>
          <Text style={styles.subtitle}>
            Explore our courses and start your journey today.
          </Text>

          {/* Buttons */}
          <View style={styles.buttonRow}>
            <Link href="/Courses" asChild>
              <TouchableOpacity style={styles.buttonWrapper}>
                <LinearGradient
                  colors={["#16a34a", "#22c55e", "#86efac"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>EXPLORE</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Link>

            <Link href="/AboutUs" asChild>
              <TouchableOpacity style={styles.buttonWrapper}>
                <LinearGradient
                  colors={["#16a34a", "#22c55e", "#86efac"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.button}
                >
                  <Text style={styles.buttonText}>ABOUT</Text>
                </LinearGradient>
              </TouchableOpacity>
            </Link>
          </View>

          {/* Info Section */}
          <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>Our Location</Text>
            <Text style={styles.infoText}>
              3565 Toka Street, Soweto, Johannesburg
            </Text>

            <Text style={styles.infoTitle}>Contact Us</Text>
            <Text style={styles.infoText}>Phone: +27 11 123 4567</Text>
            <Text style={styles.infoText}>
              Email: info@empoweringthenation.co.za
            </Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.25)", // subtle overlay for contrast
    justifyContent: "flex-start",
  },
  contentContainer: {
    marginTop: height / 2 + 1, // moved down by ~5 cm
    alignItems: "center",
    width: "90%",
    alignSelf: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: "#e0f2f1",
    textAlign: "center",
    marginBottom: 30,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 30,
  },
  buttonWrapper: {
    flex: 1,
    marginHorizontal: 5,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  infoContainer: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 10,
    marginBottom: 4,
  },
  infoText: {
    fontSize: 14,
    color: "#e0f2f1",
    textAlign: "center",
  },
});
