# User Experience Design

## 🎨 Design Philosophy

Beaver Wallet is designed with the principle that cryptocurrency should be as simple and intuitive as using cash. Our user experience focuses on accessibility, security, and delight, making P2P transactions feel natural and effortless.

## 🎯 Design Principles

### 1. **Simplicity First**
- Clean, uncluttered interfaces
- Minimal cognitive load
- Progressive disclosure of complexity
- Intuitive navigation patterns

### 2. **Security by Design**
- Security features that don't compromise usability
- Clear security indicators and feedback
- Biometric authentication integration
- Transparent transaction processes

### 3. **Offline-First Experience**
- Seamless offline/online transitions
- Clear connectivity status indicators
- Graceful degradation when offline
- Local-first data management

### 4. **Accessibility for All**
- WCAG 2.1 AA compliance
- Support for screen readers
- High contrast mode
- Scalable text and touch targets

## 📱 Mobile App Design

### Home Screen (Dashboard)
```
┌─────────────────────────────────────────────────────────────┐
│  🦫 Beaver Wallet                    ⚙️ Settings    🔔 Notifications │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    Total Balance                        │ │
│  │                                                         │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │ │
│  │  │   $BEAVER   │  │  testBEAVER │  │    Total    │     │ │
│  │  │   1,234.56  │  │    567.89   │  │  1,802.45   │     │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘     │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  📤 Send    📥 Receive    📊 History    👥 Contacts    │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │                    Recent Transactions                  │ │
│  │                                                         │ │
│  │  📤 Sent 50 BEAVER to Alice    2 hours ago    -50.00   │ │
│  │  📥 Received 25 BEAVER from Bob 1 day ago     +25.00   │ │
│  │  📤 Sent 10 testBEAVER to Carol 2 days ago    -10.00   │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  🔵 Bluetooth Connected • 3 devices nearby                  │
└─────────────────────────────────────────────────────────────┘
```

### Send Transaction Flow
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back                    Send BEAVER              ⚙️ More │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Amount                                                  │ │
│  │                                                         │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │                                                     │ │ │
│  │  │                   0.00                              │ │ │
│  │  │                                                     │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐     │ │
│  │  │   $BEAVER   │  │ testBEAVER  │  │   USD       │     │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘     │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  To (Wallet Address or Contact)                         │ │
│  │                                                         │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  🔍 Search contacts or enter address...             │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  │                                                         │ │
│  │  📱 Nearby Devices (Bluetooth)                          │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  📱 Alice's iPhone (2m away)                        │ │ │
│  │  │  💻 Bob's MacBook (5m away)                         │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Transaction Fee: 0.001 BEAVER                          │ │
│  │  Estimated Time: < 30 seconds                           │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  [    Send Transaction    ]                             │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

### Receive Transaction Flow
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back                  Receive BEAVER            📋 Copy │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  Your Wallet Address                                    │ │
│  │                                                         │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  0x1234...abcd                                       │ │ │
│  │  │  📋 Copy Address                                     │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  QR Code                                                │ │
│  │                                                         │ │
│  │  ┌─────────────────────────────────────────────────────┐ │ │
│  │  │  ██████████████████████████████████████████████████ │ │ │
│  │  │  █ ██████████████████████████████████████████████ █ │ │ │
│  │  │  █ █ ██████████████████████████████████████████ █ █ │ │ │
│  │  │  █ █ █ ██████████████████████████████████████ █ █ █ │ │ │
│  │  │  █ █ █ █ ██████████████████████████████████ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ ██████████████████████████████ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ ██████████████████████████ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ ██████████████████████ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ ██████████████████ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ ██████████████ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ ██████████ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ █ ██████ █ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ █ █ ███ █ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ █ █ ███ █ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ █ ██████ █ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ █ ██████████ █ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ █ █ ██████████████ █ █ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ █ █ ██████████████████████ █ █ █ █ █ █ │ │ │
│  │  │  █ █ █ █ █ ██████████████████████████████ █ █ █ █ │ │ │
│  │  │  █ █ █ █ ██████████████████████████████████ █ █ █ │ │ │
│  │  │  █ █ █ ██████████████████████████████████████ █ █ │ │ │
│  │  │  █ ██████████████████████████████████████████████ █ │ │ │
│  │  │  ██████████████████████████████████████████████████ │ │ │
│  │  └─────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────┘ │
│                                                             │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │  🔵 Waiting for incoming transaction...                 │ │
│  │  📱 Share this QR code or address with sender           │ │
│  └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

