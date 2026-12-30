import { resourceControllers } from "../../utils/resourceRoutes";
import { blogImageServices } from "./blogImage.service";
import { blogImageBody } from "./blogImage.validation";

export const blogImageControllers = resourceControllers(blogImageServices, blogImageBody);
