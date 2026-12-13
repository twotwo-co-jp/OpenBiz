import { createFileRoute } from "@tanstack/react-router";
import { Tenants } from "../../admin/Tenants";

export const Route = createFileRoute("/admin/tenants")({ component: Tenants });
