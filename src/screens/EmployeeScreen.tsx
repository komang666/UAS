import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";

const names = ['Anna Wijaya', 'Dek Niko', 'Carla Putri', 'Deni Pratama', 'Eka Saputra', 'Fitri Rahayu', 'Gunawan Lim', 'Hana Kusuma', 'Indra Permana', 'Julia Stephanie', 'Kevin Adiputra', 'Linda Sari', 'Michael Tan', 'Natalia Dewi', 'Oscar Wijaya'];
const positions = ['Software Engineer', 'HR Manager', 'Marketing Lead', 'UI/UX Designer', 'Product Manager', 'Finance Analyst', 'Senior Developer', 'Content Writer', 'Data Scientist', 'Business Analyst', 'DevOps Engineer', 'QA Tester', 'Project Manager', 'Graphic Designer', 'System Administrator'];
const cities = ['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Semarang', 'Medan', 'Makassar', 'Malang', 'Denpasar', 'Palembang', 'Bogor', 'Tangerang', 'Bekasi', 'Solo', 'Pontianak'];
const statuses = ['Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active', 'Active', 'Active', 'Inactive', 'Active'];

// PENTING: Setiap 5 karyawan = 1 departemen (id: 1–4)
const employees = names.map((name, index) => ({
    id: String(index + 1),
    name,
    divisionId: String((index % 4) + 1),
    status: statuses[index],
    biodata: {
        age: 24 + (index % 12),
        email: name.toLowerCase().replace(/ /g, ".") + "@email.com",
        phone: `08${12 + (index % 7)}${index}000${111 + index}`,
        address: `Jl. ${['Sudirman', 'Diponegoro', 'Gatot Subroto', 'Merdeka', 'Asia Afrika'][index % 5]} No. ${10 + index}, ${cities[index]}`,
        position: positions[index]
    }
}));

const EmployeeScreen = ({ navigation, route }: any) => {
    const { departmentId, departmentName } = route.params;

    const [openId, setOpenId] = useState<string | null>(null);

    const filteredEmployees = employees.filter(
        (emp) => emp.divisionId === departmentId
    );

    const toggleDropdown = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    const renderItem = ({ item }: any) => (
        <View style={styles.itemContainer}>
            <View style={styles.labelRow}>
                <Text style={styles.employeeName}>{item.name}</Text>

                <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <View
                        style={[
                            styles.statusBadge,
                            { backgroundColor: item.status === "Active" ? "#19c37d" : "#ef4444" },
                        ]}
                    >
                        <Text style={styles.statusText}>{item.status}</Text>
                    </View>

                    <TouchableOpacity onPress={() => toggleDropdown(item.id)}>
                        <Ionicons
                            name="ellipsis-vertical-outline"
                            size={26}
                            color="#000"
                            style={{ marginLeft: 8 }}
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {openId === item.id && (
                <View style={styles.dropdown}>
                    <Text style={styles.dropdownTitle}>Biodata</Text>
                    <Text style={styles.dropdownText}>Nama: {item.name}</Text>
                    <Text style={styles.dropdownText}>Posisi: {item.biodata.position}</Text>
                    <Text style={styles.dropdownText}>Usia: {item.biodata.age}</Text>
                    <Text style={styles.dropdownText}>Email: {item.biodata.email}</Text>
                    <Text style={styles.dropdownText}>Telepon: {item.biodata.phone}</Text>
                    <Text style={styles.dropdownText}>Alamat: {item.biodata.address}</Text>
                </View>
            )}
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={27} color="#1d04d9ff" />
                </TouchableOpacity>

                <Text style={styles.header}>
                    {departmentName} Department
                </Text>

                <View style={{ width: 30 }} />
            </View>

            <FlatList
                data={filteredEmployees}
                keyExtractor={(item) => item.id}
                renderItem={renderItem}
                contentContainerStyle={styles.listContent}
                ItemSeparatorComponent={() => <View style={styles.separator} />}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f1f5f9" },
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingTop: 30,
        paddingBottom: 18,
        justifyContent: "space-between",
    },
    header: { fontSize: 22, fontWeight: "bold", color: "#1d04d9ff" },
    listContent: { paddingHorizontal: 16, paddingBottom: 32 },
    itemContainer: {
        backgroundColor: "#fff",
        paddingVertical: 20,
        paddingHorizontal: 18,
        borderRadius: 16,
        elevation: 3,
    },
    labelRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
    employeeName: { fontSize: 18, fontWeight: "600", color: "#22223b" },
    statusBadge: {
        borderRadius: 20,
        paddingVertical: 5,
        paddingHorizontal: 16,
    },
    statusText: { color: "#fff", fontWeight: "bold" },
    separator: { height: 14 },
    dropdown: {
        backgroundColor: "#e3eafe",
        marginTop: 12,
        borderRadius: 12,
        padding: 16,
    },
    dropdownTitle: { fontWeight: "bold", fontSize: 15, color: "#1d04d9ff", marginBottom: 8 },
    dropdownText: { fontSize: 14, marginBottom: 6, color: "#333" },
});

export default EmployeeScreen;
