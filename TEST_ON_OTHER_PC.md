# 🖥️ Testing Beaver Wallet on Other PCs

This guide shows you how to test the Beaver Wallet on multiple computers for real P2P Bluetooth testing.

## 🌐 **Option 1: Web-Based Testing (Recommended)**

### **Step 1: Start the Web Server**
On your main PC (where the project is located):
```bash
# Navigate to the project directory
cd C:\Users\Admin\Documents\GitHub\Beaver-Wallet

# Start the web server
python -m http.server 8080
```

### **Step 2: Access from Other PCs**
On any other PC in the same network:
1. Open a web browser (Chrome, Firefox, Edge)
2. Go to: `http://192.168.1.169:8080/web-bluetooth-test.html`
3. The Beaver Wallet testing interface will load

### **Step 3: Test Bluetooth P2P**
1. **Initialize Bluetooth** on each PC
2. **Start Discovery** to find other devices
3. **Send Transactions** between the PCs
4. **Monitor Logs** for real-time activity

## 📱 **Option 2: Mobile Device Testing**

### **Android/iPhone Testing**
1. Connect your phone to the same WiFi network
2. Open browser and go to: `http://192.168.1.169:8080/web-bluetooth-test.html`
3. Test Bluetooth functionality on mobile devices

## 🔧 **Option 3: Real Android App Testing**

### **Prerequisites for Each PC:**
- Node.js installed
- Android Studio (for Android development)
- Android device with USB debugging enabled

### **Setup Steps:**

#### **PC 1 (Main Development PC):**
```bash
# Clone the repository
git clone https://github.com/your-username/Beaver-Wallet.git
cd Beaver-Wallet

# Install dependencies
npm install

# Start Metro bundler
npm start
```

#### **PC 2 (Testing PC):**
```bash
# Clone the repository
git clone https://github.com/your-username/Beaver-Wallet.git
cd Beaver-Wallet

# Install dependencies
npm install

# Build and install on Android device
npm run android
```

### **Real Bluetooth Testing:**
1. **Connect Android devices** to each PC via USB
2. **Enable USB debugging** on both devices
3. **Install the app** on both devices
4. **Test P2P Bluetooth transfers** between devices

## 🌍 **Option 4: Internet-Based Testing**

### **Deploy to GitHub Pages:**
1. Push your code to GitHub
2. Enable GitHub Pages in repository settings
3. Access from anywhere: `https://your-username.github.io/Beaver-Wallet/web-bluetooth-test.html`

### **Deploy to Netlify/Vercel:**
1. Upload the `web-bluetooth-test.html` file
2. Get a public URL for global access
3. Share the URL with testers worldwide

## 🧪 **Testing Scenarios**

### **Scenario 1: Local Network Testing**
- **Setup**: 2-3 PCs on same WiFi
- **Test**: Web interface Bluetooth simulation
- **Goal**: Verify device discovery and transaction flow

### **Scenario 2: Real Device Testing**
- **Setup**: 2 Android devices with the app installed
- **Test**: Actual Bluetooth P2P transfers
- **Goal**: Verify real Bluetooth functionality

### **Scenario 3: Cross-Platform Testing**
- **Setup**: Mix of PCs, Android, and iOS devices
- **Test**: Web interface on different platforms
- **Goal**: Verify cross-platform compatibility

## 📊 **Testing Checklist**

### **Web Interface Testing:**
- [ ] **Bluetooth API Support** - Check if browser supports Web Bluetooth
- [ ] **Device Discovery** - Verify simulated device discovery works
- [ ] **Transaction Flow** - Test sending/receiving transactions
- [ ] **Error Handling** - Test various error scenarios
- [ ] **Performance** - Check response times and UI responsiveness

### **Real Device Testing:**
- [ ] **App Installation** - Verify app installs correctly
- [ ] **Bluetooth Permissions** - Check permission requests
- [ ] **Device Pairing** - Test device discovery and connection
- [ ] **Transaction Processing** - Verify actual P2P transfers
- [ ] **Data Persistence** - Check transaction history storage

## 🔍 **Troubleshooting**

### **Common Issues:**

#### **Web Interface Not Loading:**
- Check if the web server is running
- Verify the IP address is correct
- Ensure both PCs are on the same network
- Try accessing with different browsers

#### **Bluetooth Not Working:**
- Check if Web Bluetooth API is supported
- Ensure Bluetooth is enabled on the device
- Try on Chrome/Edge (better Web Bluetooth support)
- Check browser permissions

#### **Real Device Issues:**
- Verify USB debugging is enabled
- Check Android Studio installation
- Ensure ADB can detect the device
- Check Bluetooth permissions in app settings

## 📈 **Performance Testing**

### **Metrics to Monitor:**
- **Device Discovery Time**: < 5 seconds
- **Transaction Processing**: < 2 seconds
- **UI Responsiveness**: < 100ms
- **Memory Usage**: < 100MB
- **Battery Impact**: < 5% per hour

### **Load Testing:**
- Test with multiple devices simultaneously
- Send rapid transactions
- Monitor system resources
- Check for memory leaks

## 🚀 **Next Steps**

After successful testing:

1. **Deploy Smart Contracts** - Deploy BEAVER and testBEAVER tokens
2. **Integration Testing** - Connect to real blockchain
3. **Security Audit** - Conduct comprehensive security review
4. **User Testing** - Gather feedback from real users
5. **Production Deployment** - Launch the final product

## 📞 **Support**

If you encounter issues:

1. **Check the troubleshooting section above**
2. **Review browser console logs** for errors
3. **Test with different browsers/devices**
4. **Check network connectivity**
5. **Verify all prerequisites are met**

---

**Happy Multi-PC Testing! 🐾**

For more information, see the main [README.md](README.md) and [TESTING.md](TESTING.md).

