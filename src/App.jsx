// import { Navigate, Route, Routes } from "react-router-dom";
// import { useAuth } from "./context/AuthContext.jsx";
// import { homeFor } from "./utils/roles.js";
// import ProtectedRoute from "./components/ProtectedRoute.jsx";
// import Layout from "./components/Layout.jsx";
// import Landing from "./pages/Landing.jsx";
// import Login from "./pages/Login.jsx";
// import Register from "./pages/Register.jsx";
// import Bookings from "./pages/Bookings.jsx";
// import BookingDetail from "./pages/BookingDetail.jsx";
// import CreateBooking from "./pages/CreateBooking.jsx";
// import Wallet from "./pages/Wallet.jsx";
// import AvailableJobs from "./pages/AvailableJobs.jsx";
// import ProviderApply from "./pages/ProviderApply.jsx";
// import Notifications from "./pages/Notifications.jsx";
// import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
// import AdminProviders from "./pages/admin/AdminProviders.jsx";

// export default function App() {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       <Route path="/" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Landing />} />
//       <Route path="/login" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Login />} />
//       <Route path="/register" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Register />} />

//       <Route element={<ProtectedRoute />}>
//         <Route element={<Layout />}>
//           <Route path="/bookings" element={<Bookings />} />
//           <Route path="/bookings/:id" element={<BookingDetail />} />
//           <Route path="/notifications" element={<Notifications />} />

//           <Route element={<ProtectedRoute roles={["customer"]} />}>
//             <Route path="/bookings/new" element={<CreateBooking />} />
//             <Route path="/wallet" element={<Wallet />} />
//           </Route>

//           <Route element={<ProtectedRoute roles={["provider"]} />}>
//             <Route path="/jobs" element={<AvailableJobs />} />
//             <Route path="/provider/apply" element={<ProviderApply />} />
//           </Route>

//           <Route element={<ProtectedRoute roles={["admin"]} />}>
//             <Route path="/admin" element={<AdminDashboard />} />
//             <Route path="/admin/providers" element={<AdminProviders />} />
//           </Route>
//         </Route>
//       </Route>

//       <Route path="*" element={<Navigate to="/" replace />} />
//     </Routes>
//   );
// }

import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import { homeFor } from "./utils/roles.js";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Layout from "./components/Layout.jsx";
import Landing from "./pages/Landing.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Bookings from "./pages/Bookings.jsx";
import BookingDetail from "./pages/BookingDetail.jsx";
import CreateBooking from "./pages/CreateBooking.jsx";
import Wallet from "./pages/Wallet.jsx";
import AvailableJobs from "./pages/AvailableJobs.jsx";
import ProviderApply from "./pages/ProviderApply.jsx";
import Notifications from "./pages/Notifications.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminProviders from "./pages/admin/AdminProviders.jsx";

function RouteLoader() {
  return (
    <div className="page-enter mesh flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-100">
      <div className="card flex items-center gap-3 px-6 py-4">
        <span className="animate-pulse-ring h-3 w-3 rounded-full bg-fuchsia-500" />
        <span className="text-sm font-medium tracking-wide text-zinc-200">
          Loading...
        </span>
      </div>
    </div>
  );
}

export default function App() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-fuchsia-500/30 selection:text-fuchsia-200">
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route path="/" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Landing />} />
          <Route path="/login" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to={homeFor(user.role)} replace /> : <Register />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/bookings" element={<Bookings />} />
              <Route path="/bookings/:id" element={<BookingDetail />} />
              <Route path="/notifications" element={<Notifications />} />

              <Route element={<ProtectedRoute roles={["customer"]} />}>
                <Route path="/bookings/new" element={<CreateBooking />} />
                <Route path="/wallet" element={<Wallet />} />
              </Route>

              <Route element={<ProtectedRoute roles={["provider"]} />}>
                <Route path="/jobs" element={<AvailableJobs />} />
                <Route path="/provider/apply" element={<ProviderApply />} />
              </Route>

              <Route element={<ProtectedRoute roles={["admin"]} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/providers" element={<AdminProviders />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </div>
  );
}
