import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

function RefrshHandler({ setIsAuthenticated }) {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        const hasToken = Boolean(localStorage.getItem('token'));

        if (hasToken) {
            setIsAuthenticated(true);

            if (
                location.pathname === '/' ||
                location.pathname === '/login' ||
                location.pathname === '/signup'
            ) {
                navigate('/dashboard', { replace: true });
            }
        } else {
            setIsAuthenticated(false);
        }
    }, [location.pathname, navigate, setIsAuthenticated])

    return null;
}

export default RefrshHandler
