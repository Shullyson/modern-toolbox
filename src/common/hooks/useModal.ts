import { useContext } from "react";
import { ModalContext } from "../context/ModalContext/ModalContext";
import { IModalContext } from "../context/ModalContext/IModalContext";

const useModal = (): IModalContext => {
  const context = useContext(ModalContext);

  if (!context) throw new Error("useModal must be used withing ModalContext");

  return context;
};

export default useModal;
