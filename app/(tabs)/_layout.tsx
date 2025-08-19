import { Tabs } from 'expo-router';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: '#667eea',
      tabBarStyle: {
        paddingBottom: 5,
        height: 60,
      }
    }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color }) => <FontAwesome name="home" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="envoyer"
        options={{
          title: 'Envoyer',
          tabBarIcon: ({ color }) => <FontAwesome name="send" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="recharger"
        options={{
          title: 'Recharger',
          tabBarIcon: ({ color }) => <MaterialIcons name="smartphone" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="historique"
        options={{
          title: 'Historique',
          tabBarIcon: ({ color }) => <FontAwesome name="history" size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: 'Profil',
          tabBarIcon: ({ color }) => <FontAwesome name="user" size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}