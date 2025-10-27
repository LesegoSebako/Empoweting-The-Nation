import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack initialRouteName="SplashScreen">
      <Stack.Screen name="SplashScreen" options={{ headerShown: false }} />
      <Stack.Screen name="CourseDetail" options={{ title: "Course Detail" }} />
      <Stack.Screen name="Enrolment" options={{ title: "Enrolment" }} />
      <Stack.Screen name="Home" />
      <Stack.Screen name="modal" />
    </Stack>
  );
}