## 💻 Desktop App Design

### Main Window
```
┌─────────────────────────────────────────────────────────────────────────────┐
│  🦫 Beaver Wallet                                    ⚙️ Settings  🔔  📊    │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │                              Dashboard                                  │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  Total Portfolio Value: $1,802.45                                   │ │ │
│  │  │                                                                     │ │ │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐ │ │ │
│  │  │  │   $BEAVER   │  │  testBEAVER │  │    USD      │  │  24h Change │ │ │ │
│  │  │  │   1,234.56  │  │    567.89   │  │  1,802.45   │  │    +5.23%   │ │ │ │
│  │  │  │   $1,234.56 │  │   $567.89   │  │             │  │   📈 📉     │ │ │ │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘ │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  📤 Send    📥 Receive    📊 History    👥 Contacts    🔧 Settings  │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  Recent Transactions                                                │ │ │
│  │  │  ┌─────────────────────────────────────────────────────────────────┐ │ │ │
│  │  │  │  📤 Sent 50 BEAVER to Alice    2 hours ago    -50.00   ✅      │ │ │ │
│  │  │  │  📥 Received 25 BEAVER from Bob 1 day ago     +25.00   ✅      │ │ │ │
│  │  │  │  📤 Sent 10 testBEAVER to Carol 2 days ago    -10.00   ✅      │ │ │ │
│  │  │  │  📤 Sent 100 BEAVER to David   3 days ago     -100.00  ⏳      │ │ │ │
│  │  │  └─────────────────────────────────────────────────────────────────┘ │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  🔵 Bluetooth Status: Connected • 3 devices nearby                  │ │ │
│  │  │  🌐 Network Status: Online • Syncing with blockchain...             │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Quick Actions                                                          │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │ │
│  │  │  📤 Send    │  │  📥 Receive │  │  📊 Charts  │  │  👥 Contacts│   │ │
│  │  │  BEAVER     │  │  BEAVER     │  │  & Analytics│  │  & Addresses│   │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Send Transaction Dialog
```
┌─────────────────────────────────────────────────────────────────────────────┐
│  Send BEAVER                                                    ✕ Close     │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Amount                                                                 │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │                                                                     │ │ │
│  │  │                   0.00                                              │ │ │
│  │  │                                                                     │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐   │ │
│  │  │   $BEAVER   │  │ testBEAVER  │  │   USD       │  │   Max       │   │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘   │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  To                                                                     │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  🔍 Search contacts or enter wallet address...                     │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  │                                                                         │ │
│  │  📱 Nearby Devices (Bluetooth)                                          │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  📱 Alice's iPhone (2m away)                    [Connect]          │ │ │
│  │  │  💻 Bob's MacBook (5m away)                     [Connect]          │ │ │
│  │  │  📱 Carol's Android (8m away)                   [Connect]          │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  Transaction Details                                                   │ │
│  │  ┌─────────────────────────────────────────────────────────────────────┐ │ │
│  │  │  Amount: 50.00 BEAVER                                               │ │ │
│  │  │  Fee: 0.001 BEAVER                                                  │ │ │
│  │  │  Total: 50.001 BEAVER                                               │ │ │
│  │  │  Estimated Time: < 30 seconds                                       │ │ │
│  │  │  Gas Price: 20 Gwei                                                 │ │ │
│  │  └─────────────────────────────────────────────────────────────────────┘ │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────────┐ │
│  │  [    Send Transaction    ]  [    Cancel    ]                           │ │
│  └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--beaver-primary: #8B4513;      /* Beaver brown */
--beaver-secondary: #D2691E;    /* Chocolate orange */
--beaver-accent: #FFA500;       /* Orange accent */

/* Status Colors */
--success-green: #4CAF50;       /* Transaction success */
--warning-orange: #FF9800;      /* Transaction pending */
--error-red: #F44336;           /* Transaction failed */
--info-blue: #2196F3;           /* Information */

