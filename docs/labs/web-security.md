# Web Security (OAST & SSRF)

<ArticleMeta
  category="Security Labs"
  date="2025-02 — 2025-11"
  status="Completed"
  :tags="['Web', 'AppSec', 'Burp', 'Cloud']"
/>

Notes on out-of-band injection testing and cloud metadata SSRF mitigation.

## Blind SQL Injection with Out-of-Band DNS

- **Platform:** PortSwigger (Placeholder)
- **Difficulty:** Hard
- **Tools:** `Burp`, `DNS`

### Approach

1. Identified an input vector in a tracking cookie where responses returned no visible output or timing differences.
2. Constructed database-specific asynchronous DNS lookup triggers.
3. Observed interaction callbacks in Collaborator DNS logs.
4. Verified parameterized prepared statements as the remediation.

### Defender Takeaway

Use parameterized prepared statements for all database queries and restrict outbound DNS/network egress from database hosts.

## SSRF Against Cloud Instance Metadata

- **Platform:** PortSwigger (Placeholder)
- **Difficulty:** Easy
- **Tools:** `Burp`, `curl`

### Approach

1. Tested a remote image-import parameter with internal loopback and link-local addresses.
2. Bypassed a naive host blocklist using alternative IP encodings.
3. Confirmed reachability of the IMDSv1 metadata endpoint.
4. Documented IMDSv2 session-token enforcement and strict egress allowlists.

### Mitigation Checklist

- Enforce **IMDSv2** (`HttpTokens: required`) so metadata requests require a session token obtained via `PUT`.
- Validate resolved IP addresses after DNS resolution against private/link-local CIDR ranges (`169.254.0.0/16`, `10.0.0.0/8`, `127.0.0.0/8`).
