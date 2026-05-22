# GBA Template Pages — Admin Panel API Guide

This document describes how the frontend admin panel should integrate with the **Global Brand Academy (GBA) template page** APIs. The backend stores landing-page content in `TemplateStructureGBA` and expects **multipart form data** for create/update (same pattern as the Jerome template pages).

---

## Base URL

All routes are mounted under:

```
{BACKEND_URL}/blogs
```

Example: `https://api.example.com/blogs/gba-pages`

---

## Authentication

| Route group | Auth required |
|-------------|---------------|
| Public read (`gba-pages`, `gba-page/:term`) | No |
| Create / edit / delete / duplicate | Yes |

**Protected routes** require a JWT in the header:

```
Authorization: Bearer <access_token>
```

Only users with role **`admin`** or **`seo`** can create, edit, duplicate, or delete. Others receive `403 Forbidden`.

---

## Endpoints

### List pages (admin table)

```
GET /blogs/gba-pages?page=1&limit=15&search=
```

| Query | Default | Description |
|-------|---------|-------------|
| `page` | `1` | Page number |
| `limit` | `15` | Items per page |
| `search` | `""` | Case-insensitive match on `title` or `slug` |

**Response (200)**

```json
{
  "success": true,
  "data": [ /* array of page documents */ ],
  "pagination": {
    "total": 42,
    "page": 1,
    "limit": 15,
    "pages": 3
  }
}
```

---

### Get single page (edit form / preview)

```
GET /blogs/gba-page/:term
```

`:term` is either:

- MongoDB ObjectId (24 hex chars), or
- Page `slug` (e.g. `global-brand-academy`)

**Response (200)**

```json
{
  "success": true,
  "data": { /* full page document — see Data model */ }
}
```

**404** — `{ "success": false, "message": "Page not found" }`

---

### Create page

