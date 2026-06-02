import React, { Component } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Header from '../components/header';

interface HomeScreenProps {
  navigation?: any;
}

export default class HomeScreen extends Component<HomeScreenProps> {
  
  handleLogout = async () => {
    await AsyncStorage.removeItem('@jwt_token');
    this.props.navigation.replace('Login');
  }

  // Função temporária para os botões que ainda vamos desenvolver
  emBreve = (sessao: string) => {
    Alert.alert('Em construção', `A tela de ${sessao} será desenvolvida em breve!`);
  }

  render() {
    return (
      <View style={styles.container}>
        <Header title="Início" />

        <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
          <Text style={styles.welcomeText}>Escolha uma opção</Text>

          {/* Container da Grade de Botões */}
          <View style={styles.gridContainer}>
            
            {/* Card 1: Lista de Filmes (Vai para o Catálogo real) */}
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => this.props.navigation.navigate('Catalog')}
            >
              <Text style={styles.cardTitle}>Filmes</Text>
            </TouchableOpacity>

            {/* Card 2: Comprar Ingressos */}
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => this.props.navigation.navigate('BuyTicket')}
            >
              <Text style={styles.cardTitle}>Comprar Ingressos</Text>
            </TouchableOpacity>

            {/* Card 3: Lanches */}
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => this.props.navigation.navigate('Snacks')}            >
              <Text style={styles.cardTitle}>Lanches</Text>
            </TouchableOpacity>
            
            {/* Card Extra: Carrinho */}
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => this.props.navigation.navigate('Cart')}
            >
              <Text style={styles.cardTitle}>Carrinho</Text>
            </TouchableOpacity>

            {/* Card: Meus Pedidos (moved abaixo do Carrinho) */}
            <TouchableOpacity 
              style={styles.card} 
              onPress={() => this.props.navigation.navigate('MyOrders')}
            >
              <Text style={styles.cardTitle}>Pedidos</Text>
            </TouchableOpacity>

            {/* Card: Logout no menu */}
            <TouchableOpacity 
              style={[styles.card, styles.logoutCard]} 
              onPress={this.handleLogout}
            >
              <Text style={styles.cardTitle}>Sair da Conta</Text>
            </TouchableOpacity>

          </View>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  body: {
    flex: 1,
    padding: 20,
  },
  bodyContent: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  welcomeText: {
    color: '#E5DDF0',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  gridContainer: {
    width: '100%',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: '#111111',
    width: '100%',
    minHeight: 90,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333333',
    elevation: 4,
  },
  cardIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'left',
  },
  logoutCard: {
    backgroundColor: '#8B0000',
    borderColor: '#B22222',
  },
  logoutText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  }
});