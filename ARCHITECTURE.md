# Architecture

## Overview

The project is a static-friendly Next.js App Router page. React renders a single composed page and `app/globals.css` provides its responsive visual system. There is no API, database, runtime storage, or external asset dependency.

## Structure

```text
app/
  globals.css   responsive page styles
  layout.tsx    document metadata and root layout
  page.tsx      landing page sections and sample content
docs/plans/     approved implementation plans
.github/        issue and pull-request templates
```

## Decisions and open questions

- Keep sample artwork in CSS so the public template does not redistribute stock imagery.
- Use ordinary anchor navigation and a single page to keep customization simple.
- The deployment target and production domain remain undecided.
