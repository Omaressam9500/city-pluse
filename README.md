# City Pulse - Local Events Explorer 🏙️

A modern React Native mobile application for discovering and managing local events. Built with TypeScript, featuring biometric authentication, secure keychain storage, internationalization support (English/Arabic with RTL), and comprehensive unit testing.

## ✨ Features

### 🔐 **Authentication & Security**
- **Biometric Authentication**: Fingerprint/Face ID login support
- **Secure Keychain Storage**: Encrypted credential storage using `react-native-keychain`
- **Auto-login**: Seamless authentication with stored credentials
- **Login Screen**: Beautiful animated login interface with biometric toggle

### 🎫 **Event Management**
- **Smart Search**: Search events by keyword and city using Ticketmaster Discovery API
- **Event Details**: Comprehensive event information with venue, pricing, and descriptions
- **Favorites System**: Mark and manage favorite events with local persistence
- **Infinite Pagination**: Smooth scrolling with React Query's `useInfiniteQuery`
- **Map Integration**: Event venue location preview with `react-native-maps`

### 🌍 **Internationalization**
- **Bilingual Support**: Full English and Arabic localization
- **RTL Layout**: Complete right-to-left layout support for Arabic
- **Dynamic Language Switching**: Instant language change with app restart
- **Persistent Settings**: Language preference saved locally

### 🎨 **Modern UI/UX**
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: Beautiful transitions and micro-interactions
- **Loading States**: Proper loading indicators and skeleton screens
- **Error Handling**: User-friendly error messages with flash notifications
- **Accessibility**: Full accessibility support with proper labels

### 📱 **Technical Excellence**
- **TypeScript**: Full type safety throughout the application
- **React Query**: Efficient data fetching and caching
- **Modular Architecture**: Clean, maintainable code structure
- **Unit Testing**: Comprehensive test coverage with Jest and React Native Testing Library
- **Performance Optimized**: Efficient rendering and memory management

## 🛠️ Tech Stack

### **Core Technologies**
- **React Native** 0.80.2
- **TypeScript** 5.0.4
- **React** 19.1.0

### **Navigation & UI**
- **React Navigation** 7.x (Stack & Bottom Tabs)
- **React Native Vector Icons** 10.3.0
- **React Native Gesture Handler** 2.28.0
- **React Native Safe Area Context** 5.6.0

### **Data Management**
- **React Query (@tanstack/react-query)** 5.85.0
- **Axios** 1.11.0
- **AsyncStorage** 2.2.0

### **Security & Authentication**
- **React Native Biometrics** 3.0.1
- **React Native Keychain** 10.0.0

### **Internationalization**
- **i18next** 25.3.4
- **react-i18next** 15.6.1
- **i18n-js** 4.5.1
- **React Native Localize** 3.5.1

### **Testing & Development**
- **Jest** 29.6.3
- **React Native Testing Library** 2.2.0
- **ESLint** 8.19.0
- **Prettier** 2.8.8

## 📋 Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn**
- **React Native CLI** 19.1.1
- **Xcode** 15+ (for iOS development)
- **Android Studio** (for Android development)
- **CocoaPods** (for iOS dependencies)

