import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword'; // NEW
import Layout from './components/Layout';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import ProductList from './pages/admin/ProductList';
import ProductForm from './pages/admin/ProductForm';
import SubscriptionList from './pages/admin/SubscriptionList';
import SubscriptionDetail from './pages/admin/SubscriptionDetail';
import Reporting from './pages/admin/Reporting'; // NEW
import Configuration from './pages/admin/Configuration'; // NEW
import DiscountList from './pages/admin/DiscountList'; // NEW
import DiscountForm from './pages/admin/DiscountForm'; // NEW
import PaymentList from './pages/admin/PaymentList';   // NEW

// Portal Pages
import PortalHome from './pages/portal/PortalHome';
import Shop from './pages/portal/Shop'; // NEW
import Cart from './pages/portal/Cart.js'; // NEW
import MyOrders from './pages/portal/MyOrders'; // NEW
import OrderDetail from './pages/portal/OrderDetail'; // NEW
import MySubscription from './pages/portal/MySubscription'; // NEW

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/unauthorized" />;
  return children;
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* Admin Routes */}
          <Route path="/app" element={<ProtectedRoute allowedRoles={['admin', 'internal']}><Layout type="admin" /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<ProductList />} />
            <Route path="products/new" element={<ProductForm />} />
            <Route path="subscriptions" element={<SubscriptionList />} />
            <Route path="subscriptions/:id" element={<SubscriptionDetail />} />
            <Route path="reporting" element={<Reporting />} />
            <Route path="configuration" element={<Configuration />} />
            <Route path="discounts" element={<DiscountList />} />
            <Route path="discounts/new" element={<DiscountForm />} />
            <Route path="payments" element={<PaymentList />} />
          </Route>

          {/* Portal Routes */}
          <Route path="/portal" element={<ProtectedRoute allowedRoles={['portal']}><Layout type="portal" /></ProtectedRoute>}>
            <Route index element={<PortalHome />} />
            <Route path="shop" element={<Shop />} />
            <Route path="cart" element={<Cart />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="subscription" element={<MySubscription />} />
          </Route>

          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}