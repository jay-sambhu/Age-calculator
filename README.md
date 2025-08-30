# 🎂 Age Calculator Pro - Dual Calendar

A comprehensive and beautiful React Native application that calculates your exact age with support for both English (Gregorian) and Nepali (Bikram Sambat) calendars. Built with Expo and designed for both iOS and Android platforms.

## ✨ Features

- **Dual Calendar Support**: Switch between English (AD) and Nepali (BS) calendars
- **Bidirectional Date Conversion**: Automatic conversion between calendar systems
- **Precise Age Calculation**: Get your exact age in years, months, and days
- **Live Age Updates**: Real-time updates every second
- **Life Statistics**: View total days, hours, minutes, and seconds you've lived
- **Next Birthday Countdown**: See how many days until your next birthday
- **Beautiful UI**: Modern, clean interface with card-based design
- **Cross-Platform**: Works seamlessly on both iOS and Android
- **Date Validation**: Prevents selection of future dates
- **Responsive Design**: Optimized for different screen sizes
- **Nepali Calendar Integration**: Full support for Bikram Sambat calendar system

## 📱 Screenshots

<!-- Add screenshots here -->
*Screenshots will be added soon*

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator (for Android development)

### Installation


## 🌐 Repository

This project is open source! Visit the GitHub repository here:

👉 [https://github.com/yourusername/age-calculator-dual-calendar](https://github.com/yourusername/age-calculator-dual-calendar)

---

### 📥 How to Download & Clone

You can easily get started by cloning the repository:

```bash
git clone https://github.com/yourusername/age-calculator-dual-calendar.git
cd age-calculator-dual-calendar
```

Or download the ZIP file directly from the GitHub page and extract it.

---

### 💻 Open in VS Code

1. Open Visual Studio Code.
2. Click on **File > Open Folder...** and select the project folder you just cloned or extracted.
3. (Recommended) Install the **ES7+ React/Redux/React-Native snippets** and **TypeScript Path Autocomplete** extensions for a better development experience.
4. If prompted, allow VS Code to install recommended extensions for this workspace.

---


### 📦 Install Dependencies

After opening the project in VS Code or your terminal, install the required packages:

```bash
npm install
# or
yarn install
```


### 🛣️ TypeScript Path Aliases

- This project uses the `@/` alias for cleaner imports (e.g., `@/components/NepaliDatePicker`).
- The alias is configured in `tsconfig.json`:
   ```json
   "baseUrl": ".",
   "paths": {
      "@/*": ["./*"]
   }
   ```
- If you encounter module not found errors, ensure your editor recognizes the alias and that `tsconfig.json` is present and correct.


### ▶️ Start the Development Server

```bash
npm start
# or
yarn start
```


### 📲 Run on Your Device

- Scan the QR code with Expo Go app (iOS/Android)
- Or press `i` for iOS simulator
- Or press `a` for Android emulator

## 🛠️ Built With

- **React Native** - Mobile app framework
- **Expo** - Development platform
- **TypeScript** - Type safety and better development experience
- **React Native DateTimePicker** - English date selection component
- **Custom Nepali Date Picker** - Built-in Nepali calendar date picker
- **Nepali Calendar System** - Complete Bikram Sambat calendar implementation
- **Modern UI Components** - Card-based design with beautiful styling

## 📁 Project Structure

```
age-calculator-dual-calendar/
├── app/
│   ├── index.tsx              # Main age calculator screen
│   ├── _layout.tsx            # Root layout
│   └── +not-found.tsx         # 404 screen
├── components/
│   └── NepaliDatePicker.tsx   # Custom Nepali calendar date picker
├── constants/
│   ├── colors.ts              # App color scheme
│   └── nepaliCalendar.ts      # Nepali calendar utilities and conversion
├── assets/
│   └── images/                # App icons and images
├── package.json               # Dependencies and scripts
├── app.json                   # Expo configuration
├── README.md                  # Project documentation
└── LICENSE                    # MIT License
```

## 🎯 How to Use

1. **Open the app** on your mobile device
2. **Choose calendar type** - Select between English (AD) or Nepali (BS) calendar
3. **Tap "Select your date of birth"** to open the appropriate date picker
4. **Choose your birth date** using either the standard date picker or custom Nepali date picker
5. **View automatic conversion** - See your birth date in both calendar systems
6. **Check your age** displayed in years, months, and days with live updates
7. **Explore life statistics** - View total days, hours, minutes, and seconds lived
8. **See next birthday countdown** - Know exactly when your next birthday is

### Calendar Features

- **English Calendar**: Standard Gregorian calendar (AD)
- **Nepali Calendar**: Bikram Sambat calendar (BS) with proper month names
- **Automatic Conversion**: When you select a date in one calendar, it automatically shows the equivalent date in the other
- **Accuracy Note**: Date conversions may have 1-2 days variance due to leap year calculations

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
4. **If you add new folders or files, update the `tsconfig.json` paths if needed.**
5. **If you encounter import errors with `@/`, double-check the alias configuration.**
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

### Development Guidelines

- Follow TypeScript best practices
- Add comments for complex logic
- Test on both iOS and Android
- Maintain consistent code style
- Update documentation as needed

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🧑‍💻 Troubleshooting

- **Module not found for `@/components/...` or `@/constants/...`?**
   - Make sure your `tsconfig.json` is present and contains the correct `baseUrl` and `paths` settings as shown above.
   - Restart your editor/IDE after making changes to `tsconfig.json`.
   - If using VS Code, install the "TypeScript Path Autocomplete" extension for a better experience.

- **Dependency conflicts?**
   - If you see errors about incompatible React versions, check the `package.json` and ensure all dependencies are compatible. See the documentation for each package for supported versions.

---
## 🙏 Acknowledgments

- **AI Assistance**: This project was built with the assistance of AI technology, which helped in:
  - Code generation and optimization
  - Nepali calendar system implementation
  - UI/UX design and structure planning
  - Documentation and best practices
  - Cross-platform compatibility
- **Expo Team** for the amazing development platform
- **React Native Community** for the excellent libraries and components
- **Nepali Calendar System** contributors for calendar conversion algorithms
- **Open Source Community** for inspiration and resources

## ⚠️ Important Notes for Play Store Release

### Date Conversion Accuracy
- The Nepali-English date conversion is based on standard algorithms
- There may be 1-2 days variance due to leap year calculations and calendar system differences
- This is clearly communicated to users within the app

### Privacy & Permissions
- The app does not collect any personal data
- No internet connection required for core functionality
- No unnecessary permissions requested
- All calculations are performed locally on the device

## 📞 Support

If you have any questions or need help, please:

1. Check the [Issues](https://github.com/yourusername/age-calculator-app/issues) page
2. Create a new issue if your problem isn't already listed
3. Provide detailed information about your problem

## 🔄 Version History

- **v1.0.0** - Initial release
  - Dual calendar support (English & Nepali)
  - Bidirectional date conversion
  - Live age calculation with real-time updates
  - Beautiful modern UI with card-based design
  - Cross-platform support (iOS & Android)
  - Life statistics display (days, hours, minutes, seconds)
  - Next birthday countdown
  - Custom Nepali date picker component
  - Complete Bikram Sambat calendar implementation

---