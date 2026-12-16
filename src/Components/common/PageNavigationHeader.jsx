import {} from "react";
import { useLocation } from "react-router-dom";
import Styles from "../Styles/PageNavigationHeader.module.css";
import classNames from "classnames";

export const PageNavigationHeader = () => {
  const { pathname } = useLocation();

  let pageName = "";

  if (pathname === "/") pageName = "";
  else if (pathname === "/About") pageName = "Beyond the Code";
  else if (pathname === "/Services") pageName = "Areas of Focus";
  else if (pathname === "/Contact") pageName = "Reach Out";
  else if (pathname === "/Experience") pageName = "Employment Details";

  return (
    <>
      {pathname != "/" ? (
        <h2
          className={classNames(
            Styles.header,
            "animate__animated",
            "animate__bounceIn",
          )}
        >
          {pageName}
        </h2>
      ) : (
        ""
      )}
    </>
  );
};
