import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";

type Props = NativeStackScreenProps<any, "Departemen">;

const DivisionScreen: React.FC<Props> = ({ navigation, route }) => {
    const selectedDept = route.params?.selectedDept;

    const allDepartments = [
        { id: "1", name: "IT", icon: "laptop-outline", color: "#3b82f6", employeeCount: 15, description: "Information Technology" },
        { id: "2", name: "HR", icon: "people-outline", color: "#ec4899", employeeCount: 8, description: "Human Resources" },
        { id: "3", name: "Finance", icon: "cash-outline", color: "#10b981", employeeCount: 12, description: "Finance Department" },
        { id: "4", name: "Marketing", icon: "megaphone-outline", color: "#f59e0b", employeeCount: 10, description: "Marketing Division" },
    ];

    const goToEmployeeScreen = (dept: any) => {
        navigation.navigate("Employee", {
            departmentId: dept.id,
            departmentName: dept.name,
            departmentColor: dept.color,
            departmentIcon: dept.icon,
        });
    };

    const renderDepartmentDetail = () => (
        <ScrollView style={styles.content}>
            <View style={styles.detailContainer}>
                <View style={[styles.detailHeader, { backgroundColor: selectedDept.color }]}>
                    <Ionicons name={selectedDept.icon} size={60} color="#ffffff" />
                    <Text style={styles.detailTitle}>{selectedDept.name}</Text>
                    <Text style={styles.detailDesc}>{selectedDept.description}</Text>
                </View>

                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statNumber}>{selectedDept.employeeCount}</Text>
                        <Text style={styles.statLabel}>Employees</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={[styles.viewEmployeeBtn, { backgroundColor: selectedDept.color }]}
                    onPress={() => goToEmployeeScreen(selectedDept)}
                >
                    <Text style={styles.viewEmployeeBtnText}>View Employees</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );

    const renderAllDepartments = () => (
        <FlatList
            data={allDepartments}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={styles.departmentItem}
                    onPress={() => navigation.setParams({ selectedDept: item })}
                >
                    <View style={[styles.itemIconBox, { backgroundColor: item.color }]}>
                        <Ionicons name={item.icon} size={28} color="#ffffff" />
                    </View>

                    <View style={styles.itemContent}>
                        <Text style={styles.itemName}>{item.name}</Text>
                        <Text style={styles.itemDesc}>{item.description}</Text>
                        <Text style={styles.itemEmployees}>{item.employeeCount} employees</Text>
                    </View>

                    <Ionicons name="chevron-forward" size={24} color="#1d04d9ff" />
                </TouchableOpacity>
            )}
            contentContainerStyle={styles.listContent}
        />
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <View style={styles.backButtonContainer}>
                        <Ionicons name="arrow-back" size={20} color="#1d04d9ff" />
                        <Text style={styles.backButton}>Back</Text>
                    </View>
                </TouchableOpacity>

                <Text style={styles.headerTitle}>Division</Text>
                <View style={{ width: 70 }} />
            </View>

            {/* FIX FINAL TANPA ERROR */}
            {selectedDept ? renderDepartmentDetail() : renderAllDepartments()}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f8fafc" },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 16,
        paddingHorizontal: 20,
        backgroundColor: "#ffffff",
        borderBottomWidth: 1,
        borderBottomColor: "#e2e8f0",
    },
    backButtonContainer: { flexDirection: "row", alignItems: "center", gap: 4 },
    backButton: { fontSize: 16, fontWeight: "600", color: "#1d04d9ff" },
    headerTitle: { fontSize: 20, fontWeight: "bold", color: "#333" },

    content: { flex: 1 },
    detailContainer: { padding: 20 },

    detailHeader: { borderRadius: 20, paddingVertical: 40, alignItems: "center", marginBottom: 24 },
    detailTitle: { fontSize: 28, fontWeight: "bold", color: "#fff" },
    detailDesc: { fontSize: 14, color: "rgba(255,255,255,0.9)" },

    statsContainer: { flexDirection: "row", marginBottom: 24 },
    statBox: {
        flex: 1,
        backgroundColor: "#ffffff",
        borderRadius: 16,
        paddingVertical: 20,
        alignItems: "center",
    },
    statNumber: { fontSize: 32, fontWeight: "bold", color: "#1d04d9ff" },
    statLabel: { fontSize: 14, color: "#64748b" },

    viewEmployeeBtn: { paddingVertical: 16, borderRadius: 12, alignItems: "center" },
    viewEmployeeBtnText: { color: "#ffffff", fontSize: 16, fontWeight: "600" },

    listContent: { padding: 20 },

    departmentItem: {
        backgroundColor: "#ffffff",
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: "row",
        alignItems: "center",
    },
    itemIconBox: {
        width: 56,
        height: 56,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 16,
    },

    itemContent: { flex: 1 },

    itemName: { fontSize: 16, fontWeight: "600", color: "#333" },
    itemDesc: { fontSize: 12, color: "#64748b" },
    itemEmployees: { fontSize: 12, color: "#94a3b8" },
});

export default DivisionScreen;
