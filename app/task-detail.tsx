import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

export default function TaskDetail() {
    const params = useLocalSearchParams<{
        id?: string | string[];
        title?: string | string[];
        description?: string | string[];
        status?: string | string[];
    }>();

    const getParam = (value: unknown) => {
        if (Array.isArray(value)) return value[0] ?? "";
        if (typeof value === "string") return value;
        return "";
    };

    const id = getParam((params as unknown as Record<string, unknown>).id);
    const title = getParam((params as unknown as Record<string, unknown>).title);
    const description = getParam((params as unknown as Record<string, unknown>).description);
    const status = getParam((params as unknown as Record<string, unknown>).status);

    return (
        <SafeAreaView style={styles.safe} edges={["top"]}>
        <View style={styles.container}>
            <View style={styles.topBar}>
                <Pressable style={styles.backButton} onPress={() => router.back()}>
                    <Ionicons name="chevron-back" size={18} color="#111111" />
                    <Text style={styles.backText}>Back</Text>
                </Pressable>
                <Text style={styles.topTitle}>Task Detail</Text>
                <View style={styles.topBarSpacer} />
            </View>

            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle} numberOfLines={2}>{title || "Untitled Task"}</Text>
                    <View
                        style={[
                            styles.statusPill,
                            status === "Ongoing" && styles.statusPillOngoing,
                            status === "Finished" && styles.statusPillFinished,
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusPillText,
                                status === "Finished" && styles.statusPillTextFinished,
                            ]}
                        >
                            {status || "Pending"}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.row}>
                    <Text style={styles.label}>ID</Text>
                    <Text style={styles.valueMono}>{id || "-"}</Text>
                </View>

                <Text style={styles.labelBlock}>Description</Text>
                <Text style={styles.valueBlock}>{description || "—"}</Text>
            </View>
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
    topBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 14,
    },
    backButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingVertical: 8,
        paddingHorizontal: 10,
        borderRadius: 12,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E5E5E5",
    },
    backText: {
        color: "#111111",
        fontWeight: "800",
        fontSize: 13,
    },
    topTitle: {
        fontSize: 16,
        fontWeight: "900",
        color: "#111111",
    },
    topBarSpacer: {
        width: 64,
    },
    card: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E5E5E5",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.06,
        shadowRadius: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 10,
    },
    cardTitle: {
        flex: 1,
        fontSize: 20,
        fontWeight: "900",
        color: "#111111",
        lineHeight: 26,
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
        fontWeight: "900",
        fontSize: 12,
    },
    statusPillTextFinished: {
        color: "#FFFFFF",
    },
    divider: {
        height: 1,
        backgroundColor: "#EEEEEE",
        marginVertical: 14,
    },
    row: {
        flexDirection: "row",
        alignItems: "baseline",
        justifyContent: "space-between",
        gap: 10,
    },
    label: {
        fontSize: 12,
        fontWeight: "800",
        color: "#666666",
        textTransform: "uppercase",
        letterSpacing: 0.8,
    },
    valueMono: {
        fontSize: 16,
        color: "#111111",
        fontWeight: "800",
    },
    labelBlock: {
        fontSize: 12,
        fontWeight: "800",
        color: "#666666",
        textTransform: "uppercase",
        letterSpacing: 0.8,
        marginTop: 14,
    },
    valueBlock: {
        fontSize: 16,
        color: "#111111",
        marginTop: 6,
        lineHeight: 22,
    },
});