import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Mes Tâches" }} />
      <Stack.Screen name="task/[id]" options={{ title: "Détail de la tâche" }} />
    </Stack>
  );
}