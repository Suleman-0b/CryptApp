# CryptApp

A React Native (Expo Router) crypto portfolio and wallet UI prototype styled with NativeWind and `react-native-ui-lib`.

## Features

- **Portfolio Home Dashboard**:
  - Portfolio summary card with 7-day performance indicator
  - Horizontal quick-action cards (`Pay`, `Transfer`, `Bills`)
  - Transaction history feed with color-coded incoming/outgoing amounts
- **Wallet Screen**:
  - Total balance overview with quick actions (`Deposit`, `Withdraw`, `Swap`)
  - Asset holdings breakdown (`BTC`, `ETH`, `SOL`, `USDT`)
- **Settings Stack**:
  - User profile header and navigable settings menu (`Profile`, `Notifications`, `Privacy`, `About`)

## Tech Stack

- **Framework:** Expo & React Native (`expo-router`)
- **Styling:** NativeWind (Tailwind CSS) + React Native `StyleSheet`
- **UI Components:** `react-native-ui-lib`, `@expo/vector-icons`, `react-native-gesture-handler`

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/Suleman-0b/CryptApp.git
   cd CryptApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the app**
   ```bash
   npx expo start
   ```

## Project Structure

```text
├── app/
│   ├── _layout.tsx              # Root stack & GestureHandlerRootView
│   └── (tabs)/
│       ├── _layout.tsx          # Bottom tabs (Home, Wallet, Settings)
│       ├── index.tsx            # Portfolio dashboard
│       ├── wallet.tsx           # Wallet & asset holdings
│       └── Settings/            # Nested settings stack
├── assets/Data/                 # Local JSON mock data (transactions, settings)
├── components/                  # HomeCard, TransactionComp, HistoryTrans, BoxIcon
└── constants/                   # Theme colors
```
