import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

const TASKS: Task[] = [
  { id: "1", text: "Do laundry", completed: true },
  { id: "2", text: "Go to gym", completed: false },
  { id: "3", text: "Walk dog", completed: true },
];

export default function ToDoList() {
  return (
    <ScrollView
      contentContainerStyle={styles.listContent}
      showsVerticalScrollIndicator={false}
    >
      {TASKS.map((task) => (
        <Pressable key={task.id}>
          <View style={[styles.task, task.completed ? styles.completed : null]}>
            <Text style={styles.taskText}>{task.text}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 12,
  },
  task: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#cfcfcf",
    borderRadius: 10,
    marginBottom: 10,
  },
  completed: {
    backgroundColor: "#e6e6e6",
  },
  taskText: {
    fontSize: 16,
  },
});
