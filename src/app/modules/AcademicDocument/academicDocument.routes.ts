import { resourceRoutes } from "../../utils/resourceRoutes";
import { academicDocumentControllers } from "./academicDocument.controller";

export const academicDocumentRoutes = resourceRoutes(academicDocumentControllers, true);
