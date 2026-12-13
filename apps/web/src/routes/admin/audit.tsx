import { createFileRoute } from "@tanstack/react-router";
import { Audit } from "../../admin/Audit";

export const Route = createFileRoute("/admin/audit")({ component: Audit });
