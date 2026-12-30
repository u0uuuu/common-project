// import { RouterUtil } from "@/sysbase/common/utils/RouterUtil";
// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

interface RouterPermissionProps {
  page: React.ReactNode;
}

export function RouterPermission(props: RouterPermissionProps) {
  const { page } = props;

  // const location = useLocation();
  // console.log("RouterPermission", location.pathname);

  // const navigate = useNavigate();

  // useEffect(() => {
  //   RouterUtil.setRouterNavigate(navigate);
  // }, [navigate]);

  return <>{page}</>;
}
