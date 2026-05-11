import { updateTask } from "@/lib/database";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { Alert, Animated, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const statusOptions = ["Pending", "Ongoing", "Finished"] as const;
type StatusOption = (typeof statusOptions)[number];

export default function UpdateTaskScreen() {
  const params = useLocalSearchParams<{
    id?: string;
    title?: string;
    description?: string;
    status?: string;
  }>();

  const getParam = (value: unknown) => {
    if (Array.isArray(value)) return value[0] ?? "";
    if (typeof value === "string") return value;
    return "";
  };

  const idParam = getParam((params as unknown as Record<string, unknown>).id);
  const titleParam = getParam((params as unknown as Record<string, unknown>).title);
  const descriptionParam = getParam((params as unknown as Record<string, unknown>).description);
  const statusParam = getParam((params as unknown as Record<string, unknown>).status);

  const taskId = useMemo(() => Number(idParam || "0"), [idParam]);
  const initialStatus = useMemo<StatusOption>(() => {
    const candidate = (statusParam || "Pending") as StatusOption;
    return statusOptions.includes(candidate) ? candidate : "Pending";
  }, [statusParam]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<StatusOption>("Pending");
  const [showSavedToast, setShowSavedToast] = useState(false);
  const toastAnim = useMemo(() => new Animated.Value(0), []);

  // When navigating to the same screen with different params, keep state in sync.
  useEffect(() => {
    setTitle(titleParam);
    setDescription(descriptionParam);
    setStatus(initialStatus);
    setShowSavedToast(false);
    toastAnim.setValue(0);
  }, [titleParam, descriptionParam, initialStatus]);

  const handleUpdate = () => {
    try {
      if (!taskId || Number.isNaN(taskId)) {
        throw new Error("Invalid task id");
      }
      if (!title.trim()) {
        throw new Error("Task title is required");
      }

      updateTask(taskId, title, description, status);
      setShowSavedToast(true);
      toastAnim.setValue(0);
      Animated.timing(toastAnim, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }).start();

      setTimeout(() => {
        router.replace("/tasks");
      }, 900);
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Something went wrong");
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
    <View style={styles.container}>
      <Text style={styles.title}>Update Task</Text>
      <Text style={styles.subtitle}>Edit details, then save.</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter task title"
        placeholderTextColor="#9CA3AF"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter task description"
        placeholderTextColor="#9CA3AF"
        value={description}
        onChangeText={setDescription}
      />

      <Text style={styles.label}>Select Status</Text>
      <View style={styles.statusContainer}>
        {statusOptions.map((option) => (
          <Pressable
            key={option}
            style={[styles.statusButton, status === option && styles.statusButtonActive]}
            onPress={() => setStatus(option)}
          >
            <Text style={[styles.statusButtonText, status === option && styles.statusButtonTextActive]}>
              {option}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.button} onPress={handleUpdate}>
        <Text style={styles.buttonText}>Update Task</Text>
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
          <Text style={styles.toastText}>UPDATED SUCCESSFULLY</Text>
        </Animated.View>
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
    padding: 20,
    backgroundColor: "#F5F5F5",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 16,
    color: "#111111",
  },
  subtitle: {
    fontSize: 13,
    color: "#666666",
    fontWeight: "600",
    marginTop: -10,
    marginBottom: 16,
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
  label: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
    color: "#111111",
  },
  statusContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 20,
  },
  statusButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  statusButtonActive: {
    backgroundColor: "#111111",
    borderColor: "#111111",
  },
  statusButtonText: {
    color: "#111111",
    fontWeight: "800",
  },
  statusButtonTextActive: {
    color: "#FFFFFF",
  },
  button: {
    backgroundColor: "#111111",
    paddingVertical: 14,
    borderRadius: 16,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "800",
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
});

