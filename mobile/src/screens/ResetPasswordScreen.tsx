import React, { Component } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import Header from '../components/header';
import api from '../services/api';

interface ResetPasswordScreenProps {
  navigation?: any;
  route?: any;
}

interface ResetPasswordState {
  token: string;
  senha: string;
  confirmarSenha: string;
  loading: boolean;
}

export default class ResetPasswordScreen extends Component<ResetPasswordScreenProps, ResetPasswordState> {
  constructor(props: ResetPasswordScreenProps) {
    super(props);
    this.state = {
      token: props.route?.params?.token || '',
      senha: '',
      confirmarSenha: '',
      loading: false,
    };
  }

  handleReset = async () => {
    const { token, senha, confirmarSenha } = this.state;
    if (!token || !senha || !confirmarSenha) {
      Alert.alert('Atenção', 'Preencha todos os campos.');
      return;
    }
    if (senha !== confirmarSenha) {
      Alert.alert('Atenção', 'As senhas não coincidem.');
      return;
    }

    this.setState({ loading: true });

    try {
      await api.post('/users/reset-password', { token, newPassword: senha });
      Alert.alert('Sucesso', 'Senha redefinida. Faça login com a nova senha.');
      this.props.navigation.navigate('Login');
    } catch (error: any) {
      console.log('Erro ao redefinir senha:', error.response?.data || error.message);
      Alert.alert('Erro', 'Não foi possível redefinir a senha. Verifique o token e tente novamente.');
    } finally {
      this.setState({ loading: false });
    }
  }

  render() {
    return (
      <View style={styles.container}>
        <Header title="Nova Senha" />
        <View style={styles.body}>
          <Text style={styles.title}>Redefinir senha</Text>
          <Text style={styles.subtitle}>Cole o código recebido e defina uma nova senha.</Text>

          <Text style={styles.label}>Código de recuperação:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o token recebido"
            placeholderTextColor="#8B7E9C"
            value={this.state.token}
            onChangeText={(token) => this.setState({ token })}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Nova senha:</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite a nova senha"
            placeholderTextColor="#8B7E9C"
            secureTextEntry={true}
            value={this.state.senha}
            onChangeText={(senha) => this.setState({ senha })}
          />

          <Text style={styles.label}>Confirmar senha:</Text>
          <TextInput
            style={styles.input}
            placeholder="Repita a nova senha"
            placeholderTextColor="#8B7E9C"
            secureTextEntry={true}
            value={this.state.confirmarSenha}
            onChangeText={(confirmarSenha) => this.setState({ confirmarSenha })}
          />

          <TouchableOpacity style={styles.button} onPress={this.handleReset} disabled={this.state.loading}>
            <Text style={styles.buttonText}>{this.state.loading ? 'Aguarde...' : 'Redefinir senha'}</Text>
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
