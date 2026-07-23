# Halo Gold Mobile

Aplikasi mobile **Halo Gold** yang dibangun menggunakan **React Native** dan **TypeScript**.

---

## Tech Stack

- React Native CLI
- TypeScript

---

# Requirement

Pastikan environment development sudah terinstall.

### Node.js

Minimal

```
v20+
```

### Bun

Install Bun

```bash
curl -fsSL https://bun.sh/install | bash
```

atau

```bash
brew install oven-sh/bun/bun
```

### Android

- Android Studio
- Android SDK
- JDK 17
- Android Emulator / Physical Device

### iOS

- Xcode
- CocoaPods

---

# Installation

Clone project

```bash
git clone <repository-url>
```

Masuk ke project

```bash
cd HaloGold
```

Install dependency

```bash
bun install
```

---

## iOS

Install pods

```bash
cd ios
pod install
cd ..
```

---

# Running Project

### Android

```bash
bun android
```

atau

```bash
npx react-native run-android
```

---

### iOS

```bash
bun ios
```

atau

```bash
npx react-native run-ios
```

---

# Project Structure

```
src
│
├── assets
│   ├── fonts
│   ├── icons
│   └── images
│
├── components
│
├── navigation
│
├── screens
│
├── hooks
│
├── services
│
├── themes
│
├── utils
│
├── types
│
└── constants
```
