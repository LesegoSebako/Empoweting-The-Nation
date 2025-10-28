import { Picker } from "@react-native-picker/picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const courses = [
  { label: "First Aid - R1500", value: "First Aid", price: 1500 },
  { label: "Sewing - R1500", value: "Sewing", price: 1500 },
  { label: "Landscaping - R1500", value: "Landscaping", price: 1500 },
  { label: "Life Skills - R1500", value: "Life Skills", price: 1500 },
  { label: "Cooking - R750", value: "Cooking", price: 750 },
  { label: "Child Minding - R750", value: "Child Minding", price: 750 },
  {
    label: "Garden Maintenance - R750",
    value: "Garden Maintenance",
    price: 750,
  },
];

export default function Enrolment() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    course: "",
    price: "",
  });

  const handleChange = (key, value) => {
    if (key === "course") {
      const selectedCourse = courses.find((c) => c.value === value);
      setForm({
        ...form,
        course: value,
        price: selectedCourse ? selectedCourse.price : "",
      });
    } else {
      setForm({ ...form, [key]: value });
    }
  };

  const handleSubmit = () => {
    if (!form.name || !form.surname || !form.email || !form.course) {
      Alert.alert(
        "Missing Info",
        "Please fill in all fields and select a course."
      );
      return;
    }
    router.push({
      pathname: "/confirmation",
      params: { ...form },
    });
  };

  return (
    <ImageBackground
      source={require("../assets/images/enrolment-bg.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.screenContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formBox}>
            <Text style={styles.header}>Enrolment Form</Text>

            <Text style={styles.label}>First Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your first name"
              value={form.name}
              onChangeText={(v) => handleChange("name", v)}
            />

            <Text style={styles.label}>Surname</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your surname"
              value={form.surname}
              onChangeText={(v) => handleChange("surname", v)}
            />

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              value={form.email}
              onChangeText={(v) => handleChange("email", v)}
              keyboardType="email-address"
            />

            <Text style={styles.label}>Select Course</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={form.course}
                onValueChange={(value) => handleChange("course", value)}
              >
                <Picker.Item label="-- Choose a course --" value="" />
                {courses.map((c, index) => (
                  <Picker.Item key={index} label={c.label} value={c.value} />
                ))}
              </Picker>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Confirm Enrolment</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center", // vertical centering
    padding: 20,
  },
  formBox: {
    width: "100%", // full width
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 15,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  label: { fontSize: 16, marginBottom: 5, color: "#555" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  button: {
    backgroundColor: "#28a745",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  backButton: {
    backgroundColor: "#6c757d",
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  backText: { color: "#fff", fontSize: 16 },
});
