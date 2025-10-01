import React, { useEffect, useLayoutEffect, useMemo, useState, useCallback } from 'react';
import { View, Text, FlatList, TextInput, Button, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { addTask, deleteTask, subscribeTasks, subscribeProject, TaskDoc } from '../firebase/firestore';
import { useSelectedProject } from '../context/SelectedProjectContext';
import { useNavigation } from '@react-navigation/native';

export default function TasksScreen() {
  const navigation = useNavigation<any>();
  const { selectedProject } = useSelectedProject();
  const [tasks, setTasks] = useState<TaskDoc[]>([]);
  const [input, setInput] = useState('');

  useLayoutEffect(() => {
    navigation.setOptions({ title: selectedProject ? selectedProject.name : 'Tasks' });
  }, [navigation, selectedProject]);

  useEffect(() => {
    if (!selectedProject) return;
    const unsubTasks = subscribeTasks(selectedProject.id, setTasks);
    const unsubProject = subscribeProject(selectedProject.id, (project) => {
      if (!project) {
        Alert.alert('Project deleted', 'This project was removed. Returning to Projects.', [
          { text: 'OK', onPress: () => navigation.navigate('Projects' as never) }
        ]);
      }
    });
    return () => {
      unsubTasks();
      unsubProject();
    };
  }, [selectedProject, navigation]);

  const onAdd = useCallback(async () => {
    if (!selectedProject) return;
    const title = input.trim();
    if (!title) return;
    await addTask(selectedProject.id, title);
    setInput('');
  }, [input, selectedProject]);

  const onDelete = useCallback(async (taskId: string) => {
    await deleteTask(taskId);
  }, []);

  if (!selectedProject) {
    return (
      <View style={styles.center}>
        <Text>Select a project from Projects tab.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}> 
        <TextInput
          style={styles.input}
          placeholder="New task title"
          value={input}
          onChangeText={setInput}
        />
        <Button title="Add" onPress={onAdd} />
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskTitle}>{item.title}</Text>
            <TouchableOpacity onPress={() => onDelete(item.id)}>
              <Text style={styles.delete}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={<Text style={styles.empty}>No tasks found for this project.</Text>}
        contentContainerStyle={tasks.length === 0 ? styles.center : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', gap: 8, marginBottom: 12, alignItems: 'center' },
  input: { flex: 1, borderWidth: 1, borderColor: '#ddd', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 10 },
  taskItem: { paddingVertical: 12, paddingHorizontal: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  taskTitle: { fontSize: 16 },
  delete: { color: '#c00', fontWeight: '600' },
  sep: { height: 1, backgroundColor: '#eee' },
  empty: { color: '#666' }
});


