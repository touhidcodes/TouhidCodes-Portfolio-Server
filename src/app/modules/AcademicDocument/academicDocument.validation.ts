import { z } from "zod";
import { DocumentType } from "../../../../generated/prisma/enums";
import { objectId } from "../../utils/resourceRoutes";

export const academicDocumentBody = z.object({
  title: z.string().trim().min(1),
  url: z.string().url(),
  type: z.nativeEnum(DocumentType),
  academicId: objectId,
});
