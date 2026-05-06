import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Platform } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

import HomeScreen from './screens/HomeScreen';
import CollectionScreen from './screens/CollectionScreen';
import ScanEverything from './screens/ScanEverything';
import WizardScreen from './screens/WizardScreen';
import PricingScreen from './screens/PricingScreen';
import { HomeIcon, ScanIcon, WizardIcon } from './components/TabIcons';

const Tab = createBottomTabNavigator();

const CollectionIcon = ({ focused }) => {
  const color = focused ? '#00FFFF' : '#666666';
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Path d="M4 6h16M4 12h16M4 18h16" stroke={color} strokeWidth={2} strokeLinecap="round"/>
    </Svg>
  );
};

const PricingIcon = ({ focused }) => {
  const color = focused ? '#00FFFF' : '#666666';
  return (
    <Svg width={28} height={28} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={2} fill={focused ? 'rgba(0,255,255,0.2)' : 'none'}/>
      <Path d="M12 7v10M9 10h6" stroke={color} strokeWidth={2} strokeLinecap="round"/>
    </Svg>
  );
};

const getIcon = (name, focused) => {
  switch(name) {
    case 'Home': return <HomeIcon focused={focused} />;
    case 'Collection': return <CollectionIcon focused={focused} />;
    case 'Scan': return <ScanIcon focused={focused} />;
    case 'Wizard': return <WizardIcon focused={focused} />;
    case 'Pricing': return <PricingIcon focused={focused} />;
    default: return <HomeIcon focused={focused} />;
  }
};

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: '#000',
            borderTopWidth: 0,
            height: Platform.OS === 'android' ? 95 : 85,
            paddingBottom: Platform.OS === 'android' ? 25 : 15,
            paddingTop: 12,
          },
          tabBarIcon: ({ focused }) => getIcon(route.name, focused),
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Collection" component={CollectionScreen} />
        <Tab.Screen name="Scan" component={ScanEverything} />
        <Tab.Screen name="Wizard" component={WizardScreen} />
        <Tab.Screen name="Pricing" component={PricingScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}