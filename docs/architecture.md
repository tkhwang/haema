# haema architecture (draft)

> **TL;DR** A frontier model knows the world but not you. haema structures what your own data reveals about you and hands the relevant part to your agent at the moment it is needed.

Status: big-picture draft, 2026-12-16. This page states intent and the contracts between parts. It deliberately names no storage engine, library or model: those are expected to change as papers, existing products and open source are reviewed, and they are tracked in [references.md](references.md) and the [source pages](sources.md). Decisions still open, and the log of settled ones, are in [decisions.md](decisions.md).

## 1. Purpose

No model can be trained on one person's life. An agent therefore starts every task without three kinds of personal context:

| Kind | What it is | Example | Changes |
|---|---|---|---|
| **Facts** | Who and what is in the person's world | "Dana owns releases"; "school starts at 9" | slowly |
| **State** | What is going on now | "the auth refactor stopped at the migration step"; "releases are frozen until Jan 5" | daily |
| **Tacit knowledge** | How the person decides and works, mostly never written down as a rule | "no meetings before 10 on Mondays"; "commit messages in English" | slowly, with exceptions |

Facts and state can at least be looked up once an agent knows where to look. Tacit knowledge is the hard part: the person rarely states it, and it shows only in what they correct, choose again and again, or decline. haema makes it explicit as a statement with its reason, scope and evidence, lets the person confirm or reject it, and gets it to the agent before the mistake instead of after.

**Goals**

1. Structure a person's data into facts, state and tacit knowledge, each traceable to where it came from. Like the hippocampus it is named after, haema keeps whatever is relevant to the person, whoever said it.
2. Deliver the part that matters for the task, at the moment it matters, small enough to be read and followed.
3. Improve from the person's corrections.
4. Keep the person in control: everything haema believes can be inspected, corrected and deleted, and it is stored only on their machine. For now that is one machine; memory kept across several of the person's own machines is left for later, and every record already names the machine it came from.
5. Work across the person's domains. The subject is always one person, but the method (extracting tacit knowledge from corrections, repetitions and refusals, promoting it to claims with scope, reason and evidence, and delivering it) is domain-neutral. A domain contributes only its vocabulary and schema extensions, its sources, and the actions whose consequences a rule governs. Coding work comes first; legal practice is the second domain the method is checked against, because its tacit knowledge (how a practitioner reviews a contract, drafts a brief, reads a court) has the same shape as a developer's conventions.

**Non-goals**

- Search over personal data. Finding a passage is a different product; haema delegates it (§4.5).
- An archive. Originals stay with the tools that own them.
- An agent. haema does not act; it informs agents that do.
- Structuring public domain knowledge, such as statutes and case law. It is the same for everyone and is the world a model already knows or can look up. haema learns from how such fields represent norms, validity over time and authority, but structures only what is the person's own.
- Shared memory. haema is one person's memory, as the hippocampus is one person's organ: personal and local first. A team's memory is a different product.
- A commitment to one retrieval stack, crawler set, model or agent host. Each is one way to fill a role (§11).

## 2. Direction: outside-in

The design starts at the consumer and works inward. Each layer exists only because the one outside it needs it.

```text
who uses it → what they need, and when → how it reaches them → what must be stored → how it is derived → how data gets in
    §3                  §3                     §4, §5                  §6                  §7                  §8
```

Two consequences. A source or a pipeline step is justified by the briefing it improves, not by the data being available. And the outer layers can be built and tested before the inner ones exist (§12).

## 3. Consumers and their questions

| Consumer | Situation | Needs most |
|---|---|---|
| Interactive agent: a coding agent or an assistant (first: Claude Code) | The person is present and corrects it | Rules and state for the task at hand, and a way to report a correction |
| Autonomous agent: scheduled or in the background | Nobody is there to correct it | The same, with more weight on confirmed rules and on what it must not assume |
| The person | Reviews what haema believes | To see, confirm, edit and delete claims, and to see what was told to which agent |

What a consumer needs to know, written as the question behind it:

