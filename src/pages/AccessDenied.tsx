import { Link } from 'react-router';

const AccessDenied = () => {
    return (
        <div className="d-flex vh-100 justify-content-center align-items-center bg-light px-3" style={{height: '70vh'}}>
            <div className="card shadow-lg border-0 text-center p-4" style={{ maxWidth: '400px' }}>
                <div className="text-danger mb-3">
                    <i className="bi bi-shield-lock-fill" style={{ fontSize: '3rem' }}></i>
                </div>
                <h2 className="card-title mb-2">Access Denied</h2>
                <p className="text-muted mb-4">
                    Sorry, you don’t have permission to access this page.
                </p>
                <Link to="/" className="btn btn-danger w-100">
                    <i className="bi bi-house-door-fill me-2"></i>Go to Home
                </Link>
            </div>
        </div>
    );
};

export default AccessDenied;
