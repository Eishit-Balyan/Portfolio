import type { Lab } from '../types'

/**
 * ============================================================================
 * CYBERSECURITY LAB LOGS (BOOT-LOG TIMELINE)
 * ============================================================================
 * 
 * HOW TO ADD OR EDIT LABS:
 * 1. Add new entries at the top of the LABS array (newest first).
 * 2. Ensure date follows 'YYYY-MM' format.
 * 3. Platform must be: 'HTB' | 'THM' | 'PortSwigger' | 'Splunk' | 'HomeLab' | 'Other'
 * 4. Difficulty must be: 'Easy' | 'Medium' | 'Hard' | 'N/A'
 * 5. Status must be: 'OK' (completed) or 'IN_PROGRESS'
 * 6. SECURITY: NEVER store active flags, real passwords, or private exploits.
 * ============================================================================
 */

export const LABS: Lab[] = [
  // [PLACEHOLDER 1]
  {
    id: 'lab-kerberos-ad',
    date: '2026-02',
    platform: 'HTB',
    title: 'Active Directory Kerberos & Delegation Lab',
    difficulty: 'Medium',
    status: 'IN_PROGRESS',
    skills: ['AD', 'Network', 'Identity'],
    tools: ['BloodHound', 'impacket', 'nmap', 'PowerView'],
    summary: 'Emulating lateral movement paths via unconstrained delegation and Kerberoasting against a virtualized enterprise domain.',
    steps: [
      'Port enumeration & LDAP reconnaissance',
      'BloodHound domain relationship & ACL mapping',
      'Targeting service accounts with weak SPN encryption',
      'Configuring gMSA least-privilege mitigation',
    ],
    lesson: 'Defenders should disable legacy RC4 Kerberos encryption, audit Event ID 4769 ticket requests, and enforce tiered administrative boundaries.',
    url: 'https://app.hackthebox.com/',
  },

  // [PLACEHOLDER 2]
  {
    id: 'lab-splunk-botsv1',
    date: '2026-01',
    platform: 'Splunk',
    title: 'Boss of the SOC (BOTS) v1 - Web Intrusion Analysis',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Detection', 'Forensics', 'SIEM'],
    tools: ['Splunk', 'Suricata', 'Sigma'],
    summary: 'Investigated an end-to-end web compromise and reverse shell payload delivery from Apache access logs and Windows Sysmon.',
    steps: [
      'Triaged brute-force spikes on Joomla CMS endpoints',
      'Correlated Sysmon Event ID 1 process creations with ingress HTTP requests',
      'Traced PowerShell outbound beaconing to an external staging IP',
      'Authored Sigma detection rules for anomalous child process spawning',
    ],
    lesson: 'Correlating web application proxy logs directly with host-level Sysmon telemetry significantly accelerates root-cause triage.',
    url: 'https://www.splunk.com/',
  },

  // [PLACEHOLDER 3]
  {
    id: 'lab-portswigger-sqli-oast',
    date: '2025-11',
    platform: 'PortSwigger',
    title: 'Blind SQL Injection via Out-of-Band (OAST) DNS',
    difficulty: 'Hard',
    status: 'OK',
    skills: ['Web', 'AppSec'],
    tools: ['Burp', 'DNS'],
    summary: 'Practiced blind SQL injection exploitation leveraging asynchronous DNS exfiltration through Collaborator interactions.',
    steps: [
      'Identified tracking cookie injection vector resistant to in-band responses',
      'Constructed database-specific XML/DNS lookup triggers',
      'Captured exfiltrated cryptographic tokens via asynchronous DNS logs',
      'Remediated backend query logic using parameterized prepared statements',
    ],
    lesson: 'Input sanitization alone is fragile; database queries must mandate parameterized statements and strict egress filtering on database hosts.',
    url: 'https://portswigger.net/web-security',
  },

  // [PLACEHOLDER 4]
  {
    id: 'lab-homelab-malware-sandbox',
    date: '2025-10',
    platform: 'HomeLab',
    title: 'Isolated Malware Analysis Sandbox Architecture',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Forensics', 'Network', 'Sandboxing'],
    tools: ['Wireshark', 'Procmon', 'INetSim', 'x64dbg'],
    summary: 'Architected dual-homed pfSense virtual sandbox with INetSim network simulation for safe dynamic behavioral analysis.',
    steps: [
      'Configured non-routable host-only network segments on Proxmox hypervisor',
      'Provisioned fake DNS, HTTP, and SMTP sinkholes via INetSim daemon',
      'Captured baseline snapshots and differential registry tracking using RegShot',
      'Dissected live payload execution and C2 beacon handshake patterns',
    ],
    lesson: 'Modern malware probes hypervisor artifacts before execution; hardening guest environments is vital to circumvent anti-analysis checks.',
    url: 'https://github.com',
  },

  // [PLACEHOLDER 5]
  {
    id: 'lab-thm-zeek-traffic',
    date: '2025-08',
    platform: 'THM',
    title: 'Network Traffic Analysis - Zeek & Wireshark Deep Dive',
    difficulty: 'Easy',
    status: 'OK',
    skills: ['Network', 'Forensics', 'Detection'],
    tools: ['Wireshark', 'Zeek', 'tshark'],
    summary: 'Dissected packet captures from an Emotet infection to extract malicious payloads, TLS fingerprints, and DNS beaconing.',
    steps: [
      'Extracted executable payloads transmitted over unencrypted HTTP flows',
      'Analyzed JA3/JA3S TLS fingerprint anomalies across suspicious sessions',
      'Parsed Zeek conn.log and dns.log for high-frequency low-jitter beacons',
      'Documented indicators of compromise (IOCs) into structured formats',
    ],
    lesson: 'TLS client fingerprinting and beacon jitter calculations expose malicious tunnels even when underlying session payloads are encrypted.',
    url: 'https://tryhackme.com/',
  },

  // [PLACEHOLDER 6]
  {
    id: 'lab-htb-linux-privesc',
    date: '2025-06',
    platform: 'HTB',
    title: 'Linux Privilege Escalation via SUID & POSIX Capabilities',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Linux', 'PrivEsc'],
    tools: ['nmap', 'LinPEAS', 'bash'],
    summary: 'Audited custom Linux binaries with misconfigured POSIX file capabilities enabling arbitrary root file modifications.',
    steps: [
      'Obtained initial low-privilege shell through exposed diagnostic portal',
      'Automated permission auditing of setuid binaries and getcap attributes',
      'Identified cap_setuid capability assigned to custom service binary',
      'Constructed targeted execution flow to inherit elevated administrative context',
    ],
    lesson: 'Audit binary capabilities regularly with getcap -r / and avoid granting CAP_SETUID to multi-purpose operational scripts.',
    url: 'https://app.hackthebox.com/',
  },

  // [PLACEHOLDER 7]
  {
    id: 'lab-other-wef-pipeline',
    date: '2025-04',
    platform: 'Other',
    title: 'Enterprise Windows Event Forwarding (WEF) Deployment',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Detection', 'AD', 'Endpoint'],
    tools: ['Sysmon', 'PowerShell', 'GPO'],
    summary: 'Configured centralized Windows Event Forwarding (WEF) subscription pipeline for enterprise endpoint threat hunting.',
    steps: [
      'Deployed hardened Sysmon modular schema via Group Policy Object (GPO)',
      'Established Kerberos-authenticated Windows Event Collector (WEC) server',
      'Authored XPath subscription filters for LSASS memory access (Event ID 10)',
      'Validated end-to-end ingestion latency with Atomic Red Team unit tests',
    ],
    lesson: 'Forwarding targeted, high-fidelity security events directly over Kerberos HTTP yields high detection signal without infrastructure bloat.',
    url: 'https://learn.microsoft.com/',
  },

  // [PLACEHOLDER 8]
  {
    id: 'lab-portswigger-ssrf-metadata',
    date: '2025-02',
    platform: 'PortSwigger',
    title: 'Server-Side Request Forgery (SSRF) to Cloud Metadata',
    difficulty: 'Easy',
    status: 'OK',
    skills: ['Web', 'Cloud', 'AppSec'],
    tools: ['Burp', 'curl'],
    summary: 'Exploited an unvalidated remote avatar import endpoint to query internal cloud instance metadata services (IMDSv1).',
    steps: [
      'Fuzzed user profile image ingestion handler with internal IP notations',
      'Bypassed naive regex blacklist using DNS rebinding and decimal IP encodings',
      'Queried IMDSv1 endpoints to demonstrate temporary credential exposure',
      'Implemented IMDSv2 session-token enforcement and strict egress ACLs',
    ],
    lesson: 'Enforcing IMDSv2 (requiring PUT token headers with hop count 1) completely neutralizes SSRF vectors aimed at AWS instance metadata.',
    url: 'https://portswigger.net/web-security',
  },
]
