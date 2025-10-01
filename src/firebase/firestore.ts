import { collection, doc, onSnapshot, query, where, addDoc, deleteDoc, getDoc, orderBy } from 'firebase/firestore';
import { db } from './config';

export type ProjectDoc = {
  id: string;
  name: string;
};

export type TaskDoc = {
  id: string;
  title: string;
  projectId: string;
  createdAt?: number;
};

export function subscribeProjects(cb: (projects: ProjectDoc[]) => void) {
  const ref = collection(db, 'projects');
  return onSnapshot(ref, (snap) => {
    const items: ProjectDoc[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
    cb(items);
  });
}

export function subscribeTasks(projectId: string, cb: (tasks: TaskDoc[]) => void) {
  const ref = collection(db, 'tasks');
  const q = query(ref, where('projectId', '==', projectId), orderBy('createdAt', 'asc'));
  return onSnapshot(q, (snap) => {
    const items: TaskDoc[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
    cb(items);
  });
}

export function subscribeProject(projectId: string, cb: (project: ProjectDoc | null) => void) {
  const ref = doc(db, 'projects', projectId);
  return onSnapshot(ref, (snap) => {
    if (!snap.exists()) {
      cb(null);
      return;
    }
    cb({ id: snap.id, ...(snap.data() as any) });
  });
}

export async function addTask(projectId: string, title: string) {
  const ref = collection(db, 'tasks');
  await addDoc(ref, { title, projectId, createdAt: Date.now() });
}

export async function deleteTask(taskId: string) {
  await deleteDoc(doc(db, 'tasks', taskId));
}

export async function getProject(projectId: string) {
  const snap = await getDoc(doc(db, 'projects', projectId));
  return snap.exists() ? ({ id: snap.id, ...(snap.data() as any) } as ProjectDoc) : null;
}

