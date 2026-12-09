"use client";
import { ArrowUpRight } from "lucide-react";
export function MagneticButton({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) { return <a className={`button ${secondary ? "button-outline" : "button-primary"}`} href={href}>{children}<span className="button-arrow"><ArrowUpRight size={16}/></span></a>; }
