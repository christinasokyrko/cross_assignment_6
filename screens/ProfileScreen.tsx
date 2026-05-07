import React from 'react';
import {View, Text, StyleSheet, Switch} from 'react-native';

import Header from '../components/Header';
import {useTheme} from '../context/ThemeContext';

const ProfileScreen = () => {
  const {theme, colors, toggleTheme} = useTheme();

  return (
    <View
      style={[
        styles.screen,
        {
          backgroundColor: colors.background,
        },
      ]}>
      <Header />

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            {
              color: colors.text,
            },
          ]}>
          PROFILE
        </Text>

        <View
          style={[
            styles.themeCard,
            {
              backgroundColor: colors.card,
            },
          ]}>
          <View>
            <Text
              style={[
                styles.themeTitle,
                {
                  color: colors.text,
                },
              ]}>
              Dark theme
            </Text>

            <Text
              style={[
                styles.themeDescription,
                {
                  color: colors.secondaryText,
                },
              ]}>
              Switch between light and dark appearance
            </Text>
          </View>

          <Switch value={theme === 'dark'} onValueChange={toggleTheme} />
        </View>
      </View>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontFamily: 'PlusJakartaSans-SemiBold',
    marginBottom: 24,
  },

  themeCard: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  themeTitle: {
    fontSize: 18,
    fontFamily: 'PlusJakartaSans-SemiBold',
  },

  themeDescription: {
    marginTop: 6,
    fontSize: 14,
    fontFamily: 'PlusJakartaSans-SemiBold',
    maxWidth: 220,
  },
});