| | Question | Kind | Does the agent ask? |
|---|---|---|---|
| Q1 | What should I know before I start here? | all three | no: it does not know there is anything to know |
| Q2 | Is there a rule or a preference about X? | tacit knowledge | rarely |
| Q3 | What is the state of X? What happened recently? What was left unfinished? | state | yes, once it knows haema has it |
| Q4 | Who or what is X? | facts | yes |
| Q5 | Why is that so, how sure is it, and where does it come from? | evidence | yes, when the stakes or the doubt are high |
| Q6 | I was corrected. That was wrong. Remember this. | write-back | only if a path exists |
| | Find the original passage that says X. | search | yes; out of scope, delegated |

Q1 and Q2 carry most of the tacit knowledge, and they are the two the agent does not ask. An agent about to book a 9 a.m. meeting on a Monday has no reason to look up a rule it has never heard of. This decides §4.

## 4. Delivery: push and pull

### 4.1 Both, because they fail differently

| | Push: haema decides | Pull: the agent decides |
|---|---|---|
| Solves | The agent does not know what to ask (Q1, Q2) | Push cannot predict how deep the agent needs to go, or what comes up mid-task (Q3 to Q5) |
| Fails when | Irrelevant context crowds the window, and the agent learns to ignore all of it | The agent never calls |
| Cost | Paid on every session, relevant or not | Paid only when used |
| Fits | A few items of high authority that clearly apply | Depth: evidence, timelines, lookups by topic |

**Direction: push little, pull deep.** Push carries the few items the agent could not have known to ask for; pull carries everything else. Both are answered by one serving core (§5), so a channel is only a binding.

### 4.2 Moments

Each step down has a narrower trigger and a smaller budget.

| Moment | Trigger | Direction | Content |
|---|---|---|---|
| Session start | The agent begins work in a scope | push | Standing rules for the scope, the current state (what was in progress), and a short index of what else haema knows here |
| Each request | The person's prompt | push | Claims matched to the request, or nothing |
| Before an action | The agent is about to do something with consequences: send, schedule, commit, delete | push | The one or two rules that govern that kind of action |
| On demand | The agent calls | pull | Anything in §4.5 |
| After a correction | The person corrects the agent | write-back | Feedback (§4.6) |

"Before an action" is where the Monday example fires: the rule arrives when the calendar event is about to be created, not twenty turns earlier. It comes after the first two (**open**: which hosts expose such a moment).

The index delivered at session start is what makes pull work, because an agent calls a tool only when it knows there is something to ask about. Agent skills use the same progressive disclosure: a one-line description is always in context, and the body is loaded on demand.

### 4.3 Channels

A moment belongs to the design. A channel is how one host happens to expose it.

| Channel | Direction | Reach | Strength and limit |
|---|---|---|---|
| Static export into the host's instruction file | push, static | Any agent that reads an instruction file | No runtime dependency. Stale between exports and not task-specific, so it fits standing rules only |
| Lifecycle hooks | push, dynamic | Hosts that have hooks | Hits the exact moment. Host-specific, and must answer within the host's time limit |
| MCP tools | pull | Any MCP client | Portable. The agent has to choose to call |
| MCP server instructions and tool descriptions | push, static, tiny | Any MCP client | The only push available without hooks: tells the agent when to call |
| MCP resources and prompts | pull, started by the person | Client support is uneven | Lets the person attach a briefing by hand |
| CLI | both | Anything with a shell; the person | The same core. Hooks and scripts call it |
| Packaged procedure (agent skill) | index pushed, body pulled | Hosts that have skills | A candidate form for procedural claims (**open**) |

First binding, Claude Code: hooks for session start and each request, MCP for pull. A host with neither hooks nor MCP still gets the static export.

### 4.4 Rules for push

Push spends the agent's context whether or not it helps, so it is held to stricter rules than pull.

1. **Silence is a valid answer.** If nothing clears the bar, nothing is injected.
2. **Fixed budget per moment.** Ordered by authority, then relevance. What does not fit is left for pull.
3. **Cheap at delivery time.** Selection is a lookup over material compiled ahead of time and returns within the host's time limit. Interpretation belongs to consolidation (§7).
4. **Labeled.** The agent can tell what the person confirmed from what haema inferred.
5. **Addressable.** Every item carries an id, so the agent can ask why (`explain`) and a later correction can be attributed to it.
6. **No repeats** within a session, except after the host compacts its context.
7. **Filtered** by the disclosure policy (§5) before anything else.

