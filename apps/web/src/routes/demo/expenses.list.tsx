import { createFileRoute } from "@tanstack/react-router";
import { Expenses } from "../../pages/Misc";

export const Route = createFileRoute("/demo/expenses/list")({ component: Expenses });
