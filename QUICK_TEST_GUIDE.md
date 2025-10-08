# 🚀 Quick Test Guide - Multi-PC Testing

## 🌐 **Web-Based Testing (Easiest)**

### **On Your Main PC:**
1. **Double-click** `start-web-server.bat` OR
2. **Run command**: `python -m http.server 8080`

### **On Other PCs:**
1. **Open browser** (Chrome/Edge recommended)
2. **Go to**: `http://192.168.1.169:8080/web-bluetooth-test.html`
3. **Test Bluetooth P2P** functionality

## 📱 **Mobile Testing**

### **Android/iPhone:**
1. **Connect to same WiFi** as main PC
2. **Open browser** and go to: `http://192.168.1.169:8080/web-bluetooth-test.html`
3. **Test on mobile devices**

## 🔧 **Real Android App Testing**

### **Setup on Each PC:**
```bash
git clone https://github.com/your-username/Beaver-Wallet.git
cd Beaver-Wallet
npm install
npm run android
```

## 📋 **Quick Test Checklist**

- [ ] **Web server running** on main PC
- [ ] **Other PCs can access** the web interface
- [ ] **Bluetooth API supported** in browser
- [ ] **Device discovery** working
- [ ] **Transaction sending** functional
- [ ] **Real-time logs** updating

## 🆘 **Troubleshooting**

**Can't access web interface?**
- Check if both PCs are on same WiFi
- Verify IP address: `192.168.1.169`
- Try different browser (Chrome/Edge)

**Bluetooth not working?**
- Use Chrome/Edge (better Web Bluetooth support)
- Check if Bluetooth is enabled
- Grant browser permissions

## 📞 **Need Help?**

See detailed guide: `TEST_ON_OTHER_PC.md`

---

**Happy Testing! 🐾**

