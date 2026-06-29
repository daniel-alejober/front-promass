"use client";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import React, { useRef } from "react";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";

type FormDialogContainerProps = {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  titleForm?: string;
  children: React.ReactNode;
  closeModal: () => void;
  showBtnSubmit: boolean;
  ComponentTitleForm?: () => React.JSX.Element;
  titleBtnAgree?: string;
  btnFirst?: boolean;
  OptionalComponent?: () => React.JSX.Element;
};
const FormDialogContainer = ({
  showModal,
  setShowModal,
  handleSubmit,
  titleForm,
  children,
  closeModal,
  showBtnSubmit,
  ComponentTitleForm,
  titleBtnAgree,
  OptionalComponent,
}: FormDialogContainerProps) => {
  const firstFocusableRef = useRef<HTMLInputElement>(null);

  return (
    <Dialog
      visible={showModal}
      draggable={false}
      resizable={false}
      modal
      onHide={() => {
        setShowModal(false);
        closeModal();
      }}
      onShow={() => {
        setTimeout(() => {
          firstFocusableRef.current?.focus();
        }, 50);
      }}
      className={`min-w-[70%] sm:min-w-[50%] mx-auto`}
      closeOnEscape
      id="app-wrapper-dialog"
    >
      <div className="rounded-lg bg-white dark:bg-gray-900 shadow flex flex-col transition-all p-10 w-full ">
        <form onSubmit={handleSubmit}>
          {titleForm && (
            <h1 className="text-center rounded-lg shadow-sm bg-[#E1E6E9] dark:bg-[#333C45] dark:text-white divide-gray-600 w-full text-gray-700 font-bold text-xl sm:text-3xl py-3 max-w-[90%] mx-auto my-2">
              {titleForm}
            </h1>
          )}
          {ComponentTitleForm && <ComponentTitleForm />}

          <input
            ref={firstFocusableRef}
            className="opacity-0 h-0 w-0 pointer-events-none absolute"
            aria-hidden="true"
            tabIndex={-1}
          />

          {children}
          <div className="w-full flex items-center justify-center gap-5 mt-10">
            {showBtnSubmit && (
              <Button
                type="submit"
                severity="success"
                label={titleBtnAgree ? titleBtnAgree : "Guardar"}
              >
                <FaCircleCheck size={24} className="m-1 text-slate-100 ml-2 " />
              </Button>
            )}
            <Button
              type="button"
              severity="danger"
              label="Cancelar"
              onClick={closeModal}
            >
              <FaCircleXmark size={24} className="m-1 text-slate-100 ml-2" />
            </Button>
          </div>
          {OptionalComponent && <OptionalComponent />}
        </form>
      </div>
    </Dialog>
  );
};
export default FormDialogContainer;
