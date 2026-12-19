import type { Lab } from '../types'

/**
 * ============================================================================
 * CYBERSECURITY LABS (PLACEHOLDER ENTRIES)
 * ============================================================================
 * Add new entries at the top of the LABS array (newest first).
 * - date: 'YYYY-MM'
 * - platform: 'HTB' | 'THM' | 'PortSwigger' | 'Splunk' | 'HomeLab' | 'Other'
 * - difficulty: 'Easy' | 'Medium' | 'Hard' | 'N/A'
 * - status: 'OK' | 'IN_PROGRESS'
 * Never include active flags, passwords, or private exploit payloads.
 * ============================================================================
 */

export const LABS: Lab[] = [
  // [PLACEHOLDER 1]
  {
    id: 'lab-kerberos-ad',
    date: '2026-02',
    platform: 'HTB',
    title: 'Active Directory Kerberos & Delegation',
    difficulty: 'Medium',
    status: 'IN_PROGRESS',
    skills: ['AD', 'Network', 'Identity'],
    tools: ['BloodHound', 'impacket', 'nmap', 'PowerView'],
    summary: 'Practiced auditing unconstrained delegation and Kerberoasting paths in a virtual Windows domain.',
    steps: [
      'Enumerated domain controllers and LDAP services',
      'Mapped group memberships and ACLs with BloodHound',
      'Checked service accounts using weak SPN encryption',
      'Reviewed gMSA least-privilege configuration',
    ],
    lesson: 'Disable legacy RC4 Kerberos encryption, monitor Event ID 4769 ticket requests, and separate admin tiers.',
    url: 'https://app.hackthebox.com/',
  },

  // [PLACEHOLDER 2]
  {
    id: 'lab-splunk-botsv1',
    date: '2026-01',
    platform: 'Splunk',
    title: 'BOTS v1 — Web Intrusion Investigation',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Detection', 'Forensics', 'SIEM'],
    tools: ['Splunk', 'Suricata', 'Sigma'],
    summary: 'Traced a web server intrusion and payload delivery across Apache access logs and Windows Sysmon.',
    steps: [
      'Identified brute-force spikes targeting CMS login paths',
      'Correlated Sysmon Event ID 1 process spawns with HTTP requests',
      'Followed outbound PowerShell connections to a staging host',
      'Wrote Sigma rules for suspicious child process chains',
    ],
    lesson: 'Correlating web proxy logs with host-level Sysmon events makes root-cause analysis much faster.',
    url: 'https://www.splunk.com/',
  },

  // [PLACEHOLDER 3]
  {
    id: 'lab-portswigger-sqli-oast',
    date: '2025-11',
    platform: 'PortSwigger',
    title: 'Blind SQL Injection with Out-of-Band DNS',
    difficulty: 'Hard',
    status: 'OK',
    skills: ['Web', 'AppSec'],
    tools: ['Burp', 'DNS'],
    summary: 'Tested blind SQL injection using asynchronous DNS lookups when responses return no visible output.',
    steps: [
      'Located an injection point in a tracking cookie',
      'Crafted database-specific DNS lookup payloads',
      'Observed query results via Collaborator DNS logs',
      'Verified parameterized queries as the fix',
    ],
    lesson: 'Use parameterized prepared statements and restrict outbound DNS/network access from database hosts.',
    url: 'https://portswigger.net/web-security',
  },

  // [PLACEHOLDER 4]
  {
    id: 'lab-homelab-malware-sandbox',
    date: '2025-10',
    platform: 'HomeLab',
    title: 'Isolated Malware Analysis Lab Setup',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Forensics', 'Network', 'Sandboxing'],
    tools: ['Wireshark', 'Procmon', 'INetSim', 'x64dbg'],
    summary: 'Built an isolated virtual network with pfSense and INetSim to observe sample behavior safely.',
    steps: [
      'Set up host-only network segments on Proxmox',
      'Configured fake DNS, HTTP, and SMTP responses with INetSim',
      'Took clean snapshots and compared registry changes',
      'Captured local traffic in Wireshark during execution',
    ],
    lesson: 'Samples often check for VM artifacts; snapshot isolation and network sinkholing keep testing safe.',
    url: 'https://github.com',
  },

  // [PLACEHOLDER 5]
  {
    id: 'lab-thm-zeek-traffic',
    date: '2025-08',
    platform: 'THM',
    title: 'Packet Analysis with Zeek & Wireshark',
    difficulty: 'Easy',
    status: 'OK',
    skills: ['Network', 'Forensics', 'Detection'],
    tools: ['Wireshark', 'Zeek', 'tshark'],
    summary: 'Reviewed packet captures to extract transferred files, TLS fingerprints, and periodic beacons.',
    steps: [
      'Extracted HTTP file transfers from PCAP captures',
      'Checked JA3/JA3S TLS fingerprints across sessions',
      'Filtered Zeek conn.log and dns.log for regular intervals',
      'Compiled observed indicators into a short report',
    ],
    lesson: 'TLS fingerprints and connection timing patterns help spot beaconing even inside encrypted traffic.',
    url: 'https://tryhackme.com/',
  },

  // [PLACEHOLDER 6]
  {
    id: 'lab-htb-linux-privesc',
    date: '2025-06',
    platform: 'HTB',
    title: 'Linux Privilege Escalation & Capabilities',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Linux', 'PrivEsc'],
    tools: ['nmap', 'LinPEAS', 'bash'],
    summary: 'Audited Linux binaries with misconfigured POSIX capabilities and SUID permissions.',
    steps: [
      'Enumerated local user permissions and running services',
      'Scanned setuid binaries and getcap attributes',
      'Found a custom binary granted cap_setuid',
      'Documented the least-privilege permission fix',
    ],
    lesson: 'Audit capabilities regularly with getcap -r / and avoid assigning CAP_SETUID to general utilities.',
    url: 'https://app.hackthebox.com/',
  },

  // [PLACEHOLDER 7]
  {
    id: 'lab-other-wef-pipeline',
    date: '2025-04',
    platform: 'Other',
    title: 'Windows Event Forwarding Pipeline',
    difficulty: 'Medium',
    status: 'OK',
    skills: ['Detection', 'AD', 'Endpoint'],
    tools: ['Sysmon', 'PowerShell', 'GPO'],
    summary: 'Configured centralized Windows Event Forwarding and Sysmon telemetry for endpoint monitoring.',
    steps: [
      'Deployed a modular Sysmon config via Group Policy',
      'Set up a Windows Event Collector over Kerberos',
      'Filtered subscriptions for LSASS access (Event ID 10)',
      'Tested log delivery with Atomic Red Team checks',
    ],
    lesson: 'Filtering event subscriptions at the source keeps log volume manageable while preserving high-value alerts.',
    url: 'https://learn.microsoft.com/',
  },

  // [PLACEHOLDER 8]
  {
    id: 'lab-portswigger-ssrf-metadata',
    date: '2025-02',
    platform: 'PortSwigger',
    title: 'SSRF Against Cloud Instance Metadata',
    difficulty: 'Easy',
    status: 'OK',
    skills: ['Web', 'Cloud', 'AppSec'],
    tools: ['Burp', 'curl'],
    summary: 'Tested an unvalidated URL import feature to demonstrate access to internal metadata endpoints.',
    steps: [
      'Tested the remote image fetch parameter with internal addresses',
      'Bypassed a basic host blocklist using alternative IP encoding',
      'Confirmed IMDSv1 metadata endpoint reachability',
      'Recommended IMDSv2 token enforcement and egress rules',
    ],
    lesson: 'Requiring IMDSv2 session tokens and strict outbound allowlists mitigates metadata-targeted SSRF.',
    url: 'https://portswigger.net/web-security',
  },
]
