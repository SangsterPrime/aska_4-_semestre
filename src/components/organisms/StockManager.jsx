import React, { useState, useEffect } from 'react';
import productoApi from '../../api/objects/producto';
import Div from '../atoms/Div';
import Text from '../atoms/Text';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

const StockManager = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const productData = await productoApi.getAll();
                setProducts(productData);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const handleStockChange = (id, newStock) => {
        setProducts(products.map(p => p.idProducto === id ? { ...p, stockProducto: newStock } : p));
    };

    const handleUpdateStock = async (id, stock) => {
        try {
            await productoApi.patchProductoById(id, { stockProducto: stock });
            alert('¡Stock actualizado con éxito!');
        } catch (error) {
            console.error('Error updating stock:', error);
            alert('Error al actualizar el stock. Por favor, inténtelo de nuevo.');
        }
    };

    if (loading) {
        return <Text>Cargando productos...</Text>;
    }

    return (
        <Div className="space-y-4">
            {products.map(product => (
                <Div key={product.idProducto} className="flex items-center justify-between p-4 bg-secondary/40 rounded-xl">
                    <Text className="font-semibold">{product.nombreProducto}</Text>
                    <Div className="flex items-center gap-4">
                        <Input
                            type="number"
                            value={product.stockProducto}
                            onChange={(e) => handleStockChange(product.idProducto, parseInt(e.target.value, 10))}
                            className="w-24 bg-primary/50"
                        />
                        <Button onClick={() => handleUpdateStock(product.idProducto, product.stockProducto)}>
                            Actualizar Stock
                        </Button>
                    </Div>
                </Div>
            ))}
        </Div>
    );
};

export default StockManager;
