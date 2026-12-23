"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";

interface ConsultationContextValue {
  isOpen: boolean;
  initialTopic: string;
  dialogRef: React.RefObject<HTMLDialogElement | null>;
  openConsultation: (topic?: string) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [initialTopic, setInitialTopic] = useState("Cloud & DevOps");

  const openConsultation = useCallback((topic?: string) => {
    if (topic) setInitialTopic(topic);
    setIsOpen(true);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  const closeConsultation = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
    setIsOpen(false);
  }, []);

  return (
    <ConsultationContext.Provider
      value={{ isOpen, initialTopic, dialogRef, openConsultation, closeConsultation }}
    >
      {children}
    </ConsultationContext.Provider>
  );
}

export function useConsultationModal() {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultationModal must be used inside ConsultationProvider");
  }
  return ctx;
}
