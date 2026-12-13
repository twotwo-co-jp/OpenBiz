import { createFileRoute } from "@tanstack/react-router";
import { Features } from "../../pages/Features";

export const Route = createFileRoute("/demo/home/features")({ component: Features });
