# Sample Filing: Local DNS Sinkhole Check

<ArticleMeta
  category="Sample Filing"
  date="2026-12"
  status="Sample"
  :tags="['DNS', 'Logging', 'Template']"
/>

This is a sample documentation filing demonstrating how new Markdown notes appear inside the three-column VitePress reader. You can edit or delete this file anytime.

## Purpose

Verify that a newly added `.md` file automatically receives:

1. Warm ivory notebook styling and article metadata at the top.
2. Left sidebar navigation placement.
3. Automatic right-side Table of Contents generated from `##` and `###` headings.
4. Full-text indexing in the local search bar.

## Sample Checklist

| Check | Expected Result | Status |
| --- | --- | --- |
| Direct URL | `/docs/labs/sample-filing` loads cleanly | Ready |
| Syntax Highlighting | Code blocks render with warm parchment styling | Ready |
| Right Outline | Headings below appear in `On this page` | Ready |

### Sample Code Block

```bash
# Example command to verify DNS resolution locally
dig @127.0.0.1 example.local +short
```

## Next Steps

Replace this content with your own engineering note or lab write-up, then run `npm run build` to publish.
