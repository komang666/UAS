import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";

import HomeScreen from "./screens/HomeScreen";
import ContactScreen from "./screens/ContactScreen";
import LoginScreen from "./screens/LoginScreen";
import ProfileScreen from "./screens/ProfileScreen";
import DivisionScreen from "./screens/DivisionScreen";
import EmployeeScreen from "./screens/EmployeeScreen";

// TAB PARAMS
type MainTabParamList = {
    Home: undefined;
    Contact: undefined;
    Profile: undefined;
};

// ROOT STACK (Global Screens)
type RootStackParamList = {
    Login: undefined;
    Main: undefined;
    Departemen: undefined;
    Employee: { id?: string } | undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();


// =========================
// TAB NAVIGATION
// =========================
const MainTab = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "blue",
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen as unknown as React.ComponentType<any>}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="home-outline" size={24} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Contact"
                component={ContactScreen as unknown as React.ComponentType<any>}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="call-outline" size={24} color={color} />
                    ),
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen as unknown as React.ComponentType<any>}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Ionicons name="people-outline" size={24} color={color} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};


// =========================
// ROOT STACK (GLOBAL)
// =========================
export default function App() {
    return (
        <NavigationContainer>
            <RootStack.Navigator screenOptions={{ headerShown: false }}>

                {/* Login First */}
                <RootStack.Screen name="Login" component={LoginScreen as any} />

                {/* Main Tab */}
                <RootStack.Screen name="Main" component={MainTab as any} />

                {/* GLOBAL PAGES */}
                <RootStack.Screen name="Departemen" component={DivisionScreen as any} />
                <RootStack.Screen name="Employee" component={EmployeeScreen as any} />

            </RootStack.Navigator>
        </NavigationContainer>
    );
}