```
POST /blogs/create-gba-page
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

Do **not** send `page_id` on create.

**Response (200)**

```json
{
  "success": true,
  "message": "Page created successfully"
}
```

---

### Update page

Either endpoint works (both call the same handler):

```
POST /blogs/edit-gba-page/:id
Content-Type: multipart/form-data
Authorization: Bearer <token>
```

`:id` is the page MongoDB `_id`. The server sets `page_id` from this param automatically.

Alternatively:

```
POST /blogs/create-gba-page
```

with form field `page_id` set to the existing page `_id`.

**Response (200)**

```json
{
  "success": true,
  "message": "Page updated successfully"
}
```

---

### Duplicate page

```
GET /blogs/duplicate-gba-page/:id
Authorization: Bearer <token>
```

Creates a full copy with a new `title`, `slug`, and optional `metatitle` prefix (`Copy - ...`).

**Response (201)**

```json
{
  "success": true,
  "message": "Page duplicated successfully",
  "data": { /* new page document */ }
}
```

---

### Delete page

```
DELETE /blogs/delete-gba-page/:id
Authorization: Bearer <token>
```

**Response (200)**

```json
{
  "success": true,
  "message": "Page deleted successfully",
  "data": { /* deleted document */ }
}
```

---

## Data model

Each page document matches the sections below. Use this to structure the admin UI (tabs/accordions).

### Root fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `_id` | string | — | MongoDB id; use for edit/delete/duplicate |
| `title` | string | **Yes** | Page name |
| `slug` | string | **Yes** | Unique URL slug; auto-generated from `title` if omitted |
| `createdAt` / `updatedAt` | ISO date | — | Auto-managed |

### SEO

| Field | Type |
|-------|------|
| `metatitle` | string |
| `metadescription` | string |
| `metakeywords` | string |

### Hero

| Field | Type |
|-------|------|
| `heroTitle` | string |
| `heroSubtitle` | string |

### Brands

| Field | Type |
|-------|------|
| `brandsTitle` | string |
| `brandsSubtitle` | string |

### Explore programmes (section headers + items)

| Field | Type |
|-------|------|
| `programmesTitle` | string |
| `programmesSubtitle` | string |
| `programmes` | array of programme items |

**Programme item**

| Field | Type | Notes |
|-------|------|-------|
| `title` | string | |
| `subtitle` | string | |
| `description` | string | Rich text OK if you store HTML |
| `imageUrl` | string | Set by server after upload; show preview on edit |

### About GBA

| Field | Type |
|-------|------|
| `aboutTitle` | string |
| `aboutSubtitle` | string |
| `aboutContent` | string |

### Dynamic sections

| Field | Type |
|-------|------|
| `sections` | array |

**Section item**

| Field | Type |
|-------|------|
| `title` | string |
| `description` | string |
| `imageUrl` | string (server-set) |

### FAQ

| Field | Type |
|-------|------|
| `faqTitle` | string |
| `faqSubtitle` | string |
| `faqs` | array |

**FAQ item**

| Field | Type |
|-------|------|
| `question` | string |
| `answer` | string |

### JSON-LD (optional, raw strings)

| Field | Type |
|-------|------|
| `articleSchema` | string |
| `faqSchema` | string |
| `howToSchema` | string |

Typically paste validated JSON-LD script content or inner JSON as a single string field.

---

## Create / update: `multipart/form-data` field names

Use **`multipart/form-data`** (not JSON) for create and update so image files can be included. Field names must match exactly.

### Scalar fields (form text inputs)

Send as normal form fields:

```
title
slug                    (optional — slugified on server if empty)
metatitle
metadescription
metakeywords
heroTitle
heroSubtitle
brandsTitle
brandsSubtitle
programmesTitle
programmesSubtitle
aboutTitle
aboutSubtitle
aboutContent
faqTitle
faqSubtitle
articleSchema
faqSchema
howToSchema
page_id                 (update only — MongoDB _id string)
```

### Programmes (repeatable)

For each index `i` starting at `0`, increment until you stop sending items. The backend uses **`programmes[i][title]`** as the sentinel: if that key is missing, the loop ends.

| Form field | Type |
|------------|------|
| `programmes[i][title]` | text |
| `programmes[i][subtitle]` | text |
| `programmes[i][description]` | text |
| `programme_images_i` | **file** (optional) |

Examples:

```
programmes[0][title]=Leadership Programme
programmes[0][subtitle]=12 weeks
programmes[0][description]=...
programme_images_0=<File>

programmes[1][title]=Another Programme
programmes[1][subtitle]=...
programmes[1][description]=...
programme_images_1=<File>
```

Uploaded images are stored at:

```
{BACKEND_URL}/uploads/pages/programmes/{filename}
```

### Dynamic sections (repeatable)

Sentinel: `sections[i][title]` must be present for index `i`.

| Form field | Type |
|------------|------|
| `sections[i][title]` | text |
| `sections[i][description]` | text |
| `section_images_i` | **file** (optional) |

Example:

```
sections[0][title]=Why GBA
sections[0][description]=...
section_images_0=<File>
```

Image URL prefix:

```
{BACKEND_URL}/uploads/pages/sections/{filename}
```

### FAQs (repeatable)

Sentinel: `faqs[i][question]` must be present for index `i`.

| Form field | Type |
|------------|------|
| `faqs[i][question]` | text |
| `faqs[i][answer]` | text |

Example:

```
faqs[0][question]=What is GBA?
faqs[0][answer]=...
faqs[1][question]=How do I apply?
faqs[1][answer]=...
```

No file upload for FAQ items.

---

## Important behaviour (read before building the form)

### 1. Arrays are replaced on save

On create/update, the server **rebuilds** `programmes`, `sections`, and `faqs` from the submitted form only. Anything not sent in the request is **removed**.

- Always send **all** current items on every save, with contiguous indices `0, 1, 2, ...`.
- Removing an item from the UI = omit that index (and renumber remaining items).

### 2. Image preservation on edit

If the user does **not** pick a new file for `programme_images_i` or `section_images_i`, the server keeps the existing `imageUrl` from the database for that index (when `page_id` / edit route is used).

You do **not** need to POST the old image URL as a form field; just omit the file input.

### 3. Slug rules

- If `slug` is empty, the server generates it from `title` (slugified).
- Duplicate slugs return **400**: `{ "success": false, "message": "Page with this slug already exists" }`.
- On update, the same slug as the current page is allowed when `page_id` matches.

### 4. Empty repeatable sections

To save **zero** programmes, sections, or FAQs, do not send any keys for that group (no `programmes[0][title]`, etc.).

### 5. Jerome template parity

If the admin already implements **Jerome template pages** (`/blogs/create-page`, `keynotes`, `masterclasses`), reuse the same UX patterns:

- Same `FormData` + bracket notation approach
- Same list/edit/duplicate/delete flow
- Replace Jerome-specific fields with GBA fields above (`programmes` instead of `keynotes` / `masterclasses`; no `keywordsTitle` / `keywordsParagraph`)

---

## Example: `FormData` (JavaScript)

```javascript
const formData = new FormData();