## 🚀 Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd City_Pluse
```

### 2. Install Dependencies
```bash
npm install
```

### 3. iOS Setup (macOS only)
```bash
cd ios && pod install && cd ..
```

### 4. API Configuration
To use real event data, you'll need a Ticketmaster API key:

1. Sign up at [Ticketmaster Developer Portal](https://developer-acct.ticketmaster.com/)
2. Get your API key
3. Update `src/constants/ApiConstants.ts`:
   ```typescript
   export const API_URLS = {
     BASE_URL: 'https://app.ticketmaster.com/discovery/v2',
     API_KEY: 'YOUR_ACTUAL_API_KEY_HERE',
   };
   ```

**Note**: The app includes comprehensive mock data for development, so it will work perfectly without an API key.

## 🏃‍♂️ Running the App

### iOS
```bash
npm run ios
```

### Android
```bash
npm run android
```

### Start Metro Bundler
```bash
npm start
```

### Run Tests
```bash
npm test
```

### Run Specific Tests
```bash
npm test -- --testPathPattern=SearchInput
```

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── SearchInput.tsx     # Smart search input with RTL support
│   ├── EventCard.tsx       # Event card component
│   └── __tests__/          # Component unit tests
│       └── SearchInput.test.tsx
├── screens/                # Screen components
│   ├── SplashScreen.tsx    # Animated splash screen
│   ├── HomeScreen.tsx      # Main events listing
│   ├── auth/
│   │   └── LoginScreen.tsx # Biometric login screen
│   ├── events/
│   │   └── EventDetailsScreen.tsx
│   └── profile/
│       └── ProfileScreen.tsx
├── navigation/             # Navigation configuration
│   └── AppNavigator.tsx    # Main navigation setup
├── services/               # Business logic and API services
│   ├── searchService.ts    # Event search and mapping
│   ├── eventServices.tsx   # Ticketmaster API integration
│   ├── keychainService.ts  # Secure credential management
│   ├── storage.ts          # AsyncStorage wrapper
│   └── flashMessage.ts     # Flash message service
├── hooks/                  # Custom React hooks
│   ├── useEvents.ts        # Events management with React Query
│   ├── useEventDetails.ts  # Single event details
│   └── useI18n.ts          # i18next integration
├── i18n/                   # Internationalization
│   ├── en.json            # English translations
│   ├── ar.json            # Arabic translations
│   └── index.ts           # i18next configuration
├── config/                 # Configuration files
│   ├── axiosConfig.tsx    # Axios configuration
│   └── errorHandler.ts    # Error handling utilities
├── utils/                  # Utility functions
│   └── responsive.ts      # Responsive scaling utility
├── constants/              # App constants
│   ├── index.ts           # General constants
│   └── ApiConstants.ts    # API configuration
└── types/                  # TypeScript type definitions
    └── index.ts           # All type definitions
```

## 🔐 Authentication Flow

### **Biometric Authentication**
1. **First Login**: User enters email/password, credentials saved to keychain
2. **Auto-login**: App checks for stored credentials and biometric availability
3. **Biometric Prompt**: User authenticates with fingerprint/Face ID
4. **Secure Storage**: All credentials encrypted in device keychain

### **Profile Management**
- **Biometric Toggle**: Enable/disable biometric authentication
- **Credential Management**: View and manage stored credentials
- **Security Settings**: Configure authentication preferences

## 🌍 Internationalization Features

### **Supported Languages**
- **English**: Default language with LTR layout
- **Arabic**: Full RTL support with complete Arabic translations

### **RTL Support**
- **Layout Direction**: Automatic RTL layout switching
- **Text Alignment**: Proper text alignment for Arabic
- **Navigation**: RTL-aware navigation patterns
- **Components**: All components support RTL layouts

### **Language Switching**
- **Instant Switch**: Change language from profile screen
- **App Restart**: Automatic app restart for complete language change
- **Persistent**: Language preference saved locally

## 💾 Data Management

### **Local Storage**
- **AsyncStorage**: User preferences, favorites, and app settings
- **Keychain**: Secure credential storage with biometric protection
- **React Query Cache**: Efficient API response caching

### **API Integration**
- **Ticketmaster Discovery API**: Real event data
- **Axios Interceptors**: Request/response logging and error handling
- **Error Handling**: Comprehensive error management with user feedback

## 🧪 Testing

### **Unit Tests**
```bash
# Run all tests
npm test

# Run specific test file
npm test -- --testPathPattern=SearchInput

# Run tests in watch mode
npm test -- --watch
```

