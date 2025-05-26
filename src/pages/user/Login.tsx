import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../redux/store";
import { NavLink, useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { loginApi } from "../../apis/auth";
import { setLoggedInUser, setPermissions } from "../../redux/slices/AuthSlice";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { user, loggedIn } = useSelector((state: RootState) => state.AuthSlice);

    const { toast, show } = useToast();
    const navigate = useNavigate();
    const dispatch = useDispatch();


    const handleSignin = async (e: any) => {
        e.preventDefault();
        try {
            const request: any = await loginApi(email, password);
            const response = await request.json();
            if (request.status === 200) {
                show("success", "success", response.message);
                dispatch(setLoggedInUser(response.logedInUser));
                dispatch(setPermissions(response.permissionsArray));
                navigate("/");
            } else {
                show("error", "Error", response.message);
            }
        } catch (error: any) {
            console.log(error);
            show("error", "Error", error.message);
        }
    }

    useEffect(() => {
        if (user && loggedIn) {
           
            navigate('/')
        }
    }, [user, loggedIn])

    return (
        <div className="container-scroller">
            <Toast ref={toast} />
            <div className="container-fluid page-body-wrapper full-page-wrapper">
                <div className="content-wrapper d-flex align-items-center auth">
                    <div className="row w-100">
                        <div className="col-lg-4 mx-auto">
                            <div className="auth-form-light text-left firstform_outsecdtion">
                                <div className="authfrom_lights">
                                    <div className="brand-logo">
                                        <img src="./assets/images/sib-logo-2023-min.webp" alt="logo" />
                                    </div>
                                    <h4 className="hlsd_textdesign">Hello! let's get started</h4>
                                    <h6 className="font-weight-light hlsd_textdesign1">Sign in to continue.</h6>
                                    <form className="pt-3" onSubmit={handleSignin}>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                className="form-control form-control-lg modify_loginformarea"
                                                placeholder="Email or Employee ID"
                                                value={email} onChange={e => setEmail(e.target.value)}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="password"
                                                className="form-control form-control-lg modify_loginformarea"
                                                placeholder="Password"
                                                value={password} onChange={e => setPassword(e.target.value)}
                                            />
                                        </div>
                                        <div className="mt-2">
                                            {/* <button className="btn btn-block btn-primary btn-lg font-weight-medium auth-form-btn"> */}
                                            <button className="fstlogin_btndesign">
                                                SIGN IN
                                            </button>
                                        </div>
                                        <div className="my-2 d-flex justify-content-center align-items-center">
                                            <NavLink to={"/forgetpassword"} className="auth-link text-black">
                                                Forgot password?
                                            </NavLink>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login