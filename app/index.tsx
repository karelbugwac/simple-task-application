import { initDatabase } from "@/lib/database";
import { router } from "expo-router";
import { useEffect } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {

  //useEffect
  useEffect (() => {
    try {
        initDatabase();
    } catch (error) {
        Alert.alert("Database Error", "Failed to initialize database");
    }
}, [])

    return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
    <View style={styles.container}>
    <Text style={styles.title}>Mini Task Application</Text>
    <Pressable style={styles.button} onPress={() => router.push("/tasks")}>
    <Text style={styles.buttonText}>Open Tasks</Text>
    </Pressable>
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
      justifyContent: "center",
      alignItems: "center",
      padding: 24,
      backgroundColor: "#F5F5F5",
    },
    title: {
      fontSize: 34,
      fontWeight: "800",
      marginBottom: 16,
      color: "#111111",
    },
    button: {
      backgroundColor: "#111111",
      paddingHorizontal: 18,
      paddingVertical: 12,
      borderRadius: 14,
    },
    buttonText: {
      color: "#fff",
      fontWeight: "700",
    }
});