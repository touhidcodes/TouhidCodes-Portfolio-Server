import { Router } from "express";
import { z } from "zod";
import APIError from "../errors/APIError";
import auth from "../middlewares/auth";
import catchAsync from "./catchAsync";
import sendResponse from "./sendResponse";

export const objectId = z.string().regex(/^[a-f0-9]{24}$/i, "Invalid MongoDB ObjectId");

export const resourceControllers = <Shape extends z.ZodRawShape>(
  service: {
    list: () => Promise<unknown>;
    get: (id: string) => Promise<unknown>;
    create: (data: z.output<z.ZodObject<Shape>>) => Promise<unknown>;
    update: (id: string, data: Partial<z.output<z.ZodObject<Shape>>>) => Promise<unknown>;
    remove: (id: string) => Promise<unknown>;
  },
  body: z.ZodObject<Shape>,
) => ({
  list: catchAsync(async (_req, res) => {
    sendResponse(res, { statusCode: 200, success: true, data: await service.list() });
  }),
  get: catchAsync(async (req, res) => {
    const data = await service.get(objectId.parse(req.params.id));
    if (!data) throw new APIError(404, "Resource not found");
    sendResponse(res, { statusCode: 200, success: true, data });
  }),
  create: catchAsync(async (req, res) => {
    const data = await service.create(body.parse(req.body));
    sendResponse(res, { statusCode: 201, success: true, data });
  }),
  update: catchAsync(async (req, res) => {
    const data = await service.update(objectId.parse(req.params.id), body.partial().parse(req.body));
    sendResponse(res, { statusCode: 200, success: true, data });
  }),
  remove: catchAsync(async (req, res) => {
    await service.remove(objectId.parse(req.params.id));
    sendResponse(res, { statusCode: 200, success: true, message: "Resource deleted", data: null });
  }),
});

export const resourceRoutes = (controllers: ReturnType<typeof resourceControllers>, privateReads = false) => {
  const router = Router();
  if (privateReads) router.use(auth());
  router.get("/", controllers.list);
  router.get("/:id", controllers.get);
  router.post("/", auth(), controllers.create);
  router.put("/:id", auth(), controllers.update);
  router.delete("/:id", auth(), controllers.remove);
  return router;
};
