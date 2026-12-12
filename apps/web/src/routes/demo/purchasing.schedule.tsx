import { createFileRoute } from "@tanstack/react-router";
import { Purchasing } from "../../pages/Misc";

export const Route = createFileRoute("/demo/purchasing/schedule")({ component: Purchasing });
