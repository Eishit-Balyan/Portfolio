<div class="fn-mobile-home">
  <header class="fn-mobile-masthead">
    <a class="fn-mobile-brand" href="/" aria-label="Return to portfolio">
      <span class="fn-mobile-brand-mark">EB</span>
      <span class="fn-mobile-brand-copy"><small>FIELD JOURNAL</small><strong>Eishit Balyan</strong></span>
    </a>
    <span class="fn-mobile-volume">VOL. 01 <i>·</i> 2026</span>
  </header>

  <section class="fn-mobile-hero" aria-labelledby="fn-mobile-title">
    <p class="fn-mobile-kicker"><span></span> PERSONAL KNOWLEDGE BASE</p>
    <h1 id="fn-mobile-title">Engineering<br /><em>Field Notes.</em></h1>
    <p class="fn-mobile-intro">A practical record of systems I build, projects I ship, and security labs I work through.</p>
    <div class="fn-mobile-stats" aria-label="Library contents">
      <div><strong>08</strong><span>NOTES</span></div>
      <div><strong>03</strong><span>COLLECTIONS</span></div>
      <div><strong>01</strong><span>JOURNAL</span></div>
    </div>
  </section>

  <section class="fn-mobile-collections" aria-labelledby="fn-mobile-collections-title">
    <div class="fn-mobile-section-heading">
      <div><p>THE LIBRARY</p><h2 id="fn-mobile-collections-title">Browse collections</h2></div>
      <span>03 FOLDERS</span>
    </div>
    <div class="fn-mobile-collection-grid">
      <a class="fn-mobile-collection-card" href="/docs/architecture/workstation">
        <span class="fn-mobile-collection-number">01</span>
        <span class="fn-mobile-collection-copy"><strong>Architecture</strong><small>Systems, interfaces &amp; design</small></span>
        <span class="fn-mobile-collection-count">01 <b>↗</b></span>
      </a>
      <a class="fn-mobile-collection-card" href="/docs/projects/weatherly">
        <span class="fn-mobile-collection-number">02</span>
        <span class="fn-mobile-collection-copy"><strong>Projects</strong><small>Build notes &amp; implementation</small></span>
        <span class="fn-mobile-collection-count">01 <b>↗</b></span>
      </a>
      <a class="fn-mobile-collection-card" href="/docs/labs/overview">
        <span class="fn-mobile-collection-number">03</span>
        <span class="fn-mobile-collection-copy"><strong>Security Labs</strong><small>Detection, network &amp; web security</small></span>
        <span class="fn-mobile-collection-count">06 <b>↗</b></span>
      </a>
    </div>
  </section>

  <section class="fn-mobile-recent" aria-labelledby="fn-mobile-recent-title">
    <div class="fn-mobile-section-heading">
      <div><p>QUICK ACCESS</p><h2 id="fn-mobile-recent-title">Recent notes</h2></div>
      <span>08 ENTRIES</span>
    </div>
    <div class="fn-mobile-note-list">
      <a class="fn-mobile-note" href="/docs/architecture/workstation"><span class="fn-mobile-note-mark">A</span><span><strong>Workstation Architecture</strong><small>Architecture · Window system and state model</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/projects/weatherly"><span class="fn-mobile-note-mark">P</span><span><strong>Weatherly</strong><small>Project · Stack, data flow and error states</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/overview"><span class="fn-mobile-note-mark">S</span><span><strong>Security Labs Index</strong><small>Labs · Write-up directory</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/active-directory"><span class="fn-mobile-note-mark">AD</span><span><strong>Active Directory &amp; WEF</strong><small>Labs · Windows event forwarding</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/detection-engineering"><span class="fn-mobile-note-mark">DE</span><span><strong>Detection &amp; Packet Analysis</strong><small>Labs · Detection engineering</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/web-security"><span class="fn-mobile-note-mark">WS</span><span><strong>Web Security</strong><small>Labs · OAST and SSRF</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/malware-sandbox"><span class="fn-mobile-note-mark">MS</span><span><strong>Malware Analysis Sandbox</strong><small>Labs · Isolated analysis setup</small></span><span class="fn-mobile-note-arrow">↗</span></a>
      <a class="fn-mobile-note" href="/docs/labs/sample-filing"><span class="fn-mobile-note-mark">SF</span><span><strong>Sample Filing</strong><small>Labs · Reference template</small></span><span class="fn-mobile-note-arrow">↗</span></a>
    </div>
  </section>

  <footer class="fn-mobile-home-footer">
    <span>END OF INDEX · VOL. 01</span>
    <a href="/">Back to portfolio ↗</a>
  </footer>
</div>

# Engineering Field Notes

<ArticleMeta
  category="Field Journal"
  date="2026-12"
  status="Active"
  :tags="['Architecture', 'Projects', 'Security Labs']"
/>

This documentation space collects technical write-ups, architecture notes, and cybersecurity lab logs alongside the interactive portfolio workstation.

> Every note here is written as a reference for future debugging and review — focused on how systems are structured, what failed, and how issues are mitigated.

## Structure

| Section | Focus | Entry Point |
| --- | --- | --- |
| **Field Journal** | Portfolio workstation architecture and state model | [Workstation Architecture](/architecture/workstation) |
| **Projects** | Implementation notes for web applications | [Weatherly](/projects/weatherly) |
| **Security Labs** | Defensive and offensive lab write-ups | [Lab Index](/labs/overview) |

## Navigation Guide

- **Left sidebar** organizes notes by category and project. Sections can be expanded or collapsed.
- **Right outline** tracks headings on the current page and highlights the active section as you scroll.
- **Search** (`Ctrl+K` / `Cmd+K` or the top search bar) indexes all articles locally without external requests.
- **Return to Portfolio** in the top navigation switches back to the dark workstation interface at `/`.
