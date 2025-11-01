import { Pressable, View, Text, StyleSheet, TextInput } from 'react-native';
import { useState, useEffect } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { saveTasks, fetchTasks } from '../services/AsyncStorage';

type Task = {
    id: number;
    task: string;
    finished: boolean;
};

export default function TaskList() {
    const [tasks, setTasks] = useState<Task[]>([
        { id: 1, task: 'Tehtävä 1', finished: true },
        { id: 2, task: 'Tehtävä 2', finished: false },
    ]);
    const [newTask, setNewTask] = useState<string>('');

    useEffect(() => {
        (async () => {
            const data = await fetchTasks();
            if (data) setTasks(data);
        })();
    }, []);

    useEffect(() => {
        saveTasks(tasks);
    }, [tasks]);

    const openTasks = tasks.filter(e => !e.finished);
    const finishedTasks = tasks.filter(e => e.finished);

    function closeTask(id: number) {
        setTasks(prev => prev.map(t => (t.id === id ? { ...t, finished: true } : t)));
    }

    function openTask(id: number) {
        setTasks(prev => prev.map(t => (t.id === id ? { ...t, finished: false } : t)));
    }

    function addTask(task: string) {
        const t = task.trim();
        setTasks(prev => [...prev, { id: Date.now(), task: t, finished: false }]);
        setNewTask('');
    }

    function deleteTask(id: number) {
        setTasks(prev => prev.filter(e => e.id !== id));
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headline}>Todo list</Text>

            <View style={styles.inputArea}>
                <TextInput value={newTask} onChangeText={setNewTask} placeholder="Write task" style={styles.input} />
                <Pressable style={styles.button} onPress={() => addTask(newTask)}>
                    <Text style={styles.buttonText}>Save</Text>
                </Pressable>
            </View>

            <View style={styles.taskArea}>
                <Text style={styles.smallHeadline}>Avoimet tehtävät</Text>
                {openTasks.length === 0 && <Text>Ei avoimia tehtäviä</Text>}
                {openTasks.map(e => (
                    <Pressable
                        style={styles.task}
                        key={e.id}
                        onPress={() => closeTask(e.id)}
                    >
                        <Text>{e.task}</Text>
                        <Pressable onLongPress={() => deleteTask(e.id)} style={styles.deleteButton}>
                            <Ionicons name="trash" size={12} color="#fff" />
                        </Pressable>
                    </Pressable>
                ))}
                <Text style={styles.smallHeadline}>Valmiit</Text>
                {finishedTasks.length === 0 && <Text>Ei suljettuja tehtäviä</Text>}
                {finishedTasks.map(e => (
                    <Pressable
                        style={styles.doneTask}
                        key={e.id}
                        onPress={() => openTask(e.id)}
                    >
                        <Text style={styles.doneText}>{e.task}</Text>
                        <Pressable onLongPress={() => deleteTask(e.id)} style={styles.deleteButton}>
                            <Ionicons name="trash" size={12} color="#fff" />
                        </Pressable>
                    </Pressable>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        paddingTop: '10%',
        alignItems: 'center',
    },
    headline: {
        fontWeight: 'bold',
        fontSize: 25,
        marginBottom: '5%',
        color: '#fff',
    },
    smallHeadline: {
        fontWeight: 'bold',
        fontSize: 12,
        marginTop: '1%',
        marginBottom: '1%',
        color: '#fff',
    },
    inputArea: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '80%',
        gap: 8,
        marginBottom: '5%',
    },
    input: {
        flex: 1,
        backgroundColor: '#ffffffff',
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: '4%',
        paddingVertical: '2%',
        height: 45,
    },
    button: {
        backgroundColor: '#ffb703',
        borderRadius: 8,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: '5%',
        height: 45,
        elevation: 5,
    },
    buttonText: {
        fontWeight: '600',
        color: '#1a1a1a',
    },
    taskArea: {
        width: '100%',
        alignItems: 'center',
    },
    task: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '80%',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: '2%',
        paddingHorizontal: '4%',
        marginVertical: '1%',
        elevation: 15,
    },
    doneTask: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '80%',
        backgroundColor: '#ffffff',
        borderWidth: 1,
        borderRadius: 8,
        paddingVertical: '2%',
        paddingHorizontal: '4%',
        marginVertical: '1%',
        elevation: 15,
    },

    doneText: {
        textDecorationLine: 'line-through',
    },
    deleteButton: {
        backgroundColor: '#d11a2a',
        borderRadius: 8,
        padding: 6,
    },
});
