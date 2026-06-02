import React, { Component } from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HeaderProps {
  title: string;
}

export default class Header extends Component<HeaderProps> {
  render() {
    return (
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>{this.props.title}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  headerContainer: {
    height: 90,
    paddingTop: 30,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#111111',
    elevation: 5,
  },
  headerText: {
    color: '#E5DDF0', // Branco arroxeado
    fontSize: 22,
    fontWeight: 'bold',
  },
});