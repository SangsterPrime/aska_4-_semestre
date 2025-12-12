import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../../../components/templates/AuthProvider';
import Admin from '../../../pages/Admin';

describe('Admin Page', () => {
    it('should redirect to login if user is not admin', () => {
        const { getByText } = render(
            <MemoryRouter initialEntries={['/admin']}>
                <AuthProvider>
                    <Routes>
                        <Route path="/admin" element={<Admin />} />
                        <Route path="/login" element={<div>Login Page</div>} />
                    </Routes>
                </AuthProvider>
            </MemoryRouter>
        );

        expect(getByText('Login Page')).toBeInTheDocument();
    });
});