// Scalars
formData.append("title", "Global Brand Academy");
formData.append("slug", "global-brand-academy");
formData.append("heroTitle", "Welcome");
formData.append("programmesTitle", "Our Programmes");
// ...other scalar fields

// Update only
formData.append("page_id", existingPage._id);

// Programme 0
formData.append("programmes[0][title]", "Programme A");
formData.append("programmes[0][subtitle]", "Subtitle");
formData.append("programmes[0][description]", "Description");
if (programmeImageFile) {
  formData.append("programme_images_0", programmeImageFile);
}

// Section 0
formData.append("sections[0][title]", "Section title");
formData.append("sections[0][description]", "Section body");
if (sectionImageFile) {
  formData.append("section_images_0", sectionImageFile);
}

// FAQ 0
formData.append("faqs[0][question]", "Question?");
formData.append("faqs[0][answer]", "Answer.");

const res = await fetch(`${API_BASE}/blogs/edit-gba-page/${pageId}`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    // Do NOT set Content-Type — browser sets boundary for multipart
  },
  body: formData,
});
```

---

## Error responses

| Status | When |
|--------|------|
| `401` | Missing/invalid JWT, or user not found |
| `403` | Valid user but role is not `admin` or `seo` |
| `400` | Duplicate slug |
| `404` | Page not found (get/edit/delete) |
| `500` | Server error — `error` may contain message |

Typical error shape:

```json
{
  "success": false,
  "message": "Human-readable message",
  "error": "Optional detail on 500"
}
```

---

## Suggested admin UI sections

Map form sections to the model for a clear editor experience:

1. **General** — `title`, `slug`
2. **SEO** — `metatitle`, `metadescription`, `metakeywords`
3. **Hero** — `heroTitle`, `heroSubtitle`
4. **Brands** — `brandsTitle`, `brandsSubtitle`
5. **Programmes** — `programmesTitle`, `programmesSubtitle`, repeatable programme cards (image + title + subtitle + description)
6. **About** — `aboutTitle`, `aboutSubtitle`, `aboutContent`
7. **Dynamic sections** — repeatable blocks (`title`, `description`, image)
8. **FAQ** — `faqTitle`, `faqSubtitle`, repeatable Q&A
9. **Structured data** — `articleSchema`, `faqSchema`, `howToSchema` (textarea / code editor)

List view: `GET /blogs/gba-pages` with search + pagination.  
Actions per row: Edit (`GET /blogs/gba-page/:id` then `POST edit-gba-page`), Duplicate, Delete.

---

## Related backend files

| File | Purpose |
|------|---------|
| `src/controllers/templategba.controller.js` | Handlers |
| `src/models/templatestructuregba.model.js` | Schema |
| `src/routes/blog.route.js` | Route definitions |

For questions about Jerome template behaviour (shared patterns), see `src/controllers/template.controller.js`.
