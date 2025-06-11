import { useToast } from '../../hooks/useToast';
import { useEffect, useState } from 'react';
import { Toast } from 'primereact/toast';
import { useSelector } from 'react-redux';
import { ConfirmDialog, confirmDialog } from 'primereact/confirmdialog';
import Loading from '../../components/Loading';
import { RestPasswordApi } from "../../apis/auth";

const Resetpassword = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const { user } = useSelector((state: any) => state.AuthSlice);
    const { toast, show } = useToast();

    useEffect(() => {
        if (user && user.email) {
            setEmail(user.email);
        }
    }, [user]);

    const handleResetPassword = async () => {
        if (!email) {
            show("error", "Error", "Email is required");
            return;
        }
        if (!password) {
            show("error", "Error", "Password is required");
            return;
        }
        if (password !== confirmPassword) {
            show("error", "Error", "Passwords do not match");
            return;
        }
        try {
            setLoading(true);
            const request: any = await RestPasswordApi(email, password);
            const response = await request.json();
            setLoading(false);
            if (request.status === 200) {
                setConfirmPassword("");
                setEmail("");
                setPassword("");
                show("success", "Success", response.message);
            } else {
                show("error", "Error", response.message);
            }
        } catch (error: any) {
            setLoading(false);
            // console.log(error);
            show("error", "Error", error.message);
        }
    };

    const confirmResetPassword = (e: any) => {
        e.preventDefault();
        confirmDialog({
            message: "Are you sure you want to reset your password?",
            header: "Confirmation",
            icon: "pi pi-exclamation-triangle",
            accept: handleResetPassword,
        });
    };

    return (
        <>
            <ConfirmDialog />
            <Toast ref={toast} />
            {loading ? <Loading /> : (
                <div className="d-flex justify-content-center align-items-center vh-100">
                    <div className="col-md-6">
                        <div className="card p-4">
                            <div className="card-body">
                                <h3 className="text-center mb-4">Reset Password</h3>
                                <div className="forms-sample">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Email"
                                            name="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            disabled
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="text">Password</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Password"
                                            name="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label htmlFor="confirmPassword">Confirm Password</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Confirm Password"
                                            name="confirmPassword"
                                            value={confirmPassword}
                                            onChange={(e) => setConfirmPassword(e.target.value)}
                                        />
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-block" onClick={confirmResetPassword}>Submit</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Resetpassword;