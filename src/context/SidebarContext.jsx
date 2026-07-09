import { createContext } from "react";

export const SidebarContext = createContext();

export const SidebarProvider = ({children}) => {
  return (
    <SidebarContext.Provider value={{}}>
      {children}
    </SidebarContext.Provider>
  );
};