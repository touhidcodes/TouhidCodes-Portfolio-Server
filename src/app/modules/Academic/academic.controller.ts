import { resourceControllers } from "../../utils/resourceRoutes";
import { academicServices } from "./academic.service";
import { academicBody } from "./academic.validation";

export const academicControllers = resourceControllers(academicServices, academicBody);
