import { resourceControllers } from "../../utils/resourceRoutes";
import { portfolioSettingsServices } from "./portfolioSettings.service";
import { portfolioSettingsBody } from "./portfolioSettings.validation";

export const portfolioSettingsControllers = resourceControllers(portfolioSettingsServices, portfolioSettingsBody);
