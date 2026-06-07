import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import { Colors } from "../styles/theme";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import FarmerDashboard from "../screens/FarmerDashboard";
import MarketplaceScreen from "../screens/MarketplaceScreen";
import CropDetailScreen from "../screens/CropDetailScreen";
import MpesaScreen from "../screens/MpesaScreen";
import { PlaceOrderScreen, TransportScreen, TrackingScreen, NotificationsScreen } from "../screens/OrderScreens";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ICONS = {
  Home:          { active: "🏡", inactive: "🏠" },
  Marketplace:   { active: "🛒", inactive: "🛍️" },
  Notifications: { active: "🔔", inactive: "🔕" },
  Profile:       { active: "👤", inactive: "👤" },
};

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: Colors.green },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "700" },
        tabBarActiveTintColor: Colors.green,
        tabBarInactiveTintColor: Colors.gray400,
        tabBarStyle: { borderTopColor: Colors.gray200, paddingBottom: 4 },
        tabBarIcon: ({ focused }) => {
          const icons = TAB_ICONS[route.name];
          return <Text style={{ fontSize: 20 }}>{focused ? icons.active : icons.inactive}</Text>;
        },
      })}
    >
      <Tab.Screen name="Home" component={FarmerDashboard} options={{ title: "Dashboard" }} />
      <Tab.Screen name="Marketplace" component={MarketplaceScreen} options={{ title: "Marketplace" }} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ title: "Notifications" }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerStyle: { backgroundColor: Colors.green },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "700" },
          headerBackTitle: "Back",
        }}
      >
        <Stack.Screen name="Splash"     component={SplashScreen}    options={{ headerShown: false }} />
        <Stack.Screen name="Login"      component={LoginScreen}     options={{ headerShown: false }} />
        <Stack.Screen name="Register"   component={RegisterScreen}  options={{ headerShown: false }} />
        <Stack.Screen name="MainTabs"   component={MainTabs}        options={{ headerShown: false }} />
        <Stack.Screen name="CropDetail" component={CropDetailScreen} options={{ title: "Crop Details" }} />
        <Stack.Screen name="PlaceOrder" component={PlaceOrderScreen} options={{ title: "Place Order" }} />
        <Stack.Screen name="Transport"  component={TransportScreen}  options={{ title: "Transport Requests" }} />
        <Stack.Screen name="Tracking"   component={TrackingScreen}   options={{ title: "Delivery Tracking" }} />
        <Stack.Screen name="Mpesa"      component={MpesaScreen}      options={{ title: "M-Pesa Payment" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
