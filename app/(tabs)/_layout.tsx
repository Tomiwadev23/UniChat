// app/(tabs)/_layout.tsx

import { Tabs } from "expo-router";
import { Clock, Home, MessageCircle, MessageCircleMore, User } from "lucide-react-native";
import { View, Text } from "react-native";

function TabItem({
  focused,
  color,
  label,
  Icon,
}: {
  focused: boolean;
  color: string;
  label: string;
  Icon: any;
}) {
  return (
    <View
      style={{
        width: 72,
        height: 54,
        borderRadius: 25,
        display: "flex",
        backgroundColor: focused ? "" : "transparent",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View className="rounded-full" style={{
        backgroundColor:focused ? "#22c55e" : "#fff",
        paddingVertical:5,
        paddingHorizontal:12
        
      }}>
        <Icon
          size={20}
          color={focused ? "#fff" : "#6B7280"}
        />
      </View>


      <Text
        style={{
          marginTop: 2,
          fontSize: 13,
          fontWeight: "600",
          color: focused ? "#22c55e" : "#6B7280",
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,

        tabBarStyle: {
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 15,
          height: 60,
          paddingTop: 11,
          paddingHorizontal: 3,

          borderRadius: 36,
          borderTopWidth: 0,
          backgroundColor: "#fff",

          elevation: 10,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 12,
          shadowOffset: {
            width: 0,
            height: 4,
          },
          display: "flex",



        },

        tabBarItemStyle: {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100%"
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <TabItem
              Icon={Home}
              label="Home"
              color={color}
              focused={focused}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="chats"
        options={{
          title: "Chats",
          tabBarIcon: ({ color, focused }) => (
            <TabItem
              Icon={MessageCircle}
              label="Chats"
              color={color}
              focused={focused}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="history"
        options={{
          title: "History",
          tabBarIcon: ({ color, focused }) => (
            <TabItem
              Icon={Clock}
              label="History"
              color={color}
              focused={focused}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, focused }) => (
            <TabItem
              Icon={User}
              label="Profile"
              color={color}
              focused={focused}
            />
          ),
        }}
      />
    </Tabs>
  );
}