import React, { Component } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Header from '../components/header';
import api from '../services/api';

interface ForgotPasswordScreenProps {
  navigation?: any;
}

interface ForgotPasswordState {
  email: string;
  loading: boolean;
}

export default class ForgotPasswordScreen extends Component<ForgotPasswordScreenProps, ForgotPasswordState> {
  constructor(props: ForgotPasswordScreenProps) {
    super(props);
    this.state = {
      email: '',
      loading: false,
    };
  }

  handleSubmit = async () => {
    const { email } = this.state;
    if (!email) {
      Alert.alert('Atenção', 'Informe seu e-mail para recuperação.');
      return;
    }

    this.setState({ loading: true });

    try {
      const response = await api.post('/users/forgot-password', { email });
      const resetToken = response.data.resetToken;

      Alert.alert('Verifique o código', 'Se o e-mail existir, receberá um código de recuperação.');

      if (resetToken) {
        this.props.navigation.navigate('ResetPassword', { email, token: resetToken });
      }
    } catch (error: any) {
      console.log('Erro de recuperação:', error.response?.data || error.message);
      Alert.alert('Erro', 'Não foi possível solicitar a recuperação.');
    } finally {
      this.setState({ loading: false });
    }
  }

  render() {
    return (
      <View style={styles.container}>
        <Header title="Recuperar Senha" />
        <View style={styles.body}>
          <Text style={styles.title}>Informe seu e-mail</Text>
          <Text style={styles.subtitle}>Você receberá um código para redefinir a senha.</Text>

          <Text style={styles.label}>E-mail:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite seu e-mail"
            placeholderTextColor="#8B7E9C"
            value={this.state.email}
            onChangeText={(email) => this.setState({ email })}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TouchableOpacity style={styles.button} onPress={this.handleSubmit} disabled={this.state.loading}>
            <Text style={styles.buttonText}>{this.state.loading ? 'Enviando...' : 'Enviar código'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.linkButton} onPress={() => this.props.navigation.goBack()}>
            <Text style={styles.linkText}>Voltar para login</Text>
          </TouchableOpacity>
        </View>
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
    padding: 24,
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#E5DDF0',
    marginBottom: 8,
  },
  subtitle: {
    color: '#A395B8',
    marginBottom: 30,
    fontSize: 14,
  },
  label: {
    color: '#D1C4E9',
    marginBottom: 8,
    fontSize: 14,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#30293B',
    borderWidth: 1,
    borderColor: '#4A3E5C',
    color: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  linkButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: '#BFA8D1',
  },
});
