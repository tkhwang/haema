# haema decisions

Status: living document, 2026-12-16. What is still to be decided about the design in [architecture.md](architecture.md), and the log of what has been decided. When an open item is settled: change the section of architecture.md it belongs to, remove the item here, and add one line to the Decision Log. Work items, as opposed to decisions, belong in a backlog.

## Open

Each has a constraint already stated in [architecture.md](architecture.md); the mechanism waits until there is something to measure. Section numbers below refer to that page.

- **Memory model (after research):** the whole of §6 is a hypothesis: what serving needs from memory, the layers (record, episode, observation, claim), the claim kinds (fact, norm, procedure) and the authority levels (rule, default, hint). Redefine it after studying how unstructured data is structured, in papers and in industry practice. The other open items below that depend on §6 wait for it.

- **Direct access to the store (to study):** an agent with a shell can read haema's files and bypass the disclosure policy (§5). Whether the store is protected from agents, and how, or the disclosure promise is limited to what haema hands out. Decide before a sensitive source is interpreted.
- **Host memory (important):** how haema relates to what agent hosts already keep (instruction files such as `CLAUDE.md` and `AGENTS.md`, a host's own memory): read it as a source, write to it as a channel, or both, and which one wins when they differ. These files hold rules the person wrote, so they are likely the best first source; but some are committed and shared with a team, so writing to them can leak personal memory. Decide before the first static export.
- **What human judgments attach to.** Claims are rebuilt, but confirmations, edits, rejections and the delivery log point at them. Constraint: a rebuild never drops or overrides a judgment (§7, 4).
- **Push defaults:** which authority levels are pushed, whether push on each request is on from the start, and the bar an item must clear. Constraint: the rules for push (§4.4).
- **Before-action push:** which hosts expose the moment, and which actions count as having consequences.
- **Tool boundaries** (§4.5).
- **State:** a view computed at serving time, or stored items with a short validity.
- **Procedures:** served as claims, or exported as host skills.
- **Scope model:** a hierarchy (global / project / repo / channel) or tags, and which claim wins when scopes conflict.
- **Confirmation:** the person reviews everything, or claims are promoted automatically above a threshold. Constraint: only the person's own signals reach rule or default (§6).
- **Disclosure policy** (§5): the sensitivity levels and the clearance of each consumer.
- **Subagents:** whether a briefing reaches the agents that the first one starts.
- **Review surface:** its form. An editable Markdown mirror is the current idea.
- **Timing and cost:** how fresh state must be, how often consolidation runs, and the time and token budgets of push and extraction. Constraint: haema never blocks the agent host when it is slow or down.

Treated as settled by the rest of the repository: the first consumer is Claude Code ([sources/coding-agents.md](sources/coding-agents.md)). The README and the concept figure still show observation and claim as two layers; they follow the memory model when it is redefined.

## Decision Log

- 2026-12-16 · Q1 [1] What "local" covers → Data is stored only on the person's machine. Extraction uses a frontier model first and local models later. The model is set per source: the default is a frontier model, and a source can be held until a local model is ready (KakaoTalk starts held) · Quality first, to test the idea; what is sent to a model cannot be recalled, so the most sensitive sources wait
- 2026-12-16 · Q2 [1] What human judgments attach to → Deferred; to be worked out during implementation · Too early to know what claims will look like; the constraint in §7 (4) stands
- 2026-12-16 · Q3 [1] Whose signals become rules → Keep everything relevant to the person, whoever said it, with its speaker. Others' words are served attributed to them, not as the person's own. Only the person's own signals (said, did, followed, confirmed, agreements they joined) reach rule or default; agent notes stay hints until confirmed · haema is the person's hippocampus: it remembers who said what, and text from others must not become the person's rule unattributed
- 2026-12-16 · Q4 [1] What is pushed without asking → Deferred; to be worked out during implementation · Depends on extraction quality, which is not measured yet; the rules for push in §4.4 stand
- 2026-12-16 · Q5 [1] Relation to host memory → Deferred and marked important; decide before the first static export · Needs hands-on experience with how these files are used and shared
- 2026-12-16 · Q6 [1] Sharing boundary → Personal and local first: one person's memory, stored on one machine for now; team sharing is a non-goal · haema is the memory organ of one person's brain
- 2026-12-16 · Q7 [1] Direct access to the store → Deferred for further study; decide before a sensitive source is interpreted · The options for protecting local files from agents need research first
- 2026-12-17 · Q8 [1] Legal domain and haema → The subject stays one person; the tacit-knowledge method is domain-neutral, and legal practice is the second domain it is checked against, after coding. Public legal knowledge (statutes, case law) is a non-goal, studied only for how it represents norms, validity and authority · A legal agent is a work-domain interest of the person; a practitioner's tacit knowledge has the same shape as a developer's conventions
- 2026-12-17 · Q9 [1] Reopen the memory model → Yes, all of §6: the serving needs, the layers, the claim kinds and the authority levels are hypotheses, redefined after studying papers and industry practice on structuring unstructured data. Delivery (§4, §5) stays as it is · The person wants to decide the structure with a deeper understanding of the field, not before it
- 2026-12-17 · Q10 [2] Where research notes live → `docs/research/`, one note per topic, written in Korean with technical terms kept in the original; conclusions are summarized in English in [references.md](references.md) · The notes are for learning; design documents keep the English convention and link to the notes as evidence
