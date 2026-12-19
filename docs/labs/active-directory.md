# Active Directory & Windows Telemetry

<ArticleMeta
  category="Security Labs"
  date="2025-04 — 2026-02"
  status="Active Notes"
  :tags="['AD', 'Kerberos', 'Sysmon', 'BloodHound', 'GPO']"
/>

Notes covering Windows domain enumeration, Kerberos delegation auditing, and centralized endpoint telemetry collection.

## Active Directory Kerberos & Delegation

- **Platform:** HTB (Placeholder)
- **Difficulty:** Medium
- **Tools:** `BloodHound`, `impacket`, `nmap`, `PowerView`

### Approach

1. Enumerated domain controllers and LDAP services.
2. Mapped group memberships and ACL relationships using BloodHound.
3. Audited service accounts for weak SPN encryption types.
4. Reviewed group Managed Service Account (gMSA) least-privilege configuration.

### Defender Takeaway

Disable legacy RC4 Kerberos encryption where possible, monitor **Event ID 4769** (Kerberos service ticket requests) for anomalous encryption downgrades, and enforce administrative tiering.

## Windows Event Forwarding Pipeline

- **Platform:** Other (Placeholder)
- **Difficulty:** Medium
- **Tools:** `Sysmon`, `PowerShell`, `GPO`

### Approach

1. Deployed a modular Sysmon configuration via Group Policy.
2. Configured a Windows Event Collector (WEC) server over Kerberos-authenticated HTTP.
3. Scoped XPath subscription filters to high-signal events such as LSASS process access (**Event ID 10**).
4. Validated end-to-end log delivery with Atomic Red Team checks.

### Event Selection Example

```xml
<QueryList>
  <Query Id="0" Path="Microsoft-Windows-Sysmon/Operational">
    <Select Path="Microsoft-Windows-Sysmon/Operational">
      *[System[(EventID=1 or EventID=3 or EventID=10)]]
    </Select>
  </Query>
</QueryList>
```

### Defender Takeaway

Filtering event subscriptions at the endpoint keeps collector volume manageable while preserving high-fidelity detection signals.
