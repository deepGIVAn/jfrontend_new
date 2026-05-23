# Jerome Admin — JSON-LD Structured Data Fields

This guide documents the optional **JSON-LD schema** fields available on Jerome **blogs** and **template landing pages**. Use textareas or a code editor in the admin panel; values are stored as plain strings and returned on read APIs.

The same three fields exist on GBA content:

- GBA template pages — see [gba-template-admin-api.md](./gba-template-admin-api.md)
- GBA blogs — `POST /gbablogs/create` with the same field names

---

## Field reference

| Field | Type | Default | Purpose |
|-------|------|---------|---------|
| `articleSchema` | string | `""` | Article JSON-LD (e.g. `BlogPosting`) |
| `faqSchema` | string | `""` | FAQPage JSON-LD |
| `howToSchema` | string | `""` | HowTo JSON-LD |

Paste validated JSON-LD (often the inner JSON object or full `<script type="application/ld+json">` content, depending on how the public site renders it). If a field is omitted on save, the server stores an empty string.

---

## Jerome blogs

**Base path:** `{BACKEND_URL}/blogs`

### Endpoints

| Action | Method | Path | Auth |
|--------|--------|------|------|
| Create / update | `POST` | `/blogs/create` | JWT (`admin` or `seo`) |
| Get by id | `GET` | `/blogs/getbyid/:id` | Public |
| Get by slug | `GET` | `/blogs/getbyslug/:slug` | Public |

**Content-Type:** `multipart/form-data` (same as existing blog editor).

### Form fields

Include with other blog fields:

```
articleSchema
faqSchema
howToSchema
blog_id          (update only — existing MongoDB _id)
```

### Example (JavaScript)

```javascript
const formData = new FormData();
formData.append("title", "My Blog Post");
formData.append("content", "<p>...</p>");
formData.append("articleSchema", JSON.stringify({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "My Blog Post"
}));
formData.append("faqSchema", "");
formData.append("howToSchema", "");

// Update
formData.append("blog_id", existingBlog._id);

await fetch(`${API_BASE}/blogs/create`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: formData,
});
```

### Response

`GET /blogs/getbyid/:id` and `GET /blogs/getbyslug/:slug` return the full document, including `articleSchema`, `faqSchema`, and `howToSchema` when set.

---

## Jerome template pages

**Base path:** `{BACKEND_URL}/blogs`

### Endpoints

| Action | Method | Path | Auth |
|--------|--------|------|------|
| Create / update | `POST` | `/blogs/create-page` | JWT (`admin` or `seo`) |
| Update (by id) | `POST` | `/blogs/edit-page/:id` | JWT (`admin` or `seo`) |
| Get page | `GET` | `/blogs/page/:term` | Public (`term` = id or slug) |
| List pages | `GET` | `/blogs/pages` | Public |

**Content-Type:** `multipart/form-data` (required for template images; schema fields are text only).

### Form fields

Add alongside existing template scalars (`title`, `heroTitle`, `keynotes[0][title]`, etc.):

```
articleSchema
faqSchema
howToSchema
page_id          (optional on create-page when updating)
```

When using `POST /blogs/edit-page/:id`, the server sets `page_id` from the URL param.

### Example (JavaScript)

```javascript
const formData = new FormData();
formData.append("title", "Services Page");
formData.append("heroTitle", "Welcome");
formData.append("faqSchema", JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": []
}));

await fetch(`${API_BASE}/blogs/edit-page/${pageId}`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}` },
  body: formData,
});
```

### Duplicate

`GET /blogs/duplicate-page/:id` copies all page fields, including the three schema strings.

---

## Suggested admin UI

Add a **Structured data** section (or tab) on:

1. **Blog create/edit** — three multiline inputs bound to `articleSchema`, `faqSchema`, `howToSchema`
2. **Template page create/edit** — same three inputs

On load (edit mode), populate from `data.articleSchema`, etc. from the GET response. No separate upload endpoint is needed.

---

## Authentication

Protected write routes require:

```
Authorization: Bearer <access_token>
```

Roles allowed: **`admin`**, **`seo`**.

---

## Related backend files

| File | Purpose |
|------|---------|
| `src/models/blog.model.js` | Jerome blog schema |
| `src/models/templatestructure.model.js` | Jerome template page schema |
| `src/controllers/blog.controller.js` | Blog create/update |
| `src/controllers/template.controller.js` | Template create/update |
| `src/routes/blog.route.js` | Route definitions |
