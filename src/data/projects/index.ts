import { floweryStore } from "./flowery-store";
import { floweryRider } from "./flowery-rider";
import { examApp } from "./exam-app";
import { todoFirebase } from "./todo-firebase";
import { islamiApp } from "./islami-app";
import { courtReservation } from "./court-reservation";
import { ecommerceFlutter } from "./ecommerce-flutter";
import { wordFrequencyAnalyzer } from "./word-frequency-analyzer";
import { emosense } from "./emosense";
import type { Project } from "../types";

/** Display order of projects. Add a new project file, then list it here. */
export const projects: Project[] = [floweryStore, floweryRider, examApp, todoFirebase, islamiApp, courtReservation, ecommerceFlutter, wordFrequencyAnalyzer, emosense];
