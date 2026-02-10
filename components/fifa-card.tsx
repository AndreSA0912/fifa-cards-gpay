import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { ThemedView } from './themed-view';
import { GooglePayService } from '../services/google-pay';

interface FifaCardProps {
  player: {
    id: string;
    name: string;
    position: string;
    rating: number;
    price: number;
    image: string;
    team: string;
  };
}

export function FifaCard({ player }: FifaCardProps) {
  const [isGooglePayAvailable, setIsGooglePayAvailable] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const googlePayService = GooglePayService.getInstance();

  useEffect(() => {
    checkGooglePayAvailability();
  }, []);

  const checkGooglePayAvailability = async () => {
    const isAvailable = await googlePayService.isReadyToPay();
    setIsGooglePayAvailable(isAvailable);
  };

  const handlePurchase = async () => {
    if (!isGooglePayAvailable) {
      Alert.alert('Error', 'Google Pay no está disponible en este dispositivo');
      return;
    }

    setIsProcessing(true);
    try {
      const paymentData = {
        cardId: player.id,
        amount: player.price.toString(),
        currency: 'USD'
      };

      const paymentToken = await googlePayService.requestPayment(paymentData);
      
      // Aquí procesarías el token de pago en tu backend
      Alert.alert('¡Éxito!', `Carta de ${player.name} comprada exitosamente`);
      
    } catch (error) {
      Alert.alert('Error', 'Falló el pago. Inténtalo de nuevo.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ThemedView style={styles.cardContainer}>
      <View style={styles.cardHeader}>
        <Text style={styles.rating}>{player.rating}</Text>
        <Text style={styles.position}>{player.position}</Text>
      </View>
      
      <Image source={{ uri: player.image }} style={styles.playerImage} />
      
      <View style={styles.cardInfo}>
        <Text style={styles.playerName}>{player.name}</Text>
        <Text style={styles.teamName}>{player.team}</Text>
        <Text style={styles.price}>${player.price}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.buyButton,
          !isGooglePayAvailable && styles.disabledButton
        ]}
        onPress={handlePurchase}
        disabled={!isGooglePayAvailable || isProcessing}
      >
        <Text style={styles.buttonText}>
          {isProcessing ? 'Procesando...' : 'Comprar con Google Pay'}
        </Text>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: 200,
    height: 280,
    borderRadius: 15,
    margin: 10,
    padding: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  rating: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFD700',
  },
  position: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  playerImage: {
    width: 80,
    height: 80,
    alignSelf: 'center',
    borderRadius: 40,
    marginBottom: 15,
  },
  cardInfo: {
    alignItems: 'center',
    marginBottom: 15,
  },
  playerName: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  teamName: {
    fontSize: 12,
    color: '#666',
    marginBottom: 5,
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E8B57',
  },
  buyButton: {
    backgroundColor: '#4285F4',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});