/* Neutral Colors */
--background-primary: #FFFFFF;   /* Main background */
--background-secondary: #F5F5F5; /* Secondary background */
--text-primary: #212121;         /* Primary text */
--text-secondary: #757575;       /* Secondary text */
--border-light: #E0E0E0;         /* Light borders */
```

### Typography
```css
/* Font Family */
--font-primary: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-mono: 'JetBrains Mono', 'Fira Code', monospace;

/* Font Sizes */
--text-xs: 0.75rem;    /* 12px */
--text-sm: 0.875rem;   /* 14px */
--text-base: 1rem;     /* 16px */
--text-lg: 1.125rem;   /* 18px */
--text-xl: 1.25rem;    /* 20px */
--text-2xl: 1.5rem;    /* 24px */
--text-3xl: 1.875rem;  /* 30px */
--text-4xl: 2.25rem;   /* 36px */

/* Font Weights */
--font-light: 300;
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### Spacing System
```css
/* Spacing Scale */
--space-1: 0.25rem;   /* 4px */
--space-2: 0.5rem;    /* 8px */
--space-3: 0.75rem;   /* 12px */
--space-4: 1rem;      /* 16px */
--space-5: 1.25rem;   /* 20px */
--space-6: 1.5rem;    /* 24px */
--space-8: 2rem;      /* 32px */
--space-10: 2.5rem;   /* 40px */
--space-12: 3rem;     /* 48px */
--space-16: 4rem;     /* 64px */
--space-20: 5rem;     /* 80px */
--space-24: 6rem;     /* 96px */
```

### Component Library

#### Buttons
```css
/* Primary Button */
.btn-primary {
  background: var(--beaver-primary);
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: var(--font-medium);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--beaver-secondary);
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: var(--beaver-primary);
  border: 2px solid var(--beaver-primary);
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: var(--font-medium);
}

/* Danger Button */
.btn-danger {
  background: var(--error-red);
  color: white;
  padding: var(--space-3) var(--space-6);
  border-radius: 8px;
  font-weight: var(--font-medium);
}
```

#### Cards
```css
.card {
  background: var(--background-primary);
  border: 1px solid var(--border-light);
  border-radius: 12px;
  padding: var(--space-6);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card-header {
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  margin-bottom: var(--space-4);
  color: var(--text-primary);
}

.card-content {
  color: var(--text-secondary);
  line-height: 1.6;
}
```

#### Input Fields
```css
.input-field {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--border-light);
  border-radius: 8px;
  font-size: var(--text-base);
  transition: border-color 0.2s ease;
}

.input-field:focus {
  outline: none;
  border-color: var(--beaver-primary);
  box-shadow: 0 0 0 3px rgba(139, 69, 19, 0.1);
}

.input-field.error {
  border-color: var(--error-red);
}
```

## 🔄 User Flows

### New User Onboarding
```
1. App Launch
   ├── Welcome Screen
   │   ├── App introduction
   │   ├── Key features overview
   │   └── Get Started button
   │
   ├── Wallet Creation
   │   ├── Choose wallet type (new/import)
   │   ├── Security setup (PIN/biometric)
   │   ├── Recovery phrase generation
   │   └── Recovery phrase verification
   │
   ├── Bluetooth Setup
   │   ├── Permission request
   │   ├── Device discovery test
   │   └── Connection test
   │
   └── First Transaction
       ├── Receive tutorial
       ├── Send tutorial
       └── Success celebration
```

### Send Transaction Flow
```
1. User initiates send
   ├── Amount input
   │   ├── Numeric keypad
   │   ├── Currency selection
   │   ├── Max amount option
   │   └── Amount validation
   │
   ├── Recipient selection
   │   ├── Contact search
   │   ├── Address input
   │   ├── QR code scan
   │   └── Bluetooth device selection
   │
   ├── Transaction review
   │   ├── Amount confirmation
   │   ├── Fee calculation
   │   ├── Recipient verification
   │   └── Security check
   │
   ├── Authentication
   │   ├── Biometric verification
   │   ├── PIN entry
   │   └── Security confirmation
   │
   └── Transaction processing
       ├── Bluetooth connection
       ├── Transaction signing
       ├── Blockchain broadcast
       └── Confirmation display
```

