"use client";

import { ReactNode } from "react";
import { prefillContact, type Prefill } from "@/lib/prefill";

export default function InquiryLink({ prefill, className = "", children }: { prefill: Prefill; className?: string; children: ReactNode }) {
  return (
    <a href="#contacto" onClick={() => prefillContact(prefill)} className={className}>
      {children}
    </a>
  );
}
