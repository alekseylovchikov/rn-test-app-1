# RN Course App 📱

A modern React Native mobile application built with [Expo](https://expo.dev) and [Expo Router](https://docs.expo.org/router/introduction/). This project demonstrates best practices for building cross-platform mobile applications with TypeScript, custom components, and file-based routing.

## 📋 Features

- **Cross-platform support**: iOS, Android, and Web
- **File-based routing** with Expo Router
- **TypeScript** for type safety
- **Custom reusable components**
- **Modern React** with hooks
- **Native module integrations** (haptics, fonts, icons, and more)
- **ESLint configuration** for code quality

## 🛠️ Tech Stack

- **Framework**: [Expo](https://expo.dev) ~54.0
- **Language**: [TypeScript](https://www.typescriptlang.org/) ~5.9
- **Navigation**: [Expo Router](https://docs.expo.dev/router/introduction/) ~6.0
- **UI Components**: React Native with custom components
- **Icons**: [@expo/vector-icons](https://icons.expo.fyi/)
- **Animations**: React Native Reanimated
- **Package Manager**: npm

## 📁 Project Structure

```
rn-course-app/
├── app/                      # Main app directory (file-based routing)
│   ├── _layout.tsx          # Root layout component
│   └── index.tsx            # Home screen
├── app-example/             # Example app (reference implementation)
│   ├── app/                 # Example routes
│   └── components/          # Example components
├── components/              # Reusable components
│   ├── Button.tsx
│   ├── CustomComponent.tsx
│   └── ...
├── assets/                  # Static assets (images, fonts)
├── app.json                 # Expo configuration
├── tsconfig.json            # TypeScript configuration
├── eslint.config.js         # ESLint rules
└── package.json             # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- iOS Simulator (macOS) or Android Emulator
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (optional but recommended)

### Installation

1. **Clone or navigate to the project**

   ```bash
   cd rn-course-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

### Running the App

After starting the development server, choose your platform:

- **iOS Simulator**: Press `i`
- **Android Emulator**: Press `a`
- **Web**: Press `w`
- **Expo Go**: Scan the QR code with your phone using the [Expo Go app](https://expo.dev/go)

## 📝 Available Scripts

| Script                  | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm start`             | Start the Expo development server                        |
| `npm run ios`           | Start the app on iOS Simulator                           |
| `npm run android`       | Start the app on Android Emulator                        |
| `npm run web`           | Start the app on web                                     |
| `npm run lint`          | Run ESLint to check code quality                         |
| `npm run reset-project` | Reset to a blank app (moves starter code to app-example) |

## 💡 Development Guide

### Adding New Screens

Create new files in the `app/` directory. Expo Router automatically handles routing based on file structure:

```tsx
// app/about.tsx
import { Text } from "react-native";

export default function AboutScreen() {
  return <Text>About Screen</Text>;
}
```

### Creating Reusable Components

Add components to the `components/` directory:

```tsx
// components/Card.tsx
import { View, Text, StyleSheet } from "react-native";

interface CardProps {
  title: string;
  description: string;
}

export default function Card({ title, description }: CardProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, marginVertical: 8 },
  title: { fontSize: 18, fontWeight: "bold" },
});
```

### Type Safety

This project uses TypeScript. Always define component props with interfaces:

```tsx
interface ComponentProps {
  title: string;
  onPress: () => void;
}
```

## 🔧 Configuration

### App Configuration

Edit `app.json` to customize your app:

- App name, description, and version
- Splash screen and icon configuration
- Plugins and permissions
- Platform-specific settings

### TypeScript

TypeScript configuration is in `tsconfig.json`. The project uses the Expo TypeScript preset.

### ESLint

Run the linter to check code quality:

```bash
npm run lint
```

## 📚 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Guide](https://docs.expo.dev/router/introduction/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

Contributions are welcome! Please ensure:

- Code passes linting: `npm run lint`
- Components are properly typed with TypeScript
- New features include example usage

## 📄 License

This project is created for learning purposes.

---

**Happy coding! 🎉** For questions, check the [Expo Discord community](https://chat.expo.dev).
