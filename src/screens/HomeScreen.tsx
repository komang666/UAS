import React from "react";
import { View, Text, ScrollView, StyleSheet, Dimensions, TouchableOpacity } from "react-native";
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";
import BrandComponents from "../components/BrandComponent";

type MainTabParamList = {
    Home: undefined;
    Departemen: undefined;
};

type HomeScreenProps = BottomTabScreenProps<MainTabParamList, 'Home'>;

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.75;

// Data karyawan yang kontraknya akan berakhir
const contractExpiring = [
    { id: '1', name: 'Budi Santoso', position: 'HR Manager', expiryDate: '31 Des 2024', daysLeft: 36 },
    { id: '2', name: 'Fitri Rahayu', position: 'Finance Analyst', expiryDate: '15 Jan 2025', daysLeft: 51 },
    { id: '3', name: 'Julia Stephanie', position: 'Business Analyst', expiryDate: '28 Jan 2025', daysLeft: 64 },
    { id: '4', name: 'Natalia Dewi', position: 'Graphic Designer', expiryDate: '10 Feb 2025', daysLeft: 77 },
];

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
    return (
        <ScrollView contentContainerStyle={styles.scrollContent}>
            <SafeAreaView style={styles.container}>

                {/* Header */}
                <View style={styles.header}>
                    <BrandComponents />
                </View>

                {/* Announcement Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Announcement</Text>

                    <ScrollView
                        contentContainerStyle={styles.horizontalScrollContent}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                    >
                        {contractExpiring.map((employee) => (
                            <View key={employee.id} style={styles.announcementCard}>

                                {/* Header Card */}
                                <View style={styles.announcementHeader}>
                                    <Ionicons name="warning" size={24} color="#f59e0b" />
                                    <Text style={styles.announcementBadge}>Contract Expiring</Text>
                                </View>

                                {/* Body Card */}
                                <View style={styles.announcementBody}>
                                    <Text style={styles.employeeName}>{employee.name}</Text>
                                    <Text style={styles.employeePosition}>{employee.position}</Text>

                                    <View style={styles.expiryInfo}>
                                        <View style={styles.expiryRow}>
                                            <Ionicons name="calendar-outline" size={16} color="#64748b" />
                                            <Text style={styles.expiryText}>
                                                Berakhir: {employee.expiryDate}
                                            </Text>
                                        </View>

                                        <View style={[
                                            styles.daysLeftBadge,
                                            { backgroundColor: employee.daysLeft <= 30 ? '#fee2e2' : '#fef3c7' }
                                        ]}>
                                            <Text style={[
                                                styles.daysLeftText,
                                                { color: employee.daysLeft <= 30 ? '#dc2626' : '#d97706' }
                                            ]}>
                                                {employee.daysLeft} hari lagi
                                            </Text>
                                        </View>
                                    </View>
                                </View>

                                <TouchableOpacity style={styles.actionButton}>
                                    <Text style={styles.actionButtonText}>Review Contract</Text>
                                    <Ionicons name="arrow-forward" size={16} color="#1d04d9ff" />
                                </TouchableOpacity>
                            </View>
                        ))}
                    </ScrollView>
                </View>

                {/* Department Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>Departemen</Text>

                    <TouchableOpacity
                        style={styles.bannerContainer}
                        onPress={() => navigation.navigate('Departemen')}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.bannerText}>View All Departemen</Text>
                        <Text style={styles.arrowIcon}>→</Text>
                    </TouchableOpacity>
                </View>

                {/* About Section */}
                <View style={styles.sectionContainer}>
                    <Text style={styles.sectionTitle}>About Company</Text>

                    <View style={styles.aboutCard}>
                        <View style={styles.aboutHeader}>
                            <View style={styles.companyIconContainer}>
                                <Ionicons name="business" size={40} color="#1d04d9ff" />
                            </View>
                            <Text style={styles.companyName}>PT. Tech Innovation Indonesia</Text>
                        </View>

                        <View style={styles.aboutContent}>
                            <Text style={styles.aboutDescription}>
                                Perusahaan kami berkomitmen untuk memberikan layanan terbaik 
                                kepada pelanggan. Didirikan pada tahun 2025, kami selalu berusaha 
                                meningkatkan kualitas produk dan layanan untuk memenuhi kebutuhan Anda.
                            </Text>

                            {/* Stats */}
                            <View style={styles.statsContainer}>
                                <View style={styles.statItem}>
                                    <Ionicons name="people" size={24} color="#1d04d9ff" />
                                    <Text style={styles.statNumber}>150+</Text>
                                    <Text style={styles.statLabel}>Employees</Text>
                                </View>

                                <View style={styles.statDivider} />

                                <View style={styles.statItem}>
                                    <Ionicons name="briefcase" size={24} color="#1d04d9ff" />
                                    <Text style={styles.statNumber}>500+</Text>
                                    <Text style={styles.statLabel}>Projects</Text>
                                </View>

                                <View style={styles.statDivider} />

                                <View style={styles.statItem}>
                                    <Ionicons name="trophy" size={24} color="#1d04d9ff" />
                                    <Text style={styles.statNumber}>50+</Text>
                                    <Text style={styles.statLabel}>Awards</Text>
                                </View>
                            </View>

                            {/* Vision & Mission */}
                            <View style={styles.visionMissionContainer}>
                                <View style={styles.visionMissionItem}>
                                    <View style={styles.visionMissionHeader}>
                                        <Ionicons name="eye" size={20} color="#10b981" />
                                        <Text style={styles.visionMissionTitle}>Vision</Text>
                                    </View>
                                    <Text style={styles.visionMissionText}>
                                        Menjadi mitra terpercaya dalam transformasi digital dan inovasi teknologi di Indonesia.
                                    </Text>
                                </View>

                                <View style={styles.visionMissionItem}>
                                    <View style={styles.visionMissionHeader}>
                                        <Ionicons name="rocket" size={20} color="#f59e0b" />
                                        <Text style={styles.visionMissionTitle}>Mission</Text>
                                    </View>
                                    <Text style={styles.visionMissionText}>
                                        Memberikan solusi teknologi inovatif yang berkualitas tinggi dan 
                                        meningkatkan produktivitas bisnis klien.
                                    </Text>
                                </View>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>© {new Date().getFullYear()} Agung Dagna</Text>
                </View>

            </SafeAreaView>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContent: { flexGrow: 1 },
    container: { flex: 1, backgroundColor: '#ffffff' },

    header: {
        paddingVertical: 30,
        paddingHorizontal: 20,
        backgroundColor: '#f8fafc',
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        elevation: 3,
    },

    sectionContainer: { marginTop: 30 },

    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#333',
        paddingHorizontal: 20,
    },

    horizontalScrollContent: {
        paddingHorizontal: 20,
    },

    announcementCard: {
        width: CARD_WIDTH,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        marginRight: 16,
        padding: 16,
        elevation: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#f59e0b',
    },

    announcementHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },

    announcementBadge: {
        fontSize: 12,
        fontWeight: '600',
        color: '#f59e0b',
        marginLeft: 8,
        backgroundColor: '#fef3c7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },

    announcementBody: { marginBottom: 16 },

    employeeName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: 4,
    },

    employeePosition: {
        fontSize: 14,
        color: '#64748b',
        marginBottom: 12,
    },

    expiryInfo: { gap: 8 },

    expiryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },

    expiryText: { fontSize: 13, color: '#64748b' },

    daysLeftBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },

    daysLeftText: {
        fontSize: 13,
        fontWeight: '600',
    },

    actionButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        backgroundColor: '#eff6ff',
        paddingVertical: 10,
        borderRadius: 10,
        gap: 6,
    },

    actionButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1d04d9ff',
    },

    bannerContainer: {
        backgroundColor: '#1d04d9ff',
        marginHorizontal: 20,
        borderRadius: 16,
        minHeight: 140,
        justifyContent: 'center',
        alignItems: 'center',
    },

    bannerText: {
        color: '#ffffff',
        textAlign: 'center',
        padding: 20,
        fontSize: 18,
        fontWeight: '600',
    },

    arrowIcon: {
        color: '#ffffff',
        fontSize: 28,
        marginTop: 8,
    },

    aboutCard: {
        backgroundColor: '#ffffff',
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 20,
        elevation: 5,
    },

    aboutHeader: {
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },

    companyIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#eff6ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 2,
        borderColor: '#1d04d9ff',
    },

    companyName: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1e293b',
        textAlign: 'center',
    },

    aboutContent: {},

    aboutDescription: {
        fontSize: 15,
        lineHeight: 24,
        color: '#475569',
        marginBottom: 20,
        textAlign: 'center',
    },

    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: '#f8fafc',
        borderRadius: 16,
        paddingVertical: 20,
        marginBottom: 20,
    },

    statItem: { alignItems: 'center', flex: 1 },

    statDivider: {
        width: 1,
        height: 50,
        backgroundColor: '#e2e8f0',
    },

    statNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1d04d9ff',
        marginTop: 8,
        marginBottom: 4,
    },

    statLabel: {
        fontSize: 12,
        color: '#64748b',
        fontWeight: '500',
    },

    visionMissionContainer: { gap: 16 },

    visionMissionItem: {
        backgroundColor: '#f8fafc',
        borderRadius: 12,
        padding: 16,
    },

    visionMissionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
        gap: 8,
    },

    visionMissionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1e293b',
    },

    visionMissionText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#64748b',
    },

    footer: { padding: 30, alignItems: 'center' },

    footerText: { fontSize: 12, color: '#94a3b8' },
});

export default HomeScreen;
