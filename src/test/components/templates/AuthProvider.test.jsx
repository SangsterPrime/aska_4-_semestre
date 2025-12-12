import React from 'react';
import { render, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../../components/templates/AuthProvider';
import usuarioApi from '../../../api/objects/usuario';

jest.mock('../../../api/objects/usuario');

const TestComponent = () => {
    const { user, login, isAdmin } = useAuth();
    return (
        <div>
            <span data-testid="user">{user ? user.nombreUsuario : 'None'}</span>
            <span data-testid="is-admin">{isAdmin().toString()}</span>
            <button onClick={() => login('admin@aska.com', '123456')}>Login</button>
        </div>
    );
};

describe('AuthProvider', () => {
    it('should identify an admin user', async () => {
        const adminUser = { nombreUsuario: 'ADMIN', idRol: { nombreRol: 'ADMIN' } };
        usuarioApi.login.mockResolvedValue(adminUser);

        const { getByTestId, getByText } = render(
            <AuthProvider>
                <TestComponent />
            </AuthProvider>
        );

        await act(async () => {
            getByText('Login').click();
        });

        expect(getByTestId('is-admin').textContent).toBe('true');
    });

    it('should not identify a non-admin user as admin', async () => {
        const regularUser = { nombreUsuario: 'Test User', idRol: { nombreRol: 'USER' } };
        usuarioApi.login.mockResolvedValue(regularUser);

        const { getByTestId, getByText } = render(
            <AuthProvider>
                <TestComponent />
            </AuthProvider>
        );

        await act(async () => {
            getByText('Login').click();
        });

        expect(getByTestId('is-admin').textContent).toBe('false');
    });
});
