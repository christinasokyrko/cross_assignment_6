import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import {fetchProducts, Product} from '../api/productsApi';
import {SCREENS} from '../navigation/screens';

const HomeScreen = () => {
  const navigation = useNavigation<any>();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Load products from public REST API when screen opens
    fetchProducts()
      .then(result => {
        setProducts(result);
      })
      .catch(() => {
        setError('Failed to load products. Please check your internet connection.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <View style={styles.screen}>
        <Header />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#1F3D2B" />
          <Text style={styles.message}>Loading products...</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.screen}>
        <Header />
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Header />

      <FlatList
        data={products}
        numColumns={2}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <ProductCard
            title={item.title}
            price={`$${item.price}`}
            imageUrl={item.thumbnail}
            onPress={() =>
              navigation.navigate(SCREENS.OUTFIT_DETAILS, {
                outfitId: item.id,
                title: item.title,
                price: `$${item.price}`,
                description: item.description,
                imageUrl: item.thumbnail,
              })
            }
          />
        )}
      />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 24,
  },

  row: {
    justifyContent: 'space-between',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },

  message: {
    marginTop: 12,
    fontSize: 15,
    color: '#6F6F6F',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  error: {
    fontSize: 15,
    color: '#B00020',
    textAlign: 'center',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
});

