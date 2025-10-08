import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, Switch, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams, useRouter } from "expo-router";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function TaskDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [task, setTask] = useState<Task | null>(null);
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    const loadTask = async () => {
      const saved = await AsyncStorage.getItem("tasks");
      if (saved) {
        const allTasks: Task[] = JSON.parse(saved);
        const found = allTasks.find(t => t.id === id);
        if (found) {
          setTask(found);
          setTitle(found.title);
          setCompleted(found.completed);
        }
      }
    };
    loadTask();
  }, [id]);

  const saveTask = async () => {
    const saved = await AsyncStorage.getItem("tasks");
    if (saved) {
      const allTasks: Task[] = JSON.parse(saved);
      const updated = allTasks.map(t =>
        t.id === id ? { ...t, title, completed } : t
      );
      await AsyncStorage.setItem("tasks", JSON.stringify(updated));
      router.back(); // Retour à la liste
    }
  };

  if (!task) return <Text>Chargement...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛠 Modifier la tâche</Text>

      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
      />

      <View style={styles.row}>
        <Text>Terminée :</Text>
        <Switch value={completed} onValueChange={setCompleted} />
      </View>

      <Button title="💾 Sauvegarder" onPress={saveTask} />
      <Button title="↩ Retour" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 10 },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 20 },
});