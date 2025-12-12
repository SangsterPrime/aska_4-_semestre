import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../../../components/templates/AuthProvider';
import { CartProvider } from '../../../components/templates/CartProvider';
import Carrito from '../../../pages/Carrito';

describe('Carrito Page', () => {
    it('should redirect to login when a non-logged-in user tries to pay', () => {
        const { getByText } = render(
            <MemoryRouter initialEntries={['/carrito']}>
                <AuthProvider>
                    <CartProvider>
                        <Routes>
                            <Route path="/carrito" element={<Carrito />} />
                            <Route path="/login" element={<div>Login Page</div>} />
                        </Routes>
                    </CartProvider>
                </AuthProvider>
            </MemoryRouter>
        );

        fireEvent.click(getByText('Pagar'));

        expect(getByText('Login Page')).toBeInTheDocument();
    });
});
