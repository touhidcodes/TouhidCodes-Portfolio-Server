# Portfolio API reference

Set your frontend API base URL to `<server-origin>/api`. The paths below are relative to that base. The server health endpoint is `GET <server-origin>/` and returns plain text.

Send JSON with `Content-Type: application/json`. Send the fields directly, without a `body` wrapper. Omit optional fields you are not setting. IDs are MongoDB ObjectId strings (24 hexadecimal characters). Use real IDs returned by the API for relations. Send dates as ISO 8601 strings in UTC, such as `2026-03-24T00:00:00.000Z`. Files are submitted as URLs after hosting them elsewhere.

## Authentication

| Method and path | Input | Result |
| --- | --- | --- |
| POST `/login` | `{ identifier: string, password: string }` | `data: { id, username, email, token }` and an HttpOnly refresh cookie |
| POST `/refresh-token` | No JSON body. Sends the `refreshToken` cookie. | `data: { accessToken }` |
| POST `/change-password` | `{ oldPassword: string, newPassword: string }` and admin token | Success response |

`identifier` is a username or email. Send protected requests with `Authorization: Bearer <accessToken>`. Raw access tokens remain supported. For login and refresh, set Fetch `credentials: "include"` or Axios `withCredentials: true`. Cross-origin cookie delivery also depends on the browser's cookie policy and the API's configured CORS origins.

## Core endpoints

All writes require an admin access token. Reads in this table are public. GET and DELETE requests have no body.

| Resource | GET | POST | PUT | DELETE |
| --- | --- | --- | --- | --- |
| Projects | `/project`, `/project/:id` | `/project` | `/project/:id` | `/project/:id` |
| Project categories | `/project-category` | `/project-category` | — | `/project-category/:id` |
| Skills | `/skill`, `/skill/all` | `/skill` | `/skill/:id` | `/skill/:id` |
| Skill categories | `/skill-category` | `/skill-category` | — | `/skill-category/:id` |
| Blog posts | `/blog`, `/blog/:id` | `/blog` | `/blog/:id` | `/blog/:id` |
| Blog categories | `/blog-category` | `/blog-category` | — | `/blog-category/:id` |
| Résumé | `/resume` | `/resume` | — | — |

There is no mounted slug lookup, pagination, or filtering endpoint. Public Project, Blog, Experience, and Academic reads filter out unpublished records.

## Additional resources

Every base path below supports `GET /base`, `GET /base/:id`, `POST /base`, `PUT /base/:id`, and `DELETE /base/:id`. All writes require admin authentication. PUT accepts any subset of the corresponding POST body.

| Base path | Read access | POST body |
| --- | --- | --- |
| `/experience` | Public | `ExperienceInput` |
| `/academic` | Public | `AcademicInput` |
| `/academic-category` | Public | `{ name: string, slug: string, description?: string, icon?: string }` |
| `/project-image` | Admin | `ImageInput & { projectId: string }` |
| `/blog-image` | Admin | `ImageInput & { blogId: string }` |
| `/academic-image` | Admin | `ImageInput & { academicId: string }` |
| `/academic-document` | Admin | `{ academicId: string, title: string, url: string, type: DocumentType }` |
| `/experience-bullet-point` | Admin | `{ experienceId: string, content: string, sortOrder?: number }` |
| `/portfolio-settings` | Admin | `{ key: string, value: SettingValue }` |

Create the parent record before sending its ID to a child endpoint. Setting values may be a JSON object, array, string, number, or boolean. Nested nulls are accepted. Send slugs in lowercase kebab-case.

## Core request bodies

The TypeScript types below describe JSON on the wire. Unless noted, PUT accepts a partial create body.

```ts
type CategoryInput = { name: string; slug?: string };
// Applies to /project-category, /skill-category, and /blog-category.

type ProjectInput = {
  title: string;             // 3–100 characters
  description: string;       // at least 10 characters
  summary?: string;          // up to 200 characters
  categoryId: string;
  keyFeatures: string[];     // at least one on create
  challenges: string[];      // at least one on create
  techStack?: string[];
  tags?: string[];
  gallery?: string[];        // image URLs
  repoFrontendUrl?: string;
  repoBackendUrl?: string;
  liveUrl?: string;
  thumbnail?: string;
  status?: "COMPLETED" | "IN_PROGRESS" | "UPCOMING" | "ON_HOLD" | "ARCHIVED";
  isFeatured?: boolean;
  isPublished?: boolean;
  startDate?: string;
  endDate?: string;
};

type SkillInput = {
  name: string;
  categoryId: string;
  level: "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "EXPERT" | "MASTER";
  icon: string;
  slug?: string;
};
type SkillUpdate = Partial<SkillInput> & { description?: string };

type BlogInput = {
  title: string;
  content: string;
  categoryId: string;
  slug?: string;
  thumbnail?: string;
  subtitle?: string;
  excerpt?: string;
  tags?: string[];
  featured?: boolean;
};
type BlogUpdate = Partial<BlogInput> & { published?: boolean };

type ResumeInput = { url: string; title?: string; version?: string };
```

