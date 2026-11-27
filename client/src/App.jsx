import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import CourtDetailPage from './pages/CourtDetailPage';
import BookingCartPage from './pages/BookingCartPage';
import BookingHistoryPage from './pages/BookingHistoryPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import OwnerCourtsPage from './pages/OwnerCourtsPage';
import PaymentPage from './pages/PaymentPage';

function LandingPlaceholder() {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 max-w-2xl mx-auto">
      <h1 className="font-display font-extrabold text-3xl text-slate-900">
        Hệ thống đặt sân thể thao <span className="text-emerald-600">SânNhanh</span>
      </h1>
      <p className="text-sm text-slate-600">
        Đặt sân theo khung giờ, giỏ đặt sân Redux và thanh toán chuyển khoản VietQR.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/login"
          className="px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
        >
          Đăng nhập
        </Link>
        <Link
          to="/bookings"
          className="px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-xl border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
        >
          Lịch sử đặt sân
        </Link>
      </div>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-4 max-w-lg mx-auto">
      <p className="font-display font-extrabold text-5xl text-emerald-600 tabular-nums">404</p>
      <h1 className="font-display font-bold text-xl text-slate-900">Không tìm thấy trang</h1>
      <Link
        to="/"
        className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
      >
        Về trang chủ
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPlaceholder />} />
        <Route path="/courts/:id" element={<CourtDetailPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <BookingCartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/payment/:paymentCode"
          element={
            <ProtectedRoute>
              <PaymentPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <ProtectedRoute>
              <BookingHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner/courts"
          element={
            <ProtectedRoute roles={['owner']}>
              <OwnerCourtsPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
