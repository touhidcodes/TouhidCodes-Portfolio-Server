import { resourceRoutes } from "../../utils/resourceRoutes";
import { portfolioSettingsControllers } from "./portfolioSettings.controller";

export const portfolioSettingsRoutes = resourceRoutes(portfolioSettingsControllers, true);