Projects generate their slug on the server. A project response uses `fullDescription`, `shortDescription`, `features`, and `images` for the fields sent as `description`, `summary`, `keyFeatures`, and `gallery`. Sending `gallery` on PUT replaces all project images, and an empty array clears them. Use the image endpoints for individual changes. Blog posts start unpublished. Publish them with PUT and `{ "published": true }`. Posting a résumé URL makes that résumé current.

## Additional request bodies

```ts
type ExperienceInput = {
  company: string;
  companySlug: string;
  position: string;
  positionSlug: string;
  location: string;
  startDate: string;
  endDate?: string;
  locationType?: "ON_SITE" | "REMOTE" | "HYBRID";
  workMode?: "FULL_TIME" | "PART_TIME" | "CONTRACT" | "FREELANCE" | "INTERNSHIP";
  isCurrent?: boolean;
  description?: string;
  skills?: string[];
  achievements?: string[];
  responsibilities?: string[];
  tags?: string[];
  website?: string;
  industry?: string;
  companySize?: string;
  logo?: string;
  isVerified?: boolean;
  isPublished?: boolean;
};

type AcademicType =
  | "RESEARCH_PAPER" | "JOURNAL_ARTICLE" | "CONFERENCE_PAPER"
  | "PATENT" | "PATENT_APPLICATION" | "AWARD" | "HONOR"
  | "CERTIFICATION" | "EDUCATION" | "TRAINING" | "WORKSHOP";

type AcademicInput = {
  type: AcademicType;
  title: string;
  slug: string;
  description?: string;
  content?: string;
  authors?: string[];
  date?: string;
  isPublished?: boolean;
  isFeatured?: boolean;
  organization?: string;
  location?: string;
  website?: string;
  thumbnail?: string;
  categoryId?: string;
  applicationNumber?: string;
  patentNumber?: string;
  filingDate?: string;
  publicationDate?: string;
  patentStatus?: "DRAFT" | "FILED" | "PENDING" | "GRANTED" | "ABANDONED" | "EXPIRED";
  assignee?: string;
  journal?: string;
  conference?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  citationCount?: number;
  abstract?: string;
  credentialId?: string;
  credentialUrl?: string;
  issuer?: string;
  expiryDate?: string;
  grade?: string;
  resultType?: "CGPA" | "GPA" | "PERCENTAGE" | "GRADE";
  fieldOfStudy?: string;
};

type ImageInput = { url: string; alt?: string; isPrimary?: boolean; sortOrder?: number };
type DocumentType = "PDF" | "DOC" | "DOCX" | "PNG" | "JPG" | "JPEG" | "ZIP";
type SettingValue = string | number | boolean | Json[] | { [key: string]: Json };
type Json = SettingValue | null;
```

Send nonnegative integers for `sortOrder` and `citationCount`. Academic images and documents and experience bullet points are created separately.

## Response handling

Success responses generally have `{ success: true, message?: string, data: T }`. Most list results put the array directly in `data`. The blog list currently uses `data.data`; grouped skills use `data` as an object keyed by category name. Projects include category and ordered images, Experience includes ordered bullet points, and Academic includes category, images, and documents. The current résumé can be `null`. Core Project and Blog detail endpoints can return `data: null` for missing or unpublished records. The additional resource detail endpoints return HTTP 404 for missing or hidden records.

Errors return `{ success: false, message: string }`. A 400 validation response can also include Zod `errorDetails`. Handle 401 for missing authentication, 403 for insufficient permissions, 404 for missing records or paths, 409 for unique constraint conflicts, and unexpected server errors separately.

### Create a project from the frontend

```ts
const response = await fetch(`${apiBase}/project`, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
  },
  body: JSON.stringify({
    title: "Portfolio Dashboard",
    description: "A dashboard for managing portfolio projects and articles.",
    summary: "Portfolio content management",
    categoryId,
    keyFeatures: ["Project editor"],
    challenges: ["Keeping public and admin views separate"],
    techStack: ["TypeScript", "Express", "MongoDB"],
    isPublished: false,
  } satisfies ProjectInput),
});
const result = await response.json();
if (!response.ok) throw new Error(result.message);
const project = result.data;
```
