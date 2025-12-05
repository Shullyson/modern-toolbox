import { WebPartContext } from "@microsoft/sp-webpart-base";
import * as React from "react";
import { createContext, useEffect, useState } from "react";
import { IUserContext, IUserContextProvider } from "./IUserContext";
import { spfi, SPFx } from "@pnp/sp";
import { Spinner } from "@fluentui/react-components";
import { User } from "../../types/User";

const UserContext = createContext<IUserContext>({
  webPartContext: {} as WebPartContext,
  user: undefined,
});

const UserProvider: React.FC<IUserContextProvider> = ({
  context,
  children,
}) => {
  const sp = spfi().using(SPFx(context));
  const [user, setUser] = useState<User | undefined>(undefined);

  useEffect(() => {
    sp.web
      .currentUser()
      .then((user) => setUser(user))
      .catch((error) => console.error(error));
  }, [context]);

  return (
    <UserContext.Provider value={{ webPartContext: context, user: user }}>
      {!user ? <Spinner /> : children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };
