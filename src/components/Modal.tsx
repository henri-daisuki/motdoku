"use client";
import { useEffect } from "react";

import ButtonClose from "@/src/components/ButtonClose";

interface ModalProps {
    onClose: () => void,
    title: string,
    children?: React.ReactNode
}

export default function ModalHelp({onClose, title, children}: ModalProps) {
  useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === "Escape") onClose();
      };

      document.addEventListener("keydown", handleKeyDown);
      
      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onClick={onClose} // Clic à l'extérieur
    >
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()} // Empêche la fermeture au clic intérieur
      >
        <div className="flex items-center justify-between pb-4">
          <h2 className="text-xl font-bold text-black">{title}</h2>
          
          {/* On passe la fonction onClose au sous-composant */}
          <ButtonClose onClose={onClose} />
        </div>

        <div className="py-2 text-gray-700">
          {children}
        </div>
      </div>
    </div>
   );
}