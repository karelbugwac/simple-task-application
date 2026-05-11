import { deleteTask, getTask } from '@/lib/database';
import { router } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";
import React, { useCallback, useMemo, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { updateTask } from "@/lib/database";
import { SafeAreaView } from "react-native-safe-area-context";

// Define Task type
type Task = {
    id: number;
    title: string;
    description: string | null;
    status: string;
};

export default function TaskScreen() {
    const [tasks, setTasks] = useState<Task[]>([]);

    const taskCountLabel = useMemo(() => {
        const total = tasks.length;
        const finished = tasks.filter((t) => t.status === "Finished").length;
        if (total === 0) return "No tasks yet";
        if (finished === 0) return `${total} task${total === 1 ? "" : "s"}`;
        return `${finished}/${total} finished`;
    }, [tasks]);

    // Fix #1: Added setTasks(data) to update the state
    const loadTask = () => {
        try {
            const data = getTask();
            setTasks(data);
        } catch (error) {
            Alert.alert("Load Error", "Failed to Load the Tasks");
        }
    };

    useFocusEffect(
        useCallback(() => {
            loadTask();
        }, [])
    );

    const handleDelete = (id: number) => {
        try {
            deleteTask(id);
            loadTask();
        } catch (error) {
            Alert.alert("Delete Error", "Failed to Delete Task");
        }
    };

    const handleMarkFinished = (task: Task) => {
        try {
            updateTask(task.id, task.title, task.description, "Finished");
            loadTask();
        } catch (error) {
            Alert.alert("Update Error", "Failed to update task status");
        }
    };

    return (
        <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <Text style={styles.title}>Tasks</Text>
                    <Text style={styles.subtitle}>{taskCountLabel}</Text>
                </View>
                <Pressable style={styles.addButton} onPress={() => router.push("/add-tasks")}>
                    <Text style={styles.addButtonText}>Add</Text>
                </Pressable>
            </View>

            {tasks.length === 0 ? (
                <Text style={styles.emptyText}>No Task Yet</Text>
            ) : (
                <FlatList
                    data={tasks}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <View style={[styles.card, item.status === "Finished" && styles.cardFinished]}>
                            {/* Fix #2: Correct fields — description and status */}
                            <View style={styles.cardTopRow}>
                                <Text style={styles.taskTitle} numberOfLines={1}>{item.title}</Text>
                                <View
                                    style={[
                                        styles.statusPill,
                                        item.status === "Ongoing" && styles.statusPillOngoing,
                                        item.status === "Finished" && styles.statusPillFinished,
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.statusPillText,
                                            item.status === "Finished" && styles.statusPillTextFinished,
                                        ]}
                                    >
                                        {item.status}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.taskDescription} numberOfLines={2}>{item.description}</Text>

                            <View style={styles.actions}>
                                <Pressable
                                    style={styles.detailButton}
                                    onPress={() =>
                                        router.push({
                                            pathname: "/task-detail",
                                            params: {
                                                id: item.id,
                                                title: item.title,
                                                description: item.description,
                                                status: item.status
                                            }
                                        })
                                    }>
                                    {/* Fix #3: Changed style from detailButton to detailButtonText */}
                                    <Text style={styles.detailButtonText}>View Task Details</Text>
                                </Pressable>

                                <Pressable
                                    style={styles.updateButton}
                                    onPress={() =>
                                        router.push({
                                            pathname: "/update-task",
                                            params: {
                                                id: item.id,
                                                title: String(item.title ?? ""),
                                                description: String(item.description ?? ""),
                                                status: String(item.status ?? ""),
                                                _ts: String(Date.now()),
                                            },
                                        })
                                    }
                                >
                                    <Text style={styles.updateButtonText}>Update</Text>
                                </Pressable>

                                <Pressable
                                    style={[
                                        styles.finishButton,
                                        item.status === "Finished" && styles.finishButtonDisabled,
                                    ]}
                                    onPress={() => handleMarkFinished(item)}
                                    disabled={item.status === "Finished"}
                                >
                                    <Text
                                        style={[
                                            styles.finishButtonText,
                                            item.status === "Finished" && styles.finishButtonTextDisabled,
                                        ]}
                                    >
                                        Finished
                                    </Text>
                                </Pressable>

                                <Pressable style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
                                    <Text style={styles.deleteButtonText}>Delete</Text>
                                </Pressable>
                            </View>
                        </View>
                    )}
                />
            )}
        </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 18,
        backgroundColor: "#F5F5F5",
    },
    title: {
        fontSize: 30,
        fontWeight: "800",
        color: "#111111",
    },
    subtitle: {
        fontSize: 13,
        color: "#666666",
        fontWeight: "600",
    },
    header: {
        flexDirection: "row",
        alignItems: "flex-end",
        justifyContent: "space-between",
        marginBottom: 16,
    },
    headerLeft: {
        gap: 2,
    },
    addButton: {
        backgroundColor: "#111111",
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 14,
    },
    addButtonText: {
        color: "#fff",
        fontWeight: "800",
        letterSpacing: 0.2,
    },
    listContent: {
        paddingBottom: 24,
    },
    taskTitle: {
        fontSize: 18,
        fontWeight: "800",
        color: "#111111",
        flex: 1,
    },
    card: {
        backgroundColor: "#FFFFFF",
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: "#E5E5E5",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 2,
    },
    cardFinished: {
        opacity: 0.86,
    },
    cardTopRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 6,
    },
    statusPill: {
        backgroundColor: "#F2F2F2",
        borderWidth: 1,
        borderColor: "#E5E5E5",
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 999,
    },
    statusPillOngoing: {
        backgroundColor: "#EDEDED",
        borderColor: "#DADADA",
    },
    statusPillFinished: {
        backgroundColor: "#111111",
        borderColor: "#111111",
    },
    statusPillText: {
        color: "#111111",
        fontWeight: "800",
        fontSize: 12,
    },
    statusPillTextFinished: {
        color: "#FFFFFF",
    },
    taskDescription: {
        fontSize: 14,
        color: "#475569",
        marginBottom: 14,
        lineHeight: 20,
    },
    actions: {
        flexDirection: "row",
        gap: 10,
        flexWrap: "wrap",
    },
    emptyText: {
        fontSize: 16,
        color: "#64748B",
        marginTop: 20,
    },
    detailButton: {
        backgroundColor: "#333333",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        flexGrow: 1,
        flexShrink: 1,
    },
    detailButtonText: {
        color: "#fff",
        fontWeight: "600",
        textAlign: "center",
        fontSize: 13,
    },
    updateButton: {
        backgroundColor: "#111111",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        flexGrow: 1,
        flexShrink: 1,
    },
    updateButtonText: {
        color: "#FFFFFF",
        fontWeight: "600",
        textAlign: "center",
        fontSize: 13,
    },
    finishButton: {
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#111111",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        flexGrow: 1,
        flexShrink: 1,
    },
    finishButtonDisabled: {
        borderColor: "#AAAAAA",
        backgroundColor: "#F2F2F2",
    },
    finishButtonText: {
        color: "#111111",
        fontWeight: "600",
        textAlign: "center",
        fontSize: 13,
    },
    finishButtonTextDisabled: {
        color: "#777777",
    },
    deleteButton: {
        backgroundColor: "#000000",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        flexGrow: 1,
        flexShrink: 1,
    },
    deleteButtonText: {
        color: "#fff",
        fontWeight: "600",
        textAlign: "center",
        fontSize: 13,
    },
});