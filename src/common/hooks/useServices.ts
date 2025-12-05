import { useContext } from "react";
import { ServicesContext } from "../context/ServicesContext/ServicesContext";
import { IServicesContext } from "../context/ServicesContext/IServicesContext";

const useServices = () : IServicesContext => {
  const context = useContext(ServicesContext);

  if (!context) {
    throw new Error('useCombinedService must be used within a CombinedServiceProvider');
  }

  return context;
}

export default useServices;