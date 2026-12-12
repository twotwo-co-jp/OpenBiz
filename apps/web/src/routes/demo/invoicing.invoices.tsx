import { createFileRoute } from "@tanstack/react-router";
import { Invoices } from "../../pages/Invoices";

export const Route = createFileRoute("/demo/invoicing/invoices")({ component: Invoices });
