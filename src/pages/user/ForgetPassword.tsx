import { useDispatch } from "react-redux"
import { useState } from "react";
import { ForgetPasswordApi } from "../../apis/auth";
import { setLoggedInUser } from "../../redux/slices/AuthSlice";
import { useToast } from "../../hooks/useToast";
import { Toast } from "primereact/toast";

const ForgetPassword = () => {
    const [email, setEmail] = useState('');

    const { toast, show } = useToast();

    const dispatch = useDispatch();

    const handleEmailSend = async (e: any) => {
        e.preventDefault();
        try {
            const request: any = await ForgetPasswordApi(email);
            const response = await request.json();
            if (request.status === 200) {
                show("success", "success", response.message);
                dispatch(setLoggedInUser(response.logedInUser));

            } else {
                show("error", "Error", response.message);
            }
        } catch (error: any) {
            // console.log(error);
            show("error", "Error", error.message);
        }
    }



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
                                    <form className="pt-3" onSubmit={handleEmailSend}>
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                className="form-control form-control-lg modify_loginformarea"
                                                placeholder="Username or Employee ID"
                                                value={email} onChange={e => setEmail(e.target.value)}
                                            />
                                        </div>

                                        <div className="mt-2">
                                            {/* <button className="btn btn-block btn-primary btn-lg font-weight-medium auth-form-btn"> */}
                                            <button className="fstlogin_btndesign">
                                                Send Email
                                            </button>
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

export default ForgetPassword