import { resourceControllers } from "../../utils/resourceRoutes";
import { experienceBulletPointServices } from "./experienceBulletPoint.service";
import { experienceBulletPointBody } from "./experienceBulletPoint.validation";

export const experienceBulletPointControllers = resourceControllers(experienceBulletPointServices, experienceBulletPointBody);
