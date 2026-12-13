import { createFileRoute } from "@tanstack/react-router";
import { RulePacks } from "../../admin/RulePacks";

export const Route = createFileRoute("/admin/rule-packs")({ component: RulePacks });
