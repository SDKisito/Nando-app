import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Link } from 'expo-router';
import { FontAwesome, MaterialIcons } from '@expo/vector-icons';

export default function HomeScreen() {
  const [solde, setSolde] = useState(50000);

  const simulerTransaction = () => {
    setSolde(prev => prev - 5000);
  };

  return (
    <ScrollView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <Text style={styles.title}>💰 Nando</Text>
        <Text style={styles.subtitle}>Transfert d'argent sécurisé</Text>
      </View>
      
      <View style={styles.content}>
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Solde disponible</Text>
          <Text style={styles.balanceAmount}>{solde.toLocaleString()} FCFA</Text>
        </View>
        
        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Actions rapides</Text>
          <View style={styles.actionGrid}>
            <Link href="/envoyer" asChild>
              <TouchableOpacity style={styles.actionItem} onPress={simulerTransaction}>
                <FontAwesome name="send" size={24} color="#667eea" />
                <Text style={styles.actionText}>Envoyer</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/recharger" asChild>
              <TouchableOpacity style={styles.actionItem}>
                <MaterialIcons name="smartphone" size={24} color="#667eea" />
                <Text style={styles.actionText}>Recharger</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/historique" asChild>
              <TouchableOpacity style={styles.actionItem}>
                <FontAwesome name="history" size={24} color="#667eea" />
                <Text style={styles.actionText}>Historique</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/profil" asChild>
              <TouchableOpacity style={styles.actionItem}>
                <FontAwesome name="user" size={24} color="#667eea" />
                <Text style={styles.actionText}>Profil</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#667eea',
    padding: 30,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
  },
  content: {
    padding: 20,
  },
  balanceCard: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 15,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  balanceAmount: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  quickActions: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionItem: {
    backgroundColor: 'white',
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginTop: 8,
  },
});