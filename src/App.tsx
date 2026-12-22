import React, { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PrototypeIndex } from './pages/PrototypeIndex';
import { SignIn } from './pages/auth/SignIn';
import { ForgotPassword } from './pages/auth/ForgotPassword';
import { ResetPassword } from './pages/auth/ResetPassword';
import { Sso } from './pages/auth/Sso';
import { HostDashboard } from './pages/HostDashboard';
import { EmployeeDashboard } from './pages/EmployeeDashboard';
import { MeetingList } from './pages/meetings/MeetingList';
import { MeetingForm } from './pages/meetings/MeetingForm';
import { MeetingDetails } from './pages/meetings/MeetingDetails';
import { RoomList } from './pages/rooms/RoomList';
import { RoomForm } from './pages/rooms/RoomForm';
import { ParticipantList } from './pages/participants/ParticipantList';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
    return null;
}

export function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={ <PrototypeIndex /> } />
                <Route path="/auth/sign-in" element={ <SignIn /> } />
                <Route path="/auth/forgot" element={ <ForgotPassword /> } />
                <Route path="/auth/reset" element={ <ResetPassword /> } />
                <Route path="/auth/sso" element={ <Sso /> } />
                <Route path="/host" element={ <HostDashboard /> } />
                <Route path="/employee" element={ <EmployeeDashboard /> } />
                <Route path="/meetings" element={ <MeetingList /> } />
                <Route path="/meetings/new" element={ <MeetingForm /> } />
                <Route path="/meetings/:id/edit" element={ <MeetingForm /> } />
                <Route path="/meetings/:id" element={ <MeetingDetails /> } />
                <Route path="/rooms" element={ <RoomList /> } />
                <Route path="/rooms/new" element={ <RoomForm /> } />
                <Route path="/rooms/:id/edit" element={ <RoomForm /> } />
                <Route path="/participants" element={ <ParticipantList /> } />
                <Route path="*" element={ <Navigate to="/" replace /> } />
            </Routes>
        </>
    );
}
