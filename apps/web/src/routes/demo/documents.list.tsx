import { createFileRoute } from "@tanstack/react-router";
import { Documents } from "../../pages/Misc";

export const Route = createFileRoute("/demo/documents/list")({ component: Documents });
