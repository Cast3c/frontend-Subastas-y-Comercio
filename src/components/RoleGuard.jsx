import { useAuth } from "../context/AuthContext";

const RoleGuard = ({roles, children, fallback=null })=>{
    const {hasAnyRole}=useAuth();
    return hasAnyRole(roles) ? children : fallback;
}

export default RoleGuard;