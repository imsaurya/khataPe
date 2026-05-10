import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import AddCustomerScreen from './screens/AddCustomerScreen';
import CustomerDetailScreen from './screens/CustomerDetailScreen';
import SettingsScreen from './screens/SettingsScreen';

type Screen = 'splash' | 'onboarding' | 'home' | 'add_customer' | 'detail' | 'settings';

function AppContent() {
  const { isOnboarded } = useApp();
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);

  const navigateTo = (screen: Screen, customerId: string | null = null) => {
    setCurrentScreen(screen);
    if (customerId) setSelectedCustomerId(customerId);
  };

  const handleSplashFinish = () => {
    navigateTo(isOnboarded ? 'home' : 'onboarding');
  };

  // Re-check onboarding when it completes
  useEffect(() => {
    if (isOnboarded && currentScreen === 'onboarding') {
      navigateTo('home');
    }
  }, [isOnboarded, currentScreen]);

  switch (currentScreen) {
    case 'splash':
      return <SplashScreen onFinish={handleSplashFinish} />;
    case 'onboarding':
      return <OnboardingScreen />;
    case 'home':
      return (
        <HomeScreen 
          onAddCustomer={() => navigateTo('add_customer')} 
          onCustomerDetail={(id) => navigateTo('detail', id)}
          onSettings={() => navigateTo('settings')}
        />
      );
    case 'add_customer':
      return (
        <AddCustomerScreen 
          onBack={() => navigateTo('home')} 
          onSuccess={() => navigateTo('home')} 
        />
      );
    case 'detail':
      return (
        <CustomerDetailScreen 
          customerId={selectedCustomerId!} 
          onBack={() => navigateTo('home')} 
        />
      );
    case 'settings':
      return (
        <SettingsScreen 
          onBack={() => navigateTo('home')} 
          onLogout={() => navigateTo('onboarding')} 
        />
      );
    default:
      return <HomeScreen onAddCustomer={() => {}} onCustomerDetail={() => {}} onSettings={() => {}} />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
