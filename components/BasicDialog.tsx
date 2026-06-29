"use client";
import React, { Dispatch, SetStateAction, JSX } from "react";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { FaCircleCheck, FaCircleXmark } from "react-icons/fa6";

type DialogProps = {
  title: string;
  visible: boolean;
  setVisible: Dispatch<SetStateAction<boolean>>;
  text?: string | React.JSX.Element;
  subtext?: string;
  isConfirmed: () => void;
  isCancel?: () => void;
  mensajebotoncancelar?: string;
  mensajebotonaceptar?: string;
  body?: () => JSX.Element;
  hiddeBtnCancelar?: boolean;
  hiddeBtnConfirmed?: boolean;
};

const BasicDialog = ({
  title,
  visible,
  setVisible,
  isConfirmed,
  isCancel,
  text,
  subtext,
  mensajebotoncancelar,
  mensajebotonaceptar,
  body,
  hiddeBtnCancelar,
  hiddeBtnConfirmed,
}: DialogProps) => {
  return (
    <Dialog
      visible={visible}
      modal
      closable={false}
      draggable={false}
      resizable={false}
      onHide={() => setVisible(false)}
      className="w-[92vw] max-w-md rounded-2xl overflow-hidden"
      contentClassName="p-0"
      headerClassName="hidden"
    >
      <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 shadow-2xl rounded-2xl p-6">
        <h1 className="text-center text-lg sm:text-xl font-bold text-slate-800 dark:text-white mb-3">
          {title}
        </h1>

        {text && (
          <p className="text-center text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-2">
            {text}
          </p>
        )}

        {subtext && (
          <p className="text-center text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
            {subtext}
          </p>
        )}

        {body && <div className="mb-5">{body()}</div>}

        <div className="flex justify-center gap-3 pt-2">
          {!hiddeBtnConfirmed && (
            <Button
              unstyled
              label={mensajebotonaceptar || "Aceptar"}
              onClick={isConfirmed}
              className="bg-green-600 hover:bg-green-700 border-0 px-4 py-2 rounded-lg text-white flex items-center gap-2"
            >
              <FaCircleCheck size={18} />
            </Button>
          )}

          {!hiddeBtnCancelar && (
            <Button
              unstyled
              label={mensajebotoncancelar || "Cancelar"}
              onClick={isCancel ?? (() => setVisible(false))}
              className="bg-red-500 hover:bg-red-600 border-0 px-4 py-2 rounded-lg text-white flex items-center gap-2"
            >
              <FaCircleXmark size={18} />
            </Button>
          )}
        </div>
      </div>
    </Dialog>
  );
};

export default BasicDialog;
