import { createFileRoute } from "@tanstack/react-router";
import { RulePacks } from "../pages/RulePacks";

export const Route = createFileRoute("/rule-packs")({ component: RulePacks });
