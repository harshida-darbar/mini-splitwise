# 💰 Mini Splitwise - Expense Splitting Made Easy

A modern, responsive web application for splitting expenses among friends and groups, built with React and Vite. Perfect for managing shared costs during trips, dinners, or any group activities.

## 🚀 Live Demo
[View Live Demo](your-deployed-link-here)

## ✨ Features

- **👥 Group Management**: Create and manage expense groups with friends
- **💸 Expense Tracking**: Add expenses with detailed breakdown
- **🧮 Smart Calculations**: Automatic balance calculations and split amounts
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **💾 Local Storage**: Data persistence using browser local storage
- **🎨 Modern UI**: Clean, intuitive interface with Tailwind CSS
- **⚡ Real-time Updates**: Instant balance updates after adding expenses

## 🛠️ Tech Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Build Tool**: Vite
- **Storage**: Browser Local Storage

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/mini-splitwise.git
   cd mini-splitwise
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 How to Use

1. **Create a Group**: Click "Add Group" and enter group name and friends
2. **Add Expenses**: Select a group and click "Add Expense"
3. **Fill Details**: Enter description, amount, who paid, and split between whom
4. **View Balances**: See real-time balance calculations for each member
5. **Track History**: View all expenses in the "Recent Expenses" section

## 📁 Project Structure

```
mini-splitwise/
├── src/
│   ├── Components/
│   │   ├── Group.jsx          # Main groups listing page
│   │   ├── AddGroup.jsx       # Create new group form
│   │   └── GroupDetails.jsx   # Group details and expense management
│   ├── App.jsx                # Main app component with routing
│   ├── App.css               # Global styles
│   └── main.jsx              # App entry point
├── public/                   # Static assets
├── package.json             # Dependencies and scripts
└── README.md               # Project documentation
```

## 🎨 Screenshots

### Groups Dashboard
![Groups Dashboard](screenshots/groups-dashboard.png)

### Add Expense Modal
![Add Expense](screenshots/add-expense.png)

### Expense Details
![Expense Details](screenshots/expense-details.png)

## 🚀 Deployment

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically build and deploy

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Harshida**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

## 🙏 Acknowledgments

- Inspired by Splitwise
- Built with React and Vite
- Styled with Tailwind CSS
- Icons from React Icons

---

⭐ Star this repository if you found it helpful!