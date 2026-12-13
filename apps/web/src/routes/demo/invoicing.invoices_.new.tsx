import { createFileRoute } from "@tanstack/react-router";
import { InvoiceNew } from "../../pages/InvoiceNew";

// `invoices_` の末尾の _ は、一覧(invoicing.invoices)の子にしないための指定
export const Route = createFileRoute("/demo/invoicing/invoices_/new")({ component: InvoiceNew });
