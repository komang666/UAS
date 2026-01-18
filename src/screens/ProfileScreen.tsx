import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, ScrollView, Alert } from "react-native";
import { MainTabParamList } from '../types/NavigationTypes';
import { BottomTabNavigationProp, BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";

type ProfileScreenProps = BottomTabScreenProps<MainTabParamList, keyof MainTabParamList>;

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation, route }) => {
    const [username, setUsername] = useState("BOS NIKO");
    const [email] = useState("nikosaputra@company.com");
    
    // Modal states
    const [showUsernameModal, setShowUsernameModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    
    // Form states
    const [newUsername, setNewUsername] = useState("");
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // Password visibility states
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleUpdateUsername = () => {
        if (newUsername.trim() === "") {
            Alert.alert("Error", "Username tidak boleh kosong");
            return;
        }
        setUsername(newUsername);
        setNewUsername("");
        setShowUsernameModal(false);
        Alert.alert("Success", "Username berhasil diubah!");
    };

    const handleUpdatePassword = () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            Alert.alert("Error", "Semua field harus diisi");
            return;
        }
        if (newPassword !== confirmPassword) {
            Alert.alert("Error", "Password baru dan konfirmasi password tidak sama");
            return;
        }
        if (newPassword.length < 6) {
            Alert.alert("Error", "Password minimal 6 karakter");
            return;
        }
        
        // Reset form
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setShowPasswordModal(false);
        Alert.alert("Success", "Password berhasil diubah!");
    };

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Apakah Anda yakin ingin keluar?",
            [
                {
                    text: "Batal",
                    style: "cancel"
                },
                {
                    text: "Keluar",
                    onPress: () => {
                        // Navigate ke Login screen
                        // Gunakan reset untuk menghapus history navigasi
                        (navigation as any).reset({
                            index: 0,
                            routes: [{ name: 'Login' }],
                        });
                    },
                    style: "destructive"
                }
            ]
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>

                {/* Profile Info Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Ionicons name="person" size={50} color="#1d04d9ff" />
                        </View>
                    </View>
                    <Text style={styles.profileName}>{username}</Text>
                    <Text style={styles.profileEmail}>{email}</Text>
                </View>

                {/* Settings Section */}
                <View style={styles.settingsSection}>
                    <Text style={styles.sectionTitle}>Pengaturan Akun</Text>

                    {/* Change Username */}
                    <TouchableOpacity 
                        style={styles.settingItem}
                        onPress={() => setShowUsernameModal(true)}
                    >
                        <View style={styles.settingItemLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#dbeafe' }]}>
                                <Ionicons name="person-outline" size={22} color="#1d04d9ff" />
                            </View>
                            <View>
                                <Text style={styles.settingItemTitle}>Ganti Username</Text>
                                <Text style={styles.settingItemSubtitle}>Ubah nama pengguna Anda</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                    </TouchableOpacity>

                    {/* Change Password */}
                    <TouchableOpacity 
                        style={styles.settingItem}
                        onPress={() => setShowPasswordModal(true)}
                    >
                        <View style={styles.settingItemLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#fef3c7' }]}>
                                <Ionicons name="lock-closed-outline" size={22} color="#f59e0b" />
                            </View>
                            <View>
                                <Text style={styles.settingItemTitle}>Ganti Password</Text>
                                <Text style={styles.settingItemSubtitle}>Perbarui kata sandi Anda</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                    </TouchableOpacity>

                    {/* Logout */}
                    <TouchableOpacity 
                        style={[styles.settingItem, { borderBottomWidth: 0 }]}
                        onPress={handleLogout}
                    >
                        <View style={styles.settingItemLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: '#fee2e2' }]}>
                                <Ionicons name="log-out-outline" size={22} color="#ef4444" />
                            </View>
                            <View>
                                <Text style={styles.settingItemTitle}>Keluar</Text>
                                <Text style={styles.settingItemSubtitle}>Keluar dari akun Anda</Text>
                            </View>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        © {new Date().getFullYear()} ProfileCompany. All rights reserved.
                    </Text>
                    <Text style={styles.footerVersion}>Version 1.0.0</Text>
                </View>
            </ScrollView>

            {/* Username Modal */}
            <Modal
                visible={showUsernameModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowUsernameModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Ganti Username</Text>
                            <TouchableOpacity onPress={() => setShowUsernameModal(false)}>
                                <Ionicons name="close" size={24} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <Text style={styles.inputLabel}>Username Baru</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Masukkan username baru"
                                value={newUsername}
                                onChangeText={setNewUsername}
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={styles.modalFooter}>
                            <TouchableOpacity 
                                style={styles.cancelButton}
                                onPress={() => {
                                    setNewUsername("");
                                    setShowUsernameModal(false);
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Batal</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.saveButton}
                                onPress={handleUpdateUsername}
                            >
                                <Text style={styles.saveButtonText}>Simpan</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>

            {/* Password Modal */}
            <Modal
                visible={showPasswordModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowPasswordModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Ganti Password</Text>
                            <TouchableOpacity onPress={() => setShowPasswordModal(false)}>
                                <Ionicons name="close" size={24} color="#64748b" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            {/* Current Password */}
                            <Text style={styles.inputLabel}>Password Saat Ini</Text>
                            <View style={styles.passwordInputContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Masukkan password saat ini"
                                    value={currentPassword}
                                    onChangeText={setCurrentPassword}
                                    secureTextEntry={!showCurrentPassword}
                                    autoCapitalize="none"
                                />
                                <TouchableOpacity 
                                    onPress={() => setShowCurrentPassword(!showCurrentPassword)}
                                    style={styles.eyeIcon}
                                >
                                    <Ionicons 
                                        name={showCurrentPassword ? "eye-outline" : "eye-off-outline"} 
                                        size={20} 
                                        color="#94a3b8" 
                                    />
                                </TouchableOpacity>
                            </View>

                            {/* New Password */}
                            <Text style={styles.inputLabel}>Password Baru</Text>
                            <View style={styles.passwordInputContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Masukkan password baru"
                                    value={newPassword}
                                    onChangeText={setNewPassword}
                                    secureTextEntry={!showNewPassword}
                                    autoCapitalize="none"
                                />
                                <TouchableOpacity 
                                    onPress={() => setShowNewPassword(!showNewPassword)}
                                    style={styles.eyeIcon}
                                >
                                    <Ionicons 
                                        name={showNewPassword ? "eye-outline" : "eye-off-outline"} 
                                        size={20} 
                                        color="#94a3b8" 
                                    />
                                </TouchableOpacity>
                            </View>

                            {/* Confirm Password */}
                            <Text style={styles.inputLabel}>Konfirmasi Password Baru</Text>
                            <View style={styles.passwordInputContainer}>
                                <TextInput
                                    style={styles.passwordInput}
                                    placeholder="Konfirmasi password baru"
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!showConfirmPassword}
                                    autoCapitalize="none"
                                />
                                <TouchableOpacity 
                                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                    style={styles.eyeIcon}
                                >
                                    <Ionicons 
                                        name={showConfirmPassword ? "eye-outline" : "eye-off-outline"} 
                                        size={20} 
                                        color="#94a3b8" 
                                    />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.modalFooter}>
                            <TouchableOpacity 
                                style={styles.cancelButton}
                                onPress={() => {
                                    setCurrentPassword("");
                                    setNewPassword("");
                                    setConfirmPassword("");
                                    setShowPasswordModal(false);
                                }}
                            >
                                <Text style={styles.cancelButtonText}>Batal</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={styles.saveButton}
                                onPress={handleUpdatePassword}
                            >
                                <Text style={styles.saveButtonText}>Simpan</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    header: {
        paddingTop: 30,
        paddingHorizontal: 24,
        paddingBottom: 20,
        backgroundColor: '#f8fafc',
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#1d04d9ff',
    },
    profileCard: {
        backgroundColor: '#ffffff',
        marginHorizontal: 24,
        marginBottom: 24,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    avatarContainer: {
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#eff6ff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#1d04d9ff',
    },
    profileName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1e293b',
        marginBottom: 4,
    },
    profileEmail: {
        fontSize: 14,
        color: '#64748b',
    },
    settingsSection: {
        backgroundColor: '#ffffff',
        marginHorizontal: 24,
        marginBottom: 24,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 16,
        paddingHorizontal: 4,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
        paddingHorizontal: 4,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    settingItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    settingItemTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1e293b',
        marginBottom: 2,
    },
    settingItemSubtitle: {
        fontSize: 12,
        color: '#94a3b8',
    },
    footer: {
        padding: 20,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: '#94a3b8',
        marginBottom: 4,
    },
    footerVersion: {
        fontSize: 11,
        color: '#cbd5e1',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContent: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        width: '100%',
        maxWidth: 400,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#f1f5f9',
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1e293b',
    },
    modalBody: {
        padding: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
        marginBottom: 8,
        marginTop: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        color: '#1e293b',
        backgroundColor: '#f8fafc',
    },
    passwordInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#e2e8f0',
        borderRadius: 12,
        backgroundColor: '#f8fafc',
    },
    passwordInput: {
        flex: 1,
        padding: 14,
        fontSize: 15,
        color: '#1e293b',
    },
    eyeIcon: {
        padding: 14,
    },
    modalFooter: {
        flexDirection: 'row',
        padding: 20,
        gap: 12,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: '#f1f5f9',
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#64748b',
    },
    saveButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 12,
        backgroundColor: '#1d04d9ff',
        alignItems: 'center',
    },
    saveButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
    },
});

export default ProfileScreen;