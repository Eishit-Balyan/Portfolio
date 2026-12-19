# Detection & Packet Analysis

<ArticleMeta
  category="Security Labs"
  date="2025-08 — 2026-01"
  status="Completed"
  :tags="['SIEM', 'Splunk', 'Sigma', 'Wireshark', 'Zeek']"
/>

Investigation notes from SIEM log correlation and network packet capture exercises.

## BOTS v1 — Web Intrusion Investigation

- **Platform:** Splunk (Placeholder)
- **Difficulty:** Medium
- **Tools:** `Splunk`, `Suricata`, `Sigma`

### Investigation Steps

1. Identified brute-force request spikes targeting CMS login paths in Apache access logs.
2. Correlated **Sysmon Event ID 1** process creation events with incoming HTTP requests.
3. Traced outbound PowerShell connections to an external staging host.
4. Authored Sigma detection rules for suspicious web-server child process chains.

### Example Sigma Structure

```yaml
title: Suspicious Web Server Child Process
status: experimental
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    ParentImage|endswith:
      - '\httpd.exe'
      - '\w3wp.exe'
    Image|endswith:
      - '\powershell.exe'
      - '\cmd.exe'
  condition: selection
level: high
```

### Defender Takeaway

Correlating web proxy/access logs directly with host-level Sysmon process telemetry significantly shortens root-cause triage.

## Packet Analysis with Zeek & Wireshark

- **Platform:** THM (Placeholder)
- **Difficulty:** Easy
- **Tools:** `Wireshark`, `Zeek`, `tshark`

### Workflow

1. Extracted HTTP file transfers from PCAP captures.
2. Inspected JA3/JA3S TLS fingerprints across external sessions.
3. Filtered Zeek `conn.log` and `dns.log` for regular, low-jitter intervals.
4. Compiled observed network indicators into a structured summary.

### Defender Takeaway

TLS client fingerprinting and connection-interval analysis help surface automated beaconing even when payloads are encrypted.
