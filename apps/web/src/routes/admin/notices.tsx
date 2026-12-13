import { createFileRoute } from "@tanstack/react-router";
import { Notices } from "../../admin/Notices";

export const Route = createFileRoute("/admin/notices")({ component: Notices });
