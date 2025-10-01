import React, { useEffect, useMemo, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { subscribeProjects, ProjectDoc, subscribeTasks } from '../firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import { useSelectedProject } from '../context/SelectedProjectContext';

type ProjectWithCount = ProjectDoc & { taskCount: number };

export default function ProjectsScreen() {
  const navigation = useNavigation<any>();
  const { setSelectedProject } = useSelectedProject();
  const [projects, setProjects] = useState<ProjectDoc[]>([]);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeProjects((items) => {
      setProjects(items);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  // subscribe to each project's tasks for live counts
  useEffect(() => {
    const unsubs = projects.map((p) =>
      subscribeTasks(p.id, (tasks) => {
        setCounts((prev) => ({ ...prev, [p.id]: tasks.length }));
      })
    );
    return () => {
      unsubs.forEach((u) => u());
    };
  }, [projects]);

  const data: ProjectWithCount[] = useMemo(
    () => projects.map((p) => ({ ...p, taskCount: counts[p.id] ?? 0 })),
    [projects, counts]
  );

  const onPressProject = useCallback(
    (project: ProjectDoc) => {
      setSelectedProject({ id: project.id, name: project.name });
      navigation.navigate('Tasks' as never);
    },
    [navigation, setSelectedProject]
  );

  if (loading) {
    return (
      <View style={styles.center}> 
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onPressProject(item)}>
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.count}>{item.taskCount} tasks</Text>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
        ListEmptyComponent={<Text style={styles.empty}>No projects found.</Text>}
        contentContainerStyle={data.length === 0 ? styles.center : undefined}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  item: { padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 16, fontWeight: '600' },
  count: { fontSize: 14, color: '#666' },
  sep: { height: 1, backgroundColor: '#eee', marginLeft: 16 },
  empty: { color: '#666' }
});


