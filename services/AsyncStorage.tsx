import AsyncStorage from "@react-native-async-storage/async-storage";
import { AsyncHandler } from '../helpers/AsyncHandler';

type Task = { id: number; task: string; finished: boolean };

export async function saveTasks(data: Task[]) {
  await AsyncHandler(async () => {
    await AsyncStorage.setItem('tasks', JSON.stringify(data));
  });
}

export async function fetchTasks() {
  return await AsyncHandler(async () => {
    const raw = await AsyncStorage.getItem('tasks');
    return raw != null ? JSON.parse(raw) as Task[] : [];
  });
}
