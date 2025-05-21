import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

const usePermissionCheck = () => {
    const { userPermissions } = useSelector((state: RootState) => state.AuthSlice);

    const checkPermission = (permission: String) => {
        const check = userPermissions.find((x: any) => x.name == permission);
        if (check) {
            return true;
        } else {
            return false;
        }
    }

    return checkPermission;
}

export default usePermissionCheck