import * as NavigationBar from 'expo-navigation-bar';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform, View } from 'react-native';

import { globalStyle } from '@/styles/global-styles';

export default function RootLayout() {
    useEffect(() => {
        if (Platform.OS === 'android') {
            NavigationBar.setVisibilityAsync('visible');
            NavigationBar.setButtonStyleAsync('light');
        }
    }, []);

    return (
        <View style={[globalStyle.background, { flex: 1 }]}>
            <Slot />
            <StatusBar style='light' translucent backgroundColor='transparent' />
        </View>
    );
}
