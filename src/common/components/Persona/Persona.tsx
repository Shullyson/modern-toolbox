import { Persona } from "@fluentui/react-components";
import * as React from "react";
import { IPersona } from "./IPersona";
// import { useEffect } from "react";
// import useServices from "../../hooks/useServices";

const CustomPersona: React.FC<IPersona> = ({ user, size = "medium" }) => {
  // const [profilePicture, setProfilePicture] = React.useState("");
  // const { profilePictureService } = useServices();

  // useEffect(() => {
  //   let ignore = false;
  //   if (user.Name && !ignore) {
  //     profilePictureService
  //       .fetchProfilePictureByName(user.Name)
  //       .then((picture) => {
  //         setProfilePicture(picture ?? "");
  //       })
  //       .catch((error) => {
  //         console.error(error);
  //       });
  //   }

  //   return () => {
  //     ignore = true;
  //   };
  // }, [user]);

  return (
    <Persona
      size={size}
      textAlignment="center"
      name={user?.Title}
      // avatar={{
      //   image: {
      //     src: profilePicture,
      //   },
      // }}
    />
  );
};

export default CustomPersona;