### **Test Coverage**
- **Components**: All reusable components tested
- **Services**: API and storage services tested
- **Hooks**: Custom hooks with comprehensive testing
- **Utilities**: Helper functions tested

### **Testing Tools**
- **Jest**: Test runner and assertion library
- **React Native Testing Library**: Component testing utilities
- **Mocking**: Comprehensive mocking for external dependencies

## 🎨 UI/UX Features

### **Design System**
- **Consistent Colors**: Unified color palette
- **Typography**: Scalable text system
- **Spacing**: Consistent spacing and layout
- **Icons**: Vector icons with proper sizing

### **User Experience**
- **Loading States**: Skeleton screens and loading indicators
- **Error States**: User-friendly error messages
- **Empty States**: Helpful messages when no data available
- **Success Feedback**: Flash messages for user actions

### **Accessibility**
- **Screen Reader**: Full VoiceOver/TalkBack support
- **Navigation**: Keyboard and gesture navigation
- **Contrast**: Proper color contrast ratios
- **Labels**: Descriptive accessibility labels

## 🔧 Development

### **Available Scripts**
```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run tests
npm test

# Lint code
npm run lint
```

### **Code Quality**
- **ESLint**: Code linting and style enforcement
- **Prettier**: Automatic code formatting
- **TypeScript**: Static type checking
- **Git Hooks**: Pre-commit linting and formatting

### **Development Workflow**
1. **Feature Development**: Create feature branches
2. **Testing**: Write tests for new features
3. **Code Review**: Submit pull requests
4. **CI/CD**: Automated testing and deployment

## 📦 Build & Deployment

### **iOS Build**
```bash
cd ios
xcodebuild -workspace City_Pluse.xcworkspace -scheme City_Pluse -configuration Release
```

### **Android Build**
```bash
cd android
./gradlew assembleRelease
```

### **Environment Configuration**
- **Development**: Mock data and debug logging
- **Production**: Real API integration and optimized performance
- **Staging**: Test environment with real APIs

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add some amazing feature'`)
4. **Write tests** for new functionality
5. **Push** to the branch (`git push origin feature/amazing-feature`)
6. **Open** a Pull Request

### **Contribution Guidelines**
- Follow the existing code style
- Add tests for new features
- Update documentation as needed
- Ensure all tests pass
- Follow TypeScript best practices

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **[Ticketmaster Discovery API](https://developer.ticketmaster.com/products-and-docs/apis/discovery-api/v2/)** for comprehensive event data
- **[React Navigation](https://reactnavigation.org/)** for seamless navigation
- **[React Native Vector Icons](https://github.com/oblador/react-native-vector-icons)** for beautiful icons
- **[React Query](https://tanstack.com/query)** for efficient data management
- **[React Native Biometrics](https://github.com/rnfirebase/react-native-biometrics)** for secure authentication

## 📞 Support & Issues

If you encounter any issues or have questions:

1. **Check Issues**: Browse existing [Issues](https://github.com/your-repo/issues)
2. **Create Issue**: Open a new issue with detailed information
3. **Include Details**: Device info, OS version, and reproduction steps
4. **Code Examples**: Provide code snippets if relevant

### **Common Issues**
- **iOS Build Issues**: Ensure Xcode and CocoaPods are up to date
- **Android Build Issues**: Check Android SDK and build tools
- **API Issues**: Verify Ticketmaster API key configuration
- **Biometric Issues**: Ensure device supports biometric authentication

---

## 🚀 Getting Started Quick Guide

1. **Clone & Install**: `git clone <repo> && npm install`
2. **iOS Setup**: `cd ios && pod install && cd ..`
3. **Run App**: `npm run ios` or `npm run android`
4. **Test**: `npm test` to verify everything works
5. **Develop**: Start building amazing features!

**Note**: This is a production-ready React Native application with enterprise-level features. For production deployment, consider implementing additional security measures, monitoring, and analytics.

---

**Built with ❤️ using React Native and TypeScript**
