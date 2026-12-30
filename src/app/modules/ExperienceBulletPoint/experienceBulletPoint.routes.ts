import { resourceRoutes } from "../../utils/resourceRoutes";
import { experienceBulletPointControllers } from "./experienceBulletPoint.controller";

export const experienceBulletPointRoutes = resourceRoutes(experienceBulletPointControllers, true);
