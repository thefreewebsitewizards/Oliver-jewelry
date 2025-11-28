import './index.css';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import HotSellers from './pages/HotSellers';
import NewlyAdded from './pages/NewlyAdded';
import AboutUs from './pages/AboutUs';
import ProductDetail from './pages/ProductDetail';
import ContactUs from './pages/ContactUs';
import Cart from './pages/Cart';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import Admin from './pages/Admin';
import AdminProducts from './pages/AdminProducts';
import Header from './components/Header';
import Footer from './components/Footer';

function AuthLayout() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-white min-h-screen">
      <Outlet />
    </div>
  );
}

function SiteLayout() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-white">
      <Header />
      <div className="pt-20">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/hot-sellers" element={<HotSellers />} />
          <Route path="/newly-added" element={<NewlyAdded />} />
          <Route path="/product-detail/:id" element={<ProductDetail />} />
          <Route path="/product-detail" element={<Navigate to="/product-detail/midnight-emerald-ring" replace />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
        </Route>

        <Route path="/admin" element={<Admin />} />
        <Route path="/admin-products" element={<AdminProducts />} />

        <Route path="/hotsellers" element={<Navigate to="/hot-sellers" replace />} />
        <Route path="/newlyadded" element={<Navigate to="/newly-added" replace />} />
        <Route path="/productdetail" element={<Navigate to="/product-detail" replace />} />
        <Route path="/adminproducts" element={<Navigate to="/admin-products" replace />} />
        <Route path="/signin" element={<Navigate to="/sign-in" replace />} />
        <Route path="/signup" element={<Navigate to="/sign-up" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
