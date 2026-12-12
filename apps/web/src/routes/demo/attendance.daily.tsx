import { createFileRoute } from "@tanstack/react-router";
import { Attendance } from "../../pages/Misc";

export const Route = createFileRoute("/demo/attendance/daily")({ component: Attendance });
