import { useContext } from "react"
import { ToastContext } from "../context/ToastContext/ToastContext"
import { IToastContext } from "../context/ToastContext/IToastContext";

const useToast = (): IToastContext => {
  const context = useContext(ToastContext);

  if(!context)
    throw new Error("useToast must be used withing a ToastProvider")

  return context
}

export default useToast;