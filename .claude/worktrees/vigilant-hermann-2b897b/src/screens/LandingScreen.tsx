import React from 'react';
import { StyleSheet, View, Text, ImageBackground, SafeAreaView } from 'react-native';
import { Button } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Landing'>;

export default function LandingScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('../assets/futuristic_mobile_landing.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <SafeAreaView style={styles.overlay}>
          <View style={styles.topSection}>
            <Text style={styles.title}>Welcome to the Future</Text>
            <Text style={styles.subtitle}>Discover next-gen mobile experiences</Text>
          </View>

          <View style={styles.bottomSection}>
            <Button
              mode="contained"
              onPress={() => navigation.navigate('Login')}
              style={styles.button}
              labelStyle={styles.buttonText}
              contentStyle={styles.buttonContent}
            >
              Continue
            </Button>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
  },
  topSection: {
    marginTop: 60,
    alignItems: 'center',
  },
  title: {
    color: '#ffffff',
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 242, 254, 0.9)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    marginBottom: 12,
  },
  subtitle: {
    color: '#f0f0f0',
    fontSize: 18,
    textAlign: 'center',
    fontWeight: '600',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  bottomSection: {
    marginBottom: 40,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    width: '90%',
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#00f2fe',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.6,
    shadowRadius: 12,
  },
  buttonContent: {
    paddingVertical: 12,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
});
