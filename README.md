# 🏨 Emare Hotel & Restaurant

A professional, responsive hotel and restaurant website built with React, TypeScript, and modern web technologies. Features Chapa payment integration, admin dashboard, and comprehensive management systems.

## 🌟 Features

### 🎨 **Frontend Features**
- **Responsive Design**: Mobile-first approach with professional UI/UX
- **Hero Section**: Dynamic rotating features with smooth animations
- **Menu System**: Advanced search, filtering, and sorting capabilities
- **Room Booking**: Complete booking system with date selection and customer info
- **Review System**: Customer review submission and admin approval workflow
- **Service Requests**: In-room and table service ordering system
- **Payment Integration**: Chapa payment gateway for Ethiopian market

### 💳 **Payment System**
- **Chapa Integration**: Full payment processing with validation
- **Multiple Payment Methods**: Web, Telebirr, M-Pesa, Amole
- **Payment Analytics**: Real-time transaction tracking and statistics
- **Transaction History**: Complete payment audit trail
- **Revenue Analytics**: Professional dashboard with metrics

### 🔧 **Admin Dashboard**
- **Content Management**: Menu, services, and content editing
- **Order Management**: Complete order tracking and processing
- **Review Management**: Approve/reject customer reviews
- **Analytics Dashboard**: Revenue, orders, and performance metrics
- **Inventory Management**: Stock tracking and management
- **Expense Tracking**: Financial management tools

### 🛠️ **Technical Features**
- **Progressive Web App**: PWA capabilities with offline support
- **TypeScript**: Full type safety and better development experience
- **Modern UI**: Shadcn/ui components with Tailwind CSS
- **State Management**: Custom hooks for cart, orders, and admin functions
- **Local Storage**: Data persistence for offline functionality
- **Service Worker**: Background sync and caching

## 🚀 **Tech Stack**

- **Frontend**: React 18, TypeScript, Vite
- **UI Framework**: Shadcn/ui, Tailwind CSS
- **State Management**: React Hooks, Context API
- **Payment**: Chapa Checkout JavaScript SDK
- **Icons**: Lucide React
- **Charts**: Recharts
- **Notifications**: Sonner, React Hot Toast

## 📦 **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/fitsumhub/emare-hotel.git
   cd emare-hotel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file
   VITE_CHAPA_PUBLIC_KEY=your_chapa_public_key
   VITE_CHAPA_SECRET_KEY=your_chapa_secret_key
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

## 🔧 **Configuration**

### Chapa Payment Setup
1. Get your API keys from [Chapa Dashboard](https://dashboard.chapa.co/)
2. Add keys to `.env` file
3. Update callback URLs in `src/config/chapa.ts`

### Admin Access
- **URL**: `/admin`
- **Default Credentials**: 
  - Username: `admin`
  - Password: `admin123`

## 📱 **PWA Features**

- **Installable**: Add to home screen on mobile devices
- **Offline Support**: Service worker for offline functionality
- **App-like Experience**: Full-screen mode and native feel
- **Push Notifications**: Real-time updates and alerts

## 🎯 **Key Components**

### Frontend Components
- `HeroSection`: Dynamic hero with rotating features
- `MenuSection`: Advanced menu with search and filters
- `RoomBooking`: Complete booking system
- `ReviewsSection`: Customer review display
- `HotelFooter`: Footer with review submission
- `CartSidebar`: Shopping cart and checkout

### Admin Components
- `AdminDashboard`: Main admin interface
- `PaymentAnalytics`: Payment tracking and analytics
- `MenuManager`: Menu item management
- `OrderManager`: Order processing system
- `ReviewManager`: Review approval system

### Payment System
- `ChapaService`: Payment processing service
- `ChapaPayment`: Payment form component
- `PaymentAnalytics`: Transaction analytics

## 🌐 **Deployment**

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify
1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

### Manual Deployment
```bash
npm run build
# Upload dist/ folder to your hosting provider
```

## 📊 **Analytics & Monitoring**

- **Payment Analytics**: Real-time transaction tracking
- **Revenue Metrics**: Total revenue and success rates
- **Order Analytics**: Order volume and trends
- **Review Analytics**: Customer satisfaction metrics

## 🔒 **Security Features**

- **Input Validation**: Comprehensive form validation
- **XSS Protection**: Sanitized user inputs
- **CSRF Protection**: Secure payment processing
- **Admin Authentication**: Protected admin routes

## 🎨 **Design System**

- **Color Palette**: Professional coffee and gold theme
- **Typography**: Modern, readable fonts
- **Spacing**: Consistent spacing system
- **Components**: Reusable UI components
- **Responsive**: Mobile-first design approach

## 📈 **Performance**

- **Lazy Loading**: Component-based code splitting
- **Image Optimization**: Optimized images and lazy loading
- **Caching**: Service worker caching strategy
- **Bundle Size**: Optimized production builds

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Fitsum Enunu**
- GitHub: [@fitsumhub](https://github.com/fitsumhub)
- Email: FitsumEnunu21@gmail.com
- YouTube: [A+ ETHIOPIA](https://youtube.com/@aplusethiopia)

## 🙏 **Acknowledgments**

- Chapa for payment integration
- Shadcn/ui for beautiful components
- Tailwind CSS for styling
- React community for amazing tools

---

**Built with ❤️ by Fitsum Enunu for the Ethiopian hospitality industry**