### Receive Transaction Flow
```
1. User initiates receive
   ├── Receive method selection
   │   ├── QR code display
   │   ├── Address copy
   │   ├── Bluetooth advertising
   │   └── Contact sharing
   │
   ├── Waiting for transaction
   │   ├── Connection status
   │   ├── Transaction detection
   │   ├── Amount verification
   │   └── Confirmation request
   │
   └── Transaction completion
       ├── Success notification
       ├── Balance update
       ├── Transaction history
       └── Receipt generation
```

## 🎭 Microinteractions

### Button Interactions
```css
/* Hover Effects */
.btn-hover {
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.btn-hover:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Press Effects */
.btn-press:active {
  transform: translateY(0);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

### Loading States
```css
/* Spinner Animation */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.spinner {
  animation: spin 1s linear infinite;
}

/* Pulse Animation */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

### Success Animations
```css
/* Checkmark Animation */
@keyframes checkmark {
  0% { transform: scale(0); }
  50% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.checkmark {
  animation: checkmark 0.3s ease-in-out;
}

/* Confetti Animation */
@keyframes confetti {
  0% { transform: translateY(0) rotate(0deg); opacity: 1; }
  100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
}

.confetti {
  animation: confetti 2s ease-out forwards;
}
```

## 📱 Responsive Design

### Breakpoints
```css
/* Mobile First Approach */
/* Small devices (phones, 320px and up) */
@media (min-width: 320px) { /* Base styles */ }

/* Medium devices (tablets, 768px and up) */
@media (min-width: 768px) {
  .container { max-width: 720px; }
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Large devices (desktops, 1024px and up) */
@media (min-width: 1024px) {
  .container { max-width: 960px; }
  .grid { grid-template-columns: repeat(3, 1fr); }
}

/* Extra large devices (large desktops, 1280px and up) */
@media (min-width: 1280px) {
  .container { max-width: 1200px; }
  .grid { grid-template-columns: repeat(4, 1fr); }
}
```

### Touch Targets
```css
/* Minimum touch target size */
.touch-target {
  min-width: 44px;
  min-height: 44px;
  padding: var(--space-2);
}

/* Spacing between touch targets */
.touch-spacing {
  margin: var(--space-2);
}
```

## ♿ Accessibility Features

### Screen Reader Support
```html
<!-- Semantic HTML structure -->
<main role="main">
  <h1>Beaver Wallet</h1>
  <section aria-labelledby="balance-heading">
    <h2 id="balance-heading">Balance</h2>
    <div role="status" aria-live="polite">
      Current balance: 1,234.56 BEAVER
    </div>
  </section>
</main>

<!-- ARIA labels for interactive elements -->
<button aria-label="Send BEAVER to selected contact">
  Send
</button>

<input 
  type="text" 
  aria-label="Enter amount to send"
  aria-describedby="amount-help"
/>
<div id="amount-help">Enter the amount you want to send</div>
```

### Keyboard Navigation
```css
/* Focus indicators */
.focus-visible {
  outline: 2px solid var(--beaver-primary);
  outline-offset: 2px;
}

/* Skip links */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--beaver-primary);
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 1000;
}

.skip-link:focus {
  top: 6px;
}
```

### High Contrast Mode
```css
@media (prefers-contrast: high) {
  :root {
    --text-primary: #000000;
    --text-secondary: #333333;
    --background-primary: #FFFFFF;
    --border-light: #000000;
  }
  
  .btn-primary {
    border: 2px solid #000000;
  }
}
```

## 🎨 Dark Mode Support

### Dark Theme Colors
```css
@media (prefers-color-scheme: dark) {
  :root {
    --background-primary: #121212;
    --background-secondary: #1E1E1E;
    --text-primary: #FFFFFF;
    --text-secondary: #B0B0B0;
    --border-light: #333333;
  }
  
  .card {
    background: var(--background-secondary);
    border-color: var(--border-light);
  }
  
  .input-field {
    background: var(--background-secondary);
    color: var(--text-primary);
  }
}
```

---

*This user experience design ensures that Beaver Wallet is intuitive, accessible, and delightful to use while maintaining the highest security standards.*
