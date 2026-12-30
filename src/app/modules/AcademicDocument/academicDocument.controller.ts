import { resourceControllers } from "../../utils/resourceRoutes";
import { academicDocumentServices } from "./academicDocument.service";
import { academicDocumentBody } from "./academicDocument.validation";

export const academicDocumentControllers = resourceControllers(academicDocumentServices, academicDocumentBody);
