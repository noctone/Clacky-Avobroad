# Avobroad - Agricultural Marketplace Platform 🥑

A comprehensive Web2 platform connecting avocado farmers and buyers with AI-powered quality certification, secure escrow transactions, and market insights.

Here's a link to the app:https://5173-c960320d6ff2-web.clackypaas.com/https://5173-c960320d6ff2-web.clackypaas.com/ 
## 🌟 Features

### For Farmers
- **Produce Upload**: Upload avocado images with metadata
- **AI Quality Grading**: Automatic quality assessment and grading (A+, A, B, C)
- **Digital Certificates**: S3-stored quality certificates with blockchain placeholders
- **KYC Verification**: Identity verification system for marketplace access
- **Sales Management**: Track listings, sales, and ratings

### For Buyers
- **Marketplace Browsing**: Search and filter certified produce
- **Secure Escrow**: Payment held until delivery confirmation
- **Transaction Tracking**: Monitor purchase status (pending → in transit → delivered)
- **Farmer Ratings**: Rate and review farmers post-delivery

### For Experts
- **Community Forum**: Answer questions and provide agricultural advice
- **Knowledge Sharing**: Participate in Q&A discussions

### For Admins
- **User Management**: Oversee all platform users
- **KYC Approvals**: Review and approve farmer verifications
- **Analytics Dashboard**: Platform statistics and insights
- **Fraud Monitoring**: Transaction oversight and fraud checks

### Additional Features
- **Market Insights**: Price trends, volume analysis, and forecasting
- **Community Forum**: Discussion board with expert Q&A
- **Role-Based Access**: Farmer, Buyer, Expert, Admin roles
- **Responsive Design**: Professional agricultural theme with green accents

## 🛠 Tech Stack

### Frontend
- **React 18** with Vite
- **Tailwind CSS** - Professional agricultural design system
- **React Router** - Client-side routing
- **Zustand** - State management with persistence
- **Axios** - HTTP client
- **Recharts** - Data visualization
- **React Dropzone** - File uploads
- **Lucide React** - Icon library

### Backend
- **Node.js** with Express
- **PostgreSQL 15** - Relational database
- **JWT** - Authentication & authorization
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **Express Validator** - Input validation

## 📁 Project Structure

```
avobroad/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   └── Layout/      # Navbar, Sidebar, Layout
│   │   ├── pages/           # Route pages
│   │   │   ├── Auth/        # Login, Register
│   │   │   ├── Dashboard/   # Main dashboard
│   │   │   ├── Farmer/      # Farmer-specific pages
│   │   │   ├── Buyer/       # Buyer-specific pages
│   │   │   ├── Marketplace/ # Browse & detail pages
│   │   │   ├── Insights/    # Market insights
│   │   │   ├── Forum/       # Community forum
│   │   │   └── Admin/       # Admin dashboard
│   │   ├── services/        # API services
│   │   ├── store/           # Zustand stores
│   │   └── index.css        # Design system
│   └── vite.config.js
├── backend/                  # Node.js + Express backend
│   ├── src/
│   │   ├── routes/          # API routes
│   │   │   ├── auth.routes.js
│   │   │   ├── produce.routes.js
│   │   │   ├── transaction.routes.js
│   │   │   ├── kyc.routes.js
│   │   │   ├── forum.routes.js
│   │   │   ├── insights.routes.js
│   │   │   └── admin.routes.js
│   │   ├── services/        # Business logic
│   │   │   └── ai.service.js
│   │   ├── middleware/      # Auth middleware
│   │   ├── config/          # Database config
│   │   └── server.js        # Express server
│   ├── uploads/             # File storage (S3 simulation)
│   └── .env                 # Environment variables
└── package.json             # Workspace config
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20.x
- PostgreSQL 15
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd avobroad
```

2. **Install dependencies**
```bash
npm install
cd frontend && npm install
cd ../backend && npm install
```

3. **Set up database**
```bash
# Create PostgreSQL database
createdb -h localhost -U postgres avobroad

# Update backend/.env with your database credentials
```

