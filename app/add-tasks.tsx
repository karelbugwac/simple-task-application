import { addTask } from '@/lib/database';
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const statusOptions = ["Pending", "Ongoing", "Finished"];
export default function addTaskScreen() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState<(typeof statusOptions)[number]>("Pending");
    const [showSavedToast, setShowSavedToast] = useState(false);
    const toastAnim = useRef(new Animated.Value(0)).current;
    const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
        };
    }, []);

    useFocusEffect(
        useCallback(() => {
            // keep inputs clean every time you open this screen
            setShowSavedToast(false);
            setTitle("");
            setDescription("");
            setStatus("Pending");
        }, [])
    );

    const handleSave = async () => {
        try {
                if(!title.trim()){
                    throw new Error("Task title is required");
                }
                //call the addTask Function from database file
                addTask(title, description, status);

                setShowSavedToast(true);
                toastAnim.setValue(0);
                Animated.timing(toastAnim, {
                    toValue: 1,
                    duration: 220,
                    useNativeDriver: true,
                }).start();

                if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
                toastTimeoutRef.current = setTimeout(() => {
                    // clear inputs before leaving so when you come back it's clean
                    setTitle("");
                    setDescription("");
                    setStatus("Pending");
                    // go to Tasks
                    router.replace("/tasks");
                }, 900);
        } catch (error) {
            Alert.alert("Error", error instanceof Error ? error.message: "Something Went Wrong");
        }}

        return (
        <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.container}>
            <Text style={styles.title}>Add Task</Text>

    <TextInput
    style={styles.input}
    placeholder="Enter task title"
    placeholderTextColor="#94A3B8"
    value={title}
    onChangeText={setTitle}
    />

    <TextInput
    style={[styles.input, styles.textArea]}
    placeholder="Enter task description"
    placeholderTextColor="#94A3B8"
    value={description}
    onChangeText={setDescription}
    />

    <Text style={styles.label}>Select Status</Text>
    <View style={styles.statusContainer}>
        {statusOptions.map((option) =>(
            <Pressable
            key = {option}
            style={[
            styles.statusButton,
            status === option && styles.statusButtonActive,
            ]}
            onPress={() => setStatus(option)}
            >
                <Text
                style={[
                styles.statusButtonText,
                status === option && styles.statusButtonTextActive,
                ]}
                >{option}</Text>
                </Pressable>
            ))}
        </View>
        <Pressable style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Save Task</Text>
        </Pressable>

        {showSavedToast && (
            <Animated.View
                pointerEvents="none"
                style={[
                    styles.toast,
                    {
                        opacity: toastAnim,
                        transform: [
                            {
                                translateY: toastAnim.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: [14, 0],
                                }),
                            },
                        ],
                    },
                ]}
            >
                <Ionicons name="checkmark-circle" size={18} color="#FFFFFF" />
                <Text style={styles.toastText}>Saved</Text>
            </Animated.View>
        )}
        </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: "#F5F5F5",
    },
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#F5F5F5",
    },
    title: {
        fontSize: 26,
        fontWeight: "800",
        marginBottom: 16,
        color: "#111111",

    },
    input: {
        borderWidth: 1,
        borderColor: "#E5E5E5",
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 12,
        marginBottom: 16,
        color: "#111111",
    },
    textArea: {
        minHeight: 100,
        textAlignVertical: "top",
    },
    button: {
        backgroundColor: "#111111",
        paddingVertical: 14,
        borderRadius: 16,
    },
    buttonText: {
        color: "#fff",
        textAlign: "center",
        fontWeight: "600",
    },
    toast: {
        position: "absolute",
        left: 24,
        right: 24,
        top: "50%",
        marginTop: -24,
        backgroundColor: "#111111",
        borderRadius: 16,
        paddingVertical: 12,
        paddingHorizontal: 14,
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.18,
        shadowRadius: 14,
        elevation: 6,
    },
    toastText: {
        color: "#FFFFFF",
        fontWeight: "800",
        letterSpacing: 0.3,
    },
    label:{
        fontSize: 16,
        fontWeight: "800",
        marginBottom: 10,
        color: "#111111",
    },
   statusButton: {
    flex: 1,           
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center", 
},
    statusButtonActive: {
        backgroundColor: "#111827",
        borderColor: "#111827",
    },
   statusContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
},
    statusButtonText: {
        color: "#0F172A",
        fontWeight: "600",
    },
    statusButtonTextActive:{
        color: "#fff",
    },
});
