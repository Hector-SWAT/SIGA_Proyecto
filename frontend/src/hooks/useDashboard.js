import { useState, useEffect } from 'react';
import api from '../utils/api';

export const useDashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [resumen, produccion, alertas, ciclos] = await Promise.all([
                    api.get('/dashboard/resumen'),
                    api.get('/dashboard/produccion-por-cultivo'),
                    api.get('/dashboard/alertas'),
                    api.get('/dashboard/ciclos-activos')
                ]);

                setData({
                    resumen: resumen.data,
                    produccion: produccion.data,
                    alertas: alertas.data,
                    ciclos: ciclos.data
                });
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { data, loading, error };
};

export default useDashboard;