### 4.5 The pull surface

Tools are shaped by the consumer's question, not by haema's tables: no `list_claims`, no query language. They are few, because every tool description is itself always-on context and one more choice for the agent. Names are provisional.

| Tool | Answers | Takes | Returns |
|---|---|---|---|
| `get_context` | Q1, Q2 | What the agent is about to do, or a topic; a scope (default: where the agent is) | A briefing: ranked claims with why, scope and authority |
| `get_state` | Q3 | A scope and a time window | What is in progress, recent decisions, what was left unfinished, what is coming up |
| `explain` | Q5 | An item id | The evidence chain: claim → observations → episodes → pointers to the originals |
| `record_feedback` | Q6 | An item id or none; a verdict (helpful, wrong, ignored, missing); a note | Nothing; it adds an observation |
| `lookup` (later) | Q4 | A person, project, repo or other entity | What haema knows about it |
| `note` (later) | Q6 | A statement and a scope | Nothing; "remember this" becomes an observation |

Every answer states the authority and the as-of time of each item and gives its id. Reads change nothing except the delivery log. Writes only add observations (§4.6).

Not offered: search over originals. `explain` returns pointers to the original messages, and a search tool the person already runs can take it from there.

**Open:** whether `lookup` and `note` earn their own tools or fold into `get_context` and `record_feedback`. Lean: start with the first four.

### 4.6 Write-back

| From | How | Becomes |
|---|---|---|
| The agent | `record_feedback`, `note` | An observation whose source is the agent. It never edits a claim directly |
| The person | The review surface: an editable view of the claims | A human judgment, the highest authority |
| Nobody | A later session shows the person correcting something that no one reported | An observation found by consolidation (§7) |

## 5. Serving contract

Every channel calls one core with the same request and gets the same kind of answer.

```text
request   consumer · scope · moment · task or topic (optional) · budget
briefing  items in order · as-of time · index of what else is known · briefing id
item      statement · kind · authority · why · scope and exceptions · validity · id
```

The core resolves the scope from where the agent is (a directory, a repo, a channel, a person), selects claims and state that apply there and are valid now, filters them by the disclosure policy, ranks by authority, relevance and recency, fits the result to the budget, renders it for the channel, and logs the delivery.

**Disclosure.** Memory is stored locally, but a briefing leaves the machine: an agent sends its context to whoever runs its model. The serving core is therefore the one place where haema releases memory to agents, and the policy is applied there. An agent that reads haema's files directly bypasses it; how the store is protected is still open ([decisions.md](decisions.md)). Each claim inherits a sensitivity from its sources (a family chat is not a team channel), each consumer has a clearance, and a claim can be disclosed with its reason or its evidence withheld: a work agent may learn "no meetings before 10 on Mondays" without learning why. The policy model is **open**.

**Delivery log.** Every briefing is recorded: which items, to which consumer, at which moment. The log makes corrections attributable (§9), prevents repeats, and lets the person audit what was disclosed.

## 6. Memory model

> **Hypothesis, to be revisited after research.** Everything in this section, including the list of what serving needs, the layers, the claim kinds and the authority levels, is a working hypothesis written before studying how unstructured data is structured (information extraction, ontologies, knowledge graphs, agent memory). It is redefined once that study is done ([decisions.md](decisions.md)).

The model follows from what serving needs.

| Serving needs | So memory holds |
|---|---|
| Cheap selection by "where am I and what am I doing" | Claims compiled ahead of time, each with a scope and the kind of task or action it applies to |
| Ordering by trust | An authority and a confidence per claim |
| An answer to "why, and how sure" | An evidence chain down to the originals |
| Fresh state | Time on everything: when it was observed, from when to when it holds, what superseded it |
| A scope for "here" | Entities and scopes (people, projects, repos, channels) with their aliases |
| Corrections that outrank inference | Human judgments, kept apart from anything derived |
| A disclosure policy | A sensitivity inherited from the sources |

The layers, from raw to served:

