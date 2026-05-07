import React from 'react';
import {Text, View, StyleSheet} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {useSelector} from 'react-redux';

import {
  HomeStackNavigator,
  ExploreStackNavigator,
  CartStackNavigator,
} from './StackNavigator';

import {SCREENS} from './screens';
import {useTheme} from '../context/ThemeContext';
import {RootState} from '../store/store';

import HomeIcon from '../assets/icons/stash_home-light.svg';
import ExploreIcon from '../assets/icons/circum_menu-burger.svg';
import CartIcon from '../assets/icons/mdi-light_cart.svg';
import {APP_COLORS} from '../constants/colors';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  const {colors} = useTheme();

  const cart = useSelector((state: RootState) => state.cart);

  const totalItems = cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.secondaryText,
        tabBarStyle: {
          height: 72,
          backgroundColor: colors.background,
          borderTopColor: colors.card,
        },
        tabBarLabelStyle: {
          fontSize: 13,
          fontFamily: 'PlusJakartaSans-SemiBold',
          marginBottom: 8,
        },
      }}>
      <Tab.Screen
        name={SCREENS.HOME}
        component={HomeStackNavigator}
        options={{
          tabBarIcon: ({color}) => (
            <HomeIcon width={24} height={24} color={color} stroke={color} />
          ),
        }}
      />

      <Tab.Screen
        name={SCREENS.EXPLORE}
        component={ExploreStackNavigator}
        options={{
          tabBarIcon: ({color}) => (
            <ExploreIcon width={24} height={24} color={color} stroke={color} />
          ),
        }}
      />

      <Tab.Screen
        name={SCREENS.CART}
        component={CartStackNavigator}
        options={{
          tabBarIcon: ({color}) => (
            <View>
              <CartIcon width={24} height={24} color={color} stroke={color} />

              {totalItems > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{totalItems}</Text>
                </View>
              )}
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    right: -10,
    top: -6,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: APP_COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  badgeText: {
    color: APP_COLORS.white,
    fontSize: 10,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },
});




