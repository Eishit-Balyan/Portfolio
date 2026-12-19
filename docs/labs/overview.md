# Security Labs Index

<ArticleMeta
  category="Security Labs"
  date="2025 — 2026"
  status="Placeholder Dataset"
  :tags="['HTB', 'THM', 'PortSwigger', 'Splunk', 'HomeLab']"
/>

This section mirrors and expands on the lab entries tracked in `src/data/labs.ts`. All current entries are placeholder templates without active machine flags, credentials, or private exploit payloads.

## Lab Log Summary

| Date | Platform | Topic | Difficulty | Status |
| --- | --- | --- | --- | --- |
| `2026-02` | HTB | [Active Directory Kerberos & Delegation](/labs/active-directory) | Medium | In progress |
| `2026-01` | Splunk | [BOTS v1 — Web Intrusion Investigation](/labs/detection-engineering) | Medium | Completed |
| `2025-11` | PortSwigger | [Blind SQL Injection with Out-of-Band DNS](/labs/web-security) | Hard | Completed |
| `2025-10` | HomeLab | [Isolated Malware Analysis Lab Setup](/labs/malware-sandbox) | Medium | Completed |
| `2025-08` | THM | [Packet Analysis with Zeek & Wireshark](/labs/detection-engineering#packet-analysis-with-zeek-wireshark) | Easy | Completed |
| `2025-06` | HTB | Linux Privilege Escalation & Capabilities | Medium | Completed |
| `2025-04` | Other | [Windows Event Forwarding Pipeline](/labs/active-directory#windows-event-forwarding-pipeline) | Medium | Completed |
| `2025-02` | PortSwigger | [SSRF Against Cloud Instance Metadata](/labs/web-security#ssrf-against-cloud-instance-metadata) | Easy | Completed |

## Adding New Entries

To add a new lab to both the portfolio `Security Labs` window and this documentation reference:

1. Add an entry at the top of `LABS` in `src/data/labs.ts` using the `YYYY-MM` date format.
2. Add a corresponding section or article under `docs/labs/` if a longer write-up is warranted.
3. Keep all notes defensive and educational — omit flags, passwords, and active challenge solutions.
