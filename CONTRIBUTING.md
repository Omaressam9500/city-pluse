# 🤝 Contributing to City Pulse

Thank you for your interest in contributing to City Pulse! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher)
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)
- Git

### Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/City_Pluse.git`
3. Install dependencies: `npm install`
4. iOS setup: `cd ios && pod install && cd ..`
5. Create a feature branch: `git checkout -b feature/amazing-feature`

## 📋 Development Guidelines

### Code Style
- Use **TypeScript** for all new code
- Follow **ESLint** rules
- Use **Prettier** for formatting
- Write meaningful commit messages
- Add JSDoc comments for complex functions

### Testing
- Write unit tests for new components and functions
- Ensure all tests pass: `npm test`
- Test on both iOS and Android
- Test biometric authentication flow
- Test internationalization features

### File Structure
```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components
├── services/       # Business logic and API services
├── hooks/          # Custom React hooks
├── i18n/           # Internationalization
├── config/         # Configuration files
├── utils/          # Utility functions
├── constants/      # App constants
└── types/          # TypeScript type definitions
```

## 🔐 Security Guidelines

### Authentication
- Never commit API keys or sensitive credentials
- Use environment variables for configuration
- Test biometric authentication thoroughly
- Ensure keychain storage is properly implemented

### Data Handling
- Validate all user inputs
- Sanitize data before storage
- Use secure storage for sensitive information
- Implement proper error handling

## 🌍 Internationalization

### Adding New Languages
1. Add translations to `src/i18n/[language].json`
2. Update language configuration in `src/i18n/index.ts`
3. Test RTL layout for Arabic
4. Update documentation

### Translation Guidelines
- Use clear, concise language
- Maintain consistent terminology
- Consider cultural context
- Test with native speakers when possible

## 🧪 Testing Guidelines

### Unit Tests
- Test all component props and states
- Mock external dependencies
- Test error scenarios
- Ensure good test coverage

### Integration Tests
- Test API integration
- Test navigation flows
- Test data persistence
- Test authentication flows

### Manual Testing
- Test on different devices and screen sizes
- Test with different iOS/Android versions
- Test offline scenarios
- Test accessibility features

## 📝 Pull Request Process

1. **Create a feature branch** from `main`
2. **Make your changes** following the guidelines above
3. **Write/update tests** for your changes
4. **Update documentation** if needed
5. **Run tests** and ensure they pass
6. **Submit a pull request** with a clear description

### PR Checklist
- [ ] Code follows style guidelines
- [ ] Tests are added and passing
- [ ] Documentation is updated
- [ ] No console.log statements (use proper logging)
- [ ] Biometric authentication tested
- [ ] Internationalization features tested
- [ ] Both iOS and Android tested

## 🐛 Bug Reports

When reporting bugs, please include:
- Device and OS information
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Console logs (if any)

## 💡 Feature Requests

When requesting features, please include:
- Clear description of the feature
- Use case and benefits
- Proposed implementation approach
- Any alternatives considered

## 📞 Getting Help

- **Issues**: Use GitHub Issues for bug reports and feature requests
- **Discussions**: Use GitHub Discussions for questions and ideas
- **Documentation**: Check the README and inline code comments

## 🏆 Recognition

Contributors will be recognized in:
- Project README
- Release notes
- GitHub contributors page

## 📄 License

By contributing to City Pulse, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to City Pulse! 🚀 