import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import ToDoForm from "./ToDoForm";
import ToDoList from "./ToDoList";

export default function Index() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>My To Do List</Text>

      <View style={styles.body}>
        <ToDoList />
      </View>

      <ToDoForm />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  body: {
    flex: 1,
  },
});
