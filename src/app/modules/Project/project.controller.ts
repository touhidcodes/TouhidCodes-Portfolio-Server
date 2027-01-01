import { objectId } from "../../utils/resourceRoutes";
import { projectValidationSchemas } from "./project.validation";
import httpStatus from "http-status";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { projectServices } from "./project.service";

const getProjects = catchAsync(async (req, res) => {
  const result = await projectServices.getProjects();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Projects retrieved successfully!",
    data: result,
  });
});

const getProjectById = catchAsync(async (req, res) => {
  const projectId = objectId.parse(req.params.projectId);
  const result = await projectServices.getProjectById(projectId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Project retrieved successfully!",
    data: result,
  });
});

const createProject = catchAsync(async (req, res) => {
  const result = await projectServices.createProject(projectValidationSchemas.createProjectSchema.parse({ body: req.body }).body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Project created successfully!",
    data: result,
  });
});

const updateProject = catchAsync(async (req, res) => {
  const projectId = objectId.parse(req.params.projectId);
  const result = await projectServices.updateProject(projectId, projectValidationSchemas.updateProjectSchema.parse({ body: req.body }).body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Project updated successfully!",
    data: result,
  });
});

const deleteProject = catchAsync(async (req, res) => {
  const projectId = objectId.parse(req.params.projectId);
  const result = await projectServices.deleteProject(projectId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Project deleted successfully!",
    data: result,
  });
});

export const projectControllers = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
