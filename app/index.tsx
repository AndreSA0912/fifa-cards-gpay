import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { ThemedView } from '../components/themed-view';
import { FifaCard } from '../components/fifa-card';

const samplePlayers = [
  {
    id: '1',
    name: 'Lionel Messi',
    position: 'RW',
    rating: 93,
    price: 50,
    image: 'https://example.com/messi.jpg',
    team: 'Inter Miami'
  },
  {
    id: '2',
    name: 'Cristiano Ronaldo',
    position: 'ST',
    rating: 91,
    price: 45,
    image: 'https://example.com/ronaldo.jpg',
    team: 'Al Nassr'
  },
  {
    id: '3',
    name: 'Kylian Mbappé',
    position: 'ST',
    rating: 92,
    price: 55,
    image: 'https://example.com/mbappe.jpg',
    team: 'PSG'
  }
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.cardsContainer}>
        {samplePlayers.map((player) => (
          <FifaCard key={player.id} player={player} />
        ))}
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
});