- **Record**: one original item, not interpreted, with a stable pointer to the original.
- **Episode**: what happened, kept whole. A thread, a request-to-resolution span of an agent session, one change to a calendar event, one revision of a document.
- **Observation**: one signal inside an episode. A correction, a decision, a stated preference, a demonstrated procedure, a repeated choice, a fact, an open question.
- **Claim**: what holds, and where. A short statement with its why, its exceptions, its scope, its validity and links to every observation behind it. A claim is a **fact**, a **norm** (a preference, a convention, a decision) or a **procedure**.
- **State**: what is going on now. A view over recent episodes and time-bound claims: in progress, left unfinished, coming up. It always carries an as-of time.
- **Entities and scopes**: who and what the rest refers to, and where a claim applies.
- **Edges** between claims: supersedes, contradicts, refines.

**Speaker.** Every observation and claim records whose it is: the person, someone else, an agent, or a tool. What others said is kept when it is relevant to the person, and it is served with its speaker ("the team lead set commit messages in English"), never restated as the person's own. An agent may act on it as context.

**Authority.** A claim the person confirmed is a **rule**, one seen again and again is a **default**, and one inferred once is a **hint**. Only the person's own signals reach rule or default: what they said, did, followed or confirmed, including an agreement they took part in. A note written by an agent stays a hint until the person confirms it. Serving orders by authority before relevance.

**Never re-derived:** records and the person's judgments. Everything else is derived and can be rebuilt from those two.

## 7. Consolidation

`haema sleep` turns new records into episodes, observations, claims and state. Named after what the hippocampus does during sleep, it runs between sessions, not during them.

1. **Ahead of time.** Delivery has to be cheap (§4.4), so interpretation happens before the agent asks.
2. **Incremental.** Only what changed is processed again. The cost follows the change, not the size of the history.
3. **Rebuildable and versioned.** Every derived item records which version of the logic produced it. Changing the logic re-derives the items it affects and nothing else.
4. **Human judgments survive.** A rebuild never drops or overrides what the person confirmed, edited or rejected.
5. **Promotion is gated.** An observation becomes a claim through repetition across episodes or through the person's confirmation. A contradiction is recorded as one, not resolved silently.
6. **Evidence is assigned by the pipeline.** A model may cite only ids it was given; a link it invents is dropped.
7. **Forgetting is deliberate.** A claim ages out or is superseded. An original that disappears does not erase what was learned from it; the person asking to forget does, and that deletion reaches everything derived.
8. **Processing follows the source.** Data is stored only on the person's machine, but interpreting it takes a language model, and what is sent to a model cannot be recalled. Each source therefore names the model that may read it. The default is a frontier model; a source can be held, captured but not interpreted, until a local model is ready. The model is part of the logic version (3), so moving a source to a local model re-derives what came from it.

The steps are segment (records → episodes), extract (episodes → observations), consolidate (observations → claims, edges, state) and resolve (entities and scopes). Frontier models come first, so that whether the idea works is settled before the quality of local models becomes the question; local models follow. Prompts and thresholds are left to implementation.

## 8. Capture

The contract every source adapter meets:

1. **Read-only.** Originals are never written.
2. **Incremental and idempotent.** A run picks up only what is new, and running it twice changes nothing.
3. **No interpretation.** Capture keeps every original item, including kinds haema does not understand yet. Interpretation lives in consolidation and can be run again.
4. **Stable pointers.** Every record can be traced back to the exact original item.
5. **Retention follows the source.** Content is copied when the original can disappear or keeps no history, and referenced by pointer when the owning tool keeps it durably.
6. **Isolated failure.** One source failing does not stop the others.