4. **Configure environment**
Edit `backend/.env`:
```env
PORT=3000
DB_HOST=127.0.0.1
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=avobroad
JWT_SECRET=your_jwt_secret
```

5. **Run the application**
```bash
# From root directory
npm run dev

# Or separately:
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

6. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api

## 🔐 Demo Accounts

Test the platform with pre-configured demo accounts:

| Role   | Email              | Password    | Features                          |
|--------|--------------------|-------------|-----------------------------------|
| Farmer | farmer@demo.com    | password123 | Upload produce, view sales        |
| Buyer  | buyer@demo.com     | password123 | Browse marketplace, make purchases|
| Expert | expert@demo.com    | password123 | Participate in forum              |
| Admin  | admin@demo.com     | password123 | KYC approvals, user management    |

## 🎨 Design System

The platform uses a professional agricultural design system:

### Color Palette
- **Primary Green**: #2D5016 (Dark) → #6B8E23 (Medium) → #8ec977 (Light)
- **Semantic Tokens**: Theme-aware colors for text, backgrounds, and borders
- **Status Colors**: Success, Warning, Error, Info

### Design Principles
- Clean, trustworthy aesthetics
- Responsive layouts
- Accessible typography
- Clear call-to-action elements
- Dark/Light mode support

## 📊 Database Schema

### Main Tables
- **users**: User accounts with roles and KYC status
- **kyc**: KYC verification documents and status
- **produce**: Avocado listings with AI grades
- **certificates**: Quality certificates with blockchain placeholders
- **transactions**: Escrow-enabled purchase records
- **forum_posts** & **forum_replies**: Community discussions
- **market_data**: Price trends and forecasting data

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Produce
- `POST /api/produce` - Upload produce (Farmer, requires KYC)
- `GET /api/produce/marketplace` - Browse marketplace
- `GET /api/produce/farmer/my-produce` - Get farmer's produce
- `GET /api/produce/:id` - Get produce details

### Transactions
- `POST /api/transactions` - Create purchase (escrow)
- `PATCH /api/transactions/:id/confirm-delivery` - Confirm delivery
- `PATCH /api/transactions/:id/rate` - Rate farmer
- `GET /api/transactions/buyer/purchases` - Get buyer's purchases
- `GET /api/transactions/farmer/sales` - Get farmer's sales

### KYC
- `POST /api/kyc` - Submit KYC
- `GET /api/kyc/status` - Get KYC status

### Forum
- `GET /api/forum/posts` - Get all posts
- `POST /api/forum/posts` - Create post
- `GET /api/forum/posts/:id/replies` - Get replies
- `POST /api/forum/posts/:id/replies` - Create reply

### Insights
- `GET /api/insights` - Get market insights

### Admin
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/kyc/pending` - Pending KYC applications
- `PATCH /api/admin/kyc/:id/approve` - Approve KYC
- `PATCH /api/admin/kyc/:id/reject` - Reject KYC
- `GET /api/admin/users` - Get all users

## 🧪 Testing

Test API endpoints using curl:

```bash
# Health check
curl http://localhost:3000/api/health

# Register user
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123","role":"farmer"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"farmer@demo.com","password":"password123"}'
```

## 🔐 Security Features

- JWT-based authentication
- Bcrypt password hashing
- Role-based access control (RBAC)
- KYC verification for farmers
- Input validation
- SQL injection protection
- CORS configuration
- Fraud detection placeholders

## 🚧 Future Enhancements

### Blockchain Integration (Placeholders Ready)
- Smart contract escrow
- Certificate immutability
- Transaction transparency

### Additional Features
- Real-time notifications
- Advanced AI grading models
- Multi-language support
- Mobile applications
- Payment gateway integration
- Advanced analytics

## 📝 License

This project is developed for demonstration purposes.

## 👥 Contributors

Built with ❤️ for the agricultural community

---

**Note**: This is a Web2 platform with blockchain integration placeholders for future enhancement. The escrow system is currently simulated on the backend with database status tracking.
