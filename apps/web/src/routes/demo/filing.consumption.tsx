import { createFileRoute } from "@tanstack/react-router";
import { Filing } from "../../pages/Misc";

export const Route = createFileRoute("/demo/filing/consumption")({ component: Filing });
