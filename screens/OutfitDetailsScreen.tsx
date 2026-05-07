import React from 'react';
import {View, Text, StyleSheet, ScrollView, Image, Alert} from 'react-native';
import {useDispatch} from 'react-redux';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

import {addItem} from '../store/cartSlice';
import {useTheme} from '../context/ThemeContext';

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
  const dispatch = useDispatch();
  const {colors} = useTheme();

  const title = route?.params?.title ?? 'Product details';
  const price = route?.params?.price ?? '$0';
  const description = route?.params?.description ?? 'No description available.';
  const imageUrl = route?.params?.imageUrl;
  const outfitId = route?.params?.outfitId ?? 0;

  const handleAddToCart = () => {
    dispatch(
      addItem({
        id: outfitId,
        title,
        price,
        imageUrl,
      }),
    );

    Alert.alert('Added to cart', `${title} was added to your cart.`);
  };

  return (
    <View style={[styles.screen, {backgroundColor: colors.background}]}>
      <Header />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.pageTitle, {color: colors.secondaryText}]}>
          OUTFIT DETAILS
        </Text>

        {imageUrl ? (
          <Image source={{uri: imageUrl}} style={styles.heroImage} />
        ) : (
          <View style={[styles.placeholder, {backgroundColor: colors.card}]}>
            <Text style={[styles.placeholderText, {color: colors.secondaryText}]}>
              No image available
            </Text>
          </View>
        )}

        <Text style={[styles.title, {color: colors.text}]}>{title}</Text>

        <Text style={[styles.description, {color: colors.secondaryText}]}>
          {description}
        </Text>

        <Text style={[styles.price, {color: colors.text}]}>{price}</Text>

        <Text style={[styles.smallInfo, {color: colors.secondaryText}]}>
          Product ID: {outfitId}
        </Text>

        <CustomButton title="Add all to cart" onPress={handleAddToCart} />
      </ScrollView>
    </View>
  );
};

export default OutfitDetailsScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },

  pageTitle: {
    fontSize: 22,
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
    justifyContent: 'center',
    alignItems: 'center',
  },

  placeholderText: {
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  title: {
    marginTop: 18,
    fontSize: 24,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  description: {
    marginTop: 10,
    fontSize: 15,
    lineHeight: 22,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  price: {
    marginTop: 14,
    fontSize: 26,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  smallInfo: {
    marginTop: 8,
    marginBottom: 20,
    fontSize: 13,
  },
});