How an adapter reads its source (another tool's local store, plain files, an API) is its own business. A source is worth reading when it carries the signals in §6: corrections, decisions, preferences, procedures, changes of state. The source groups and the working draft of the ingestion model are in [sources.md](sources.md).

## 9. The loop: corrections and evaluation

When the person corrects an agent, the delivery log answers one question: did the agent have a claim for this?

| The agent had | Meaning | What changes |
|---|---|---|
| The right claim, and ignored it | Delivery failed | The briefing: the moment, the wording, the budget |
| A wrong claim | Memory was wrong | The claim loses confidence or is superseded |
| No claim | A gap in recall | A new observation |

Each correction is both evidence and an evaluation case. The three rates above, plus how much of what was pushed was used, are the measures haema is judged by. Retrieval quality is not one of them.

## 10. Block diagram

```mermaid
flowchart LR
  SRC["Sources<br/>agent sessions, chats, mail,<br/>calendar, notes<br/>(owned by other tools)"]
  CAP["Capture<br/>read-only, incremental,<br/>no interpretation"]

  subgraph MEM["Memory (on the person's machine)"]
    REC[("Records<br/>pointers to originals")]
    HUM[("Human judgments<br/>never re-derived")]
    DER[("Episodes, observations, claims<br/>state, entities and scopes<br/>(derived)")]
    LOG[("Delivery and feedback log")]
  end

  SLP["Consolidation<br/>haema sleep<br/>ahead of time, incremental"]
  LLM["Extraction model<br/>frontier first, local later"]
  CORE["Serving core<br/>select, disclose,<br/>rank, budget"]

  subgraph CH["Channels"]
    PUSH["Push<br/>hooks, static export"]
    PULL["Pull<br/>MCP tools, CLI"]
  end

  AG["Agents"]
  ME["The person<br/>review surface"]

  SRC --> CAP --> REC --> SLP --> DER
  HUM --> SLP
  SLP -. "content, by source policy" .-> LLM
  DER --> CORE
  CORE --> PUSH & PULL
  PUSH & PULL --> AG
  CORE --> LOG
  AG -- "feedback, notes" --> LOG
  LOG -- "corrections as evidence" --> SLP
  DER <--> ME
  ME -- "confirm, edit, delete" --> HUM
```

Principles:

1. **Outside-in.** A part exists because a consumer needs it.
2. **Roles before tools.** Each part is a contract. What fills it can be replaced without touching the others.
3. **Originals are read-only** and stay with their owners.
4. **Records and human judgments are never re-derived.** Everything else can be rebuilt from them.
5. **Nothing is served without a trace** to its originals, and the trace is recorded by the pipeline, not written by a model.
6. **The person outranks inference, and only the person's own signals make rules.** Everything relevant to the person is kept with its speaker; what others said is served as theirs, never as the person's own (§6).
7. **Content leaves the machine at two points only: extraction and serving.** Extraction follows the model policy of each source (§7). Serving applies the disclosure policy and logs what it sent (§5).

## 11. Roles and what fills them

| Role | Contract | References today |
|---|---|---|
| Capture | §8 | AutoRAG (many local sources, read in place); CocoIndex (source connectors) |
| Consolidation | §7 | CocoIndex (incremental recompute, lineage); AutoRAG (evidence ids owned by the harness, typed judgments); agent-memory research |
| Extraction model | §7, set per source | A frontier model first; local models later |
| Memory | §6 | Agent-memory research (episodic-to-semantic consolidation, validity over time) |
| Serving core | §5 | haema's own |
| Channels | §4 | MCP, host hooks, instruction files, agent skills |
| Search over originals (delegated) | Pointers out, passages back | Any local search the person runs; AutoRAG is one |
| Review surface | §4.6 | **open** |

AutoRAG is where this project started and a few of its files are vendored, but it is one option for the capture and delegated-search roles and a source of patterns for consolidation. Nothing above depends on it. Notes on each reference, and the list still to be reviewed, are in [references.md](references.md).

## 12. Build order (proposal)

The outside-in direction applies to the order of work as well.

1. **Serve claims written by hand.** A small set, delivered through the real channels: push at session start, `get_context`, `explain`. This tests §4 and §5 before any pipeline exists: whether an agent follows a briefing at all, how much fits, what gets ignored.
2. **Close the loop.** The delivery log and `record_feedback`, so a correction can be attributed.
3. **One source end to end.** Coding-agent sessions first: the data is on disk and the first consumer is also the source, so its corrections come back by themselves ([sources/coding-agents.md](sources/coding-agents.md)).
4. **More sources**, one group at a time, each justified by a briefing it would improve.
