import { Route, Routes } from 'react-router-dom';

function WelcomePlaceholder() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-md space-y-2">
        <h1 className="font-display font-extrabold text-2xl text-emerald-700">SânNhanh</h1>
        <p className="text-sm text-slate-600">Khung hệ thống đặt sân thể thao đã sẵn sàng.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<WelcomePlaceholder />} />
    </Routes>
  );
}
