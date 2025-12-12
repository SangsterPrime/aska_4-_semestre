import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../components/templates/AuthProvider';
import Div from '../components/atoms/Div';
import Text from '../components/atoms/Text';
import StockManager from '../components/organisms/StockManager';

const Admin = () => {
    const { isAdmin } = useAuth();

    if (!isAdmin()) {
        return <Navigate to="/login" />;
    }

    return (
        <Div className="p-8">
            <Text variant="h1" className="text-3xl font-bold mb-6">Panel de Administración</Text>
            <StockManager />
        </Div>
    );
};

export default Admin;
