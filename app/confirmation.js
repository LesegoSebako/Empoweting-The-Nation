import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Confirmation() {
  const { name, surname, email, course, price } = useLocalSearchParams();
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Enrolment Confirmation</Text>

      <View style={styles.infoBox}>
        <Text style={styles.label}>Full Name:</Text>
        <Text style={styles.value}>
          {name} {surname}
        </Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{email}</Text>

        <Text style={styles.label}>Course:</Text>
        <Text style={styles.value}>{course}</Text>

        <Text style={styles.label}>Price:</Text>
        <Text style={styles.value}>R{price}</Text>
      </View>

      <Text style={styles.paymentHeader}>Payment Instructions</Text>
      <View style={styles.paymentBox}>
        <Text style={styles.paymentText}>
          Please make payment via bank transfer to the following account:
        </Text>
        <Text style={styles.paymentText}>Bank: ABC Bank</Text>
        <Text style={styles.paymentText}>
          Account Name: Empowering the Nation
        </Text>
        <Text style={styles.paymentText}>Account Number: 1234567890</Text>
        <Text style={styles.paymentText}>Branch Code: 012345</Text>
        <Text style={styles.paymentText}>
          Reference: {name} {surname} - {course}
        </Text>
      </View>

      <Text style={styles.note}>
        After making the payment, please send the proof of payment to our email
        or WhatsApp. Your enrolment will be confirmed once payment is received.
      </Text>

      <View style={styles.buttonRow}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: "#6c757d" }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("/home")} // <-- Fixed Home route
        >
          <Text style={styles.backText}>Home</Text>
        </TouchableOpacity>
      </View>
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
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  infoBox: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: "#333",
    marginBottom: 5,
  },
  paymentHeader: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#007bff",
    textAlign: "center",
  },
  paymentBox: {
    backgroundColor: "#e9ecef",
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  paymentText: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  note: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
    textAlign: "center",
  },
  backButton: {
    flex: 1,
    backgroundColor: "#28a745",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginHorizontal: 5,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
