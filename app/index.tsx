import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");
  const router = useRouter();

  // Charger les tâches sauvegardées
  useEffect(() => {
    const loadTasks = async () => {
      const saved = await AsyncStorage.getItem("tasks");
      if (saved) setTasks(JSON.parse(saved));
    };
    loadTasks();
  }, []);

  // Sauvegarder les tâches à chaque changement
  useEffect(() => {
    AsyncStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim().length === 0) return;
    const newItem: Task = { id: Date.now().toString(), title: newTask, completed: false };
    setTasks([...tasks, newItem]);
    setNewTask("");
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Ma ToDo List</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Nouvelle tâche..."
          value={newTask}
          onChangeText={setNewTask}
          style={styles.input}
        />
        <Button title="Ajouter" onPress={addTask} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.task}
            onPress={() => router.push(`/task/${item.id}`)}
          >
            <Text style={[styles.taskText, item.completed && { textDecorationLine: "line-through" }]}>
              {item.title}
            </Text>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f0f0f0" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  inputContainer: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  input: { flex: 1, borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 8, marginRight: 8 },
  task: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "#fff", padding: 10, marginVertical: 4, borderRadius: 8 },
  taskText: { fontSize: 16 },
  delete: { color: "red", fontSize: 18 },
});