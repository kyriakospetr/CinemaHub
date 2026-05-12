import { Routes, Route, Navigate } from 'react-router-dom';
import { SignInPage } from './features/users/pages/SignInPage';
import { SignUpPage } from './features/users/pages/SignUpPage';
import { HomeRedirect } from './shared/router/HomeRedirect';
import { ScreeningsPage } from './features/screenings/pages/ScreeningsPage';
import { BookingPage } from './features/tickets/pages/BookingPage';
import { MyTicketsPage } from './features/tickets/pages/MyTicketsPage';
import { MoviesPage } from './features/movies/pages/MoviesPage';
import { HallsPage } from './features/halls/pages/HallsPage';
import { SchedulePage } from './features/screenings/pages/SchedulePage';
import { ReportsPage } from './features/screenings/pages/ReportsPage';
import { TodayScreeningsPage } from './features/screenings/pages/TodayScreeningsPage';
import { CashierOperationsPage } from './features/tickets/pages/OperationsPage';
import { RequireAuth } from './features/users/components/RequireAuth';
import { SignUpLayout } from './shared/layout/AuthLayout';
import { MainLayout } from './shared/layout/MainLayout';
import { HomePage } from './features/screenings/pages/HomePage';

function App() {
    return (
        <Routes>
            <Route path="/sign-in" element={<SignInPage />} />

            <Route element={<SignUpLayout />}>
                <Route path="/sign-up" element={<SignUpPage />} />
            </Route>

            <Route element={<MainLayout />}>
                <Route path="/" element={<HomeRedirect />} />
                <Route path="/home" element={<HomePage />} />
                <Route path="/screenings" element={<ScreeningsPage />} />

                <Route element={<RequireAuth />}>
                    <Route path="/screenings/:slug" element={<BookingPage />} />
                    <Route path="/my-tickets" element={<MyTicketsPage />} />
                </Route>

                <Route element={<RequireAuth roles={['CASHIER']} />}>
                    <Route path="/today" element={<TodayScreeningsPage />} />
                    <Route path="/operations" element={<CashierOperationsPage />} />
                </Route>

                <Route element={<RequireAuth roles={['ADMIN']} />}>
                    <Route path="/movies" element={<MoviesPage />} />
                    <Route path="/halls" element={<HallsPage />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route path="/reports" element={<ReportsPage />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
    );
}

export default App;
