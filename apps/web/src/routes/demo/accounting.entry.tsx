import { createFileRoute } from "@tanstack/react-router";
import { JournalEntry } from "../../pages/JournalEntry";

export const Route = createFileRoute("/demo/accounting/entry")({ component: JournalEntry });
