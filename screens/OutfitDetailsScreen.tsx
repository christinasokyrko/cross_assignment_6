import React from 'react';
import {View, Text, StyleSheet, ScrollView, Image} from 'react-native';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

type Props = {
  route?: {
    params?: {
      outfitId?: number;
      title?: string;
      price?: string;
      description?: string;
      imageUrl?: string;
    };
  };
};

const OutfitDetailsScreen = ({route}: Props) => {
  const title = route?.params?.title ?? 'Product details';
  const price = route?.params?.price ?? '$0';
  const description = route?.params?.description ?? 'No description available.';
  const imageUrl = route?.params?.imageUrl;
  const outfitId = route?.params?.outfitId ?? 'Not provided';

  return (
    <View style={styles.screen}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.pageTitle}>OUTFIT DETAILS</Text>

        {imageUrl ? (
          <Image source={{uri: imageUrl}} style={styles.heroImage} />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>No image available</Text>
          </View>
        )}

        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <Text style={styles.price}>{price}</Text>
        <Text style={styles.smallInfo}>Product ID: {outfitId}</Text>

        <CustomButton title="Add all to cart" />
      </ScrollView>
    </View>
  );
};

export default OutfitDetailsScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  pageTitle: {
    fontSize: 22,
    color: '#6F6F6F',
    fontFamily: 'PlusJakartaSans-SemiBold',
    marginVertical: 20,
    letterSpacing: 1,
  },
  heroImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    backgroundColor: '#F2F2F2',
  },
  placeholder: {
    width: '100%',
    height: 300,
    backgroundColor: '#F2F2F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: '#6F6F6F',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  title: {
    marginTop: 18,
    fontSize: 24,
    color: '#1C1C1C',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  description: {
    marginTop: 10,
    fontSize: 15,
    color: '#6F6F6F',
    lineHeight: 22,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  price: {
    marginTop: 14,
    fontSize: 26,
    color: '#1C1C1C',
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
  smallInfo: {
    marginTop: 8,
    marginBottom: 20,
    fontSize: 13,
    color: '#6F6F6F',
  },
});