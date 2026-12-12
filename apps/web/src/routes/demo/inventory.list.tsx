import { createFileRoute } from "@tanstack/react-router";
import { Inventory } from "../../pages/Misc";

export const Route = createFileRoute("/demo/inventory/list")({ component: Inventory });
