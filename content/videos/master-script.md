# Camp Claude — Master Filming Script (Chat Track)

*The full free-funnel content as one continuous word-for-word script. Film it straight through, then cut into videos at the `✂️ CUT POINT` markers. All filmed in claude.ai / Chat.*

**Working draft — 2026-06-06**

---

## ⚠️ VERIFY BEFORE FILMING (2026 plan gating — not yet confirmed)

These lines assume things about free vs. paid that change over time. **Confirm before you say them on camera** (or have me check Anthropic's current plans page — say "verify pricing"):

1. **Is Projects free or paid (Pro)?** Historically Projects has been a Pro feature. If so, the "all on a free account" framing needs a caveat at Part 4.
2. **Which Connectors are on free vs. paid?** Availability varies by plan.
3. **Does Cowork / the desktop app require paid?** This is the bridge to the next series — get the gating right.
4. **Artifacts free-tier limits**, if any.

Everywhere one of these is in play, you'll see a 🟡 inline flag.

---

## How to use this doc
- **Read it straight through and film in one sitting.** Pauses are fine — you'll cut later.
- **Plain text = say it.** **[brackets] = screen action / stage direction** (don't read aloud).
- **`✂️ CUT POINT`** = a clean place to end one video and start the next.
- **At each `✂️ CUT POINT`, film the matching 🎯 Your-turn line** from [exercises-and-resources.md](exercises-and-resources.md) — one spoken sentence that closes the video and hands the viewer an exercise. The full exercise + resources go in that video's description.
- **Possible video groupings** (decide in editing): each PART can stand alone, OR group `Projects + Skills` into one video and `Artifacts + Connectors` into one. That's 5 videos instead of 7. Your call after you see the footage.
- **Menu names may differ slightly from your version** — you're live on screen, just navigate to the right place.

## Global setup (once, before you record)
- claude.ai open, signed in, **clean sidebar** (no sensitive chat titles).
- Browser zoomed ~125–150% so text is legible on mobile.
- Notifications off, one screen, webcam light on.
- **Clipboard loaded** with: (a) messy meeting notes, (b) a sample doc to upload to a Project. Stage these so demos are instant.

---
---

# PART 1 — Welcome to Camp Claude  *(the intro)*

**[ON CAMERA]**

If you're like most people, you didn't start with Claude — you came from ChatGPT. So you already know the basic moves. You type a prompt, you ask, you go back and forth. Good news: that skill transfers completely. You already know how to chat.

But here's what nobody told you — chatting is the ground floor. It's the *smallest* thing Claude does.

I'm Brandon Hoff, and this is Camp Claude. In this series I'm going to take you from "I kind of use Claude like Google" to running it like a real workstation. Let me show you the lay of the land. Let me share my screen.

**[SHARE SCREEN — claude.ai]**

So this is claude.ai. Right here is the part you already know — the chat box. You type, it answers. Familiar. Use it just like you're used to.

But let me tell you why Claude is different. Claude isn't *just* Claude Chat. Claude is an entire ecosystem, and there are three levels to it.

The first level is **Chat** — what we're looking at. The conversation. Thinking, drafting, asking. This is Claude as a chatbot.

The second level is **Cowork.** This is where Claude stops just talking and starts *doing* — executing tasks, working with your real files, getting things done on your behalf. Claude as an execution layer.

And the third level is **Code** — where Claude actually *builds* things. Real tools, real software. Claude building products and services.

And that's the whole idea of Camp Claude: you **work your way up.** From Claude as a conversation, to Claude as an execution layer, to Claude that builds things for you. Chat, to Cowork, to Code. Most people get stuck on the ground floor forever. This series is how you climb.

Here's how we'll do it: we master **Claude Chat first.** Everything in this series happens right here in claude.ai. You have to be fluent here before Cowork and Code make any sense — you learn the streets before you drive the race car.

🟡 *[Free vs paid — verify before saying:]* And a quick note on cost. Most of what I'm about to show you, you can start doing on a free account. The paid plans unlock the desktop app and Cowork — the automation level — and that's a later series. For now, everything's right here in Chat.

By the end of this, you won't think of Claude as "that chatbot I use instead of Google." You'll know how to hand it real work. So stick with me — let's get into it.

**✂️ CUT POINT — END VIDEO 1**

---

# PART 2 — Tokens, Turns & Context

Before I show you any of the cool stuff, I have to teach you the single most important thing about working with Claude — and it's the thing almost nobody understands. It's why Claude sometimes seems to get *dumber* the longer you talk to it. Three words: tokens, turns, and context. Stick with me, because once you get this, everything else clicks.

**[SCREEN: a fresh chat]**

So I'm in a fresh chat. When I type something and send it — that's a **prompt.** Claude answers. My message plus Claude's answer — that's one **turn.** Back and forth, back and forth: that's a stack of turns.

Now, Claude doesn't read words the way we do. It reads **tokens.** A token is about three-quarters of a word. A full page of text is around 500 to 750 tokens. And here's the thing — every word you send costs tokens, and every word Claude sends back costs tokens too.

All those tokens pile up in something called the **context window.** Think of it as Claude's short-term memory for this one conversation. Everything you've said, everything it's said, any file you drop in — it all lives in that window. The window is big — a couple hundred thousand words big — but it is *not* infinite.

Here's the part that explains everything. Every single time you send a new message, Claude re-reads the *entire* conversation from the top, so it can remember what you've been talking about. So in a long, sprawling chat, Claude is re-reading the whole thing every turn. Two things happen. One, it gets slower. And two — the big one — it starts to lose the thread. The window fills up with everything you've ever said in that chat, and the important stuff gets crowded out. *That's* the "it's getting dumber" feeling. It's not getting dumber. It's getting overloaded.

So here's the fix, and it's almost too simple: **one topic per chat.** When a conversation starts feeling heavy or slow, don't fight it — start a new chat. Keep each one focused on a single thing. Clean context, sharp Claude. Bloated context, foggy Claude.

And that one idea — keeping things focused — is exactly why the next thing matters so much. Because if the move is lots of small, focused chats… how do you keep track of them all without drowning? Let me show you.

**✂️ CUT POINT — END VIDEO 2**

---

# PART 3 — Browser & Workspace Management

You just learned the move is lots of small, focused chats. Great in theory — but if you've tried it, you know the problem: you end up with a sidebar full of fifty conversations and no idea which is which. So let me show you how I actually manage this. I turn my browser into a Claude command center, and it takes about two minutes.

**[SCREEN: the browser]**

I use a browser called Arc because its sidebar is great for this — but I'll show you in Google Chrome, since that's what most people have, and it works just as well.

First, I make a separate browser **profile** just for Claude. **[SCREEN: create profile]** Keeps my Claude work clean and away from my personal browsing. Then I turn on the **bookmarks bar.** **[SCREEN: show bookmarks bar]** That'll matter in a second.

Now here's the core move. Instead of living inside Claude's sidebar, clicking in and out of chats, I open each conversation in its own **browser tab.** **[SCREEN: open 2–3 chats in separate tabs]** One tab, one conversation, one topic. My tabs *become* my channels. This one's research. This one's writing. This one's planning.

The ones I come back to every day, I bookmark. **[SCREEN: bookmark a chat to the bar]** Now they're one click away, forever — no more digging.

And here's where it gets powerful. I can pull two of these side by side. **[SCREEN: split into side-by-side windows]** Now I'm running two conversations at once — this one researching while this one drafts — and I never lose my place in either.

One rule makes this work: **keep your topics separated.** Research stays in the research tab. Don't dump five unrelated things into one chat — remember Part 2, that's how you overload the context and Claude gets foggy. Separate tabs aren't just tidy. They keep every conversation sharp.

So that's your workspace: tabs are channels, bookmarks are your go-tos, split-screen runs two at once. But notice — all of that is happening in your *browser.* The next level is organizing inside Claude itself. That's Projects.

**✂️ CUT POINT — END VIDEO 3**

---

# PART 4 — Projects

🟡 *[Verify before filming: Projects may require a paid plan. If so, add: "Heads up — Projects is a paid feature, so if you're on free, this is the first thing worth upgrading for."]*

Tabs organize your screen. **Projects** organize Claude's brain. This is where Claude gets a memory and a set of standing instructions for one specific goal — so you stop re-explaining yourself in every chat.

**[SCREEN: create a Project]**

Let me make one. I'll go to Projects, create a new one, and call it "Q3 Marketing." A Project is just a container tied to one goal. Every chat I start inside it stays inside it — so instead of fifty loose conversations, everything about this goal lives in one place. This is the cure for the chat sprawl we just talked about.

Now here's what makes Projects special — two things. First, I can give the Project **knowledge.** **[SCREEN: add files / paste text]** I can upload files — a PDF, a doc, a spreadsheet — or paste in text, like my brand guidelines. Whatever I put here, Claude remembers across *every* chat in this Project. I load it once and never paste it again. That's Claude's memory.

Second, I can give the Project **instructions** — telling Claude how to behave in here. And I use a simple recipe so I never forget a piece. I call it **CRAFT.** Five letters:

- **C** — Context: what we're working on. *"I run marketing for a small consulting firm."*
- **R** — Role: who Claude should be. *"You're my senior marketing strategist."*
- **A** — Action: the job. *"Help me draft and repurpose content."*
- **F** — Format: what the output looks like. *"Punchy, under 150 words, hook first."*
- **T** — Tone: the voice. *"Confident, plain-spoken, no corporate fluff."*

Context, Role, Action, Format, Tone. **[SCREEN: type these into instructions]** Fill those five in, and Claude stops guessing — it shows up already knowing who it is and how you like things.

And the payoff ties right back to Part 2: a Project keeps your context *scoped.* Claude only pulls in this Project's files — not your whole life — so it stays fast and sharp.

So now you've got organized chats, with memory and standing instructions. Natural next question: what if I want to reuse those instructions *everywhere,* not just in one Project? That's a Skill.

**✂️ CUT POINT — END VIDEO 4** *(or keep rolling — Projects + Skills can be one video)*

---

# PART 5 — Skills

In Projects, you wrote instructions for one goal. A **Skill** takes that idea and makes it portable — reusable everywhere, not locked to one Project. This is what turns Claude from a generic chatbot into *your* Claude.

Simplest way to think about it: a skill is an **instruction manual** Claude reads *before* it does a task. Not code — plain English. *"When I ask you to draft a follow-up email, do these four things, in this order, check these three things, use this tone."* It's the page in your team's handbook that says "here's how we do this here." Or even simpler — a skill is a really good, reusable prompt you save once.

**[SCREEN: Settings → find Skills]**

Let me show you where they live. I go into Settings and find Skills. You'll see skills you've added — and you can browse ones Anthropic already built for you. You don't start from a blank page.

And there's a special one I love — **Skill Creator.** **[SCREEN: open Skill Creator]** It's a skill whose whole job is to help you *build* skills. Very meta, very useful. Let me use it to turn something I do all the time into a skill. **[SCREEN: create a skill, e.g. "draft a client follow-up the way I like it"]** I name it, describe when Claude should reach for it, and write out the steps.

This is where it gets personal. Your skills encode *your* process — your report format, your review checklist, your follow-up rules. A real estate agent's skills look nothing like an accountant's. That's the point — you teach Claude your way of working once, and never re-explain it again.

Here's your signal to make one: any time you catch yourself typing the same instructions for the third time, stop, and turn it into a skill.

So that's how you shape Claude's *behavior.* Now let me show you what Claude can actually *make* for you — Artifacts.

**✂️ CUT POINT — END VIDEO 5**

---

# PART 6 — Artifacts

Up to now, Claude's been answering you inside the chat. But for anything substantial — a document, a plan, a spreadsheet, even a little app — Claude doesn't bury it in the conversation. It opens an **Artifact.**

**[SCREEN: type a prompt that triggers an artifact]**

Watch. I'll ask: *"Write me a one-page welcome packet for new clients."* **[send]** See what happened? A panel opened on the right. That's the Artifact. The chat stays on the left, and the actual *thing* Claude made lives over here on the right, where I can read it properly.

And here's why it's great — it's *live.* I don't start over to change it. I just say: *"Make it warmer, and add a section about our onboarding call."* **[send]** Watch — it updates the document right in place. I can keep iterating like this — tweak the wording, change the structure — and the document just keeps improving, version by version.

When it's ready, I can copy it, download it, or share it. **[SCREEN: show copy / download / share]** It's a finished deliverable — not a wall of chat I have to clean up.

Artifacts work for all kinds of things — a document, a table, a checklist, a chart, even a simple working app or web page. Rule of thumb: if Claude makes something you'd want to *use* outside the chat, it'll usually put it in an Artifact. This is Claude as something that *produces* — not just something that talks.

So now Claude can shape its behavior with Skills and produce real deliverables with Artifacts. One more piece — connecting Claude to the tools you already use. That's Connectors.

**✂️ CUT POINT — END VIDEO 6** *(or keep rolling — Artifacts + Connectors can be one video)*

---

# PART 7 — Connectors

🟡 *[Verify before filming: which connectors are free vs paid.]*

Everything so far, Claude's been working on its own — what you type, what you upload. **Connectors** change that. A connector is a bridge from Claude to the apps you already use — your email, your calendar, your files, your notes.

Think of it like this: a **skill** gives Claude *know-how.* A **connector** gives Claude *access.* Two different things. A skill teaches Claude how you like your emails written. A connector lets Claude actually *see your inbox* and send one.

**[SCREEN: open Connectors settings]**

Let me show you. Here's where you add them. I'll connect my calendar. **[SCREEN: connect Google Calendar, grant permission]** Now watch what changes. I'll ask: *"What meetings do I have tomorrow?"* **[send]** And there it is — it's not guessing, it's reading my actual calendar.

There are four that matter for almost everyone — I call them your core channels: **communication** (email and chat), **schedule** (calendar), **storage** (files), and **knowledge** (your notes or wiki). Connect those four, and Claude can see what's coming in, what's planned, what you've made, and how you work. That's when it stops being a clever assistant and becomes *your* assistant.

One thing to know — connectors are powerful, so they always ask permission, and you stay in control of what Claude can see and do. We go deep on doing this safely in the full program.

**[SERIES CLOSE — on camera or VO]**

So let's zoom out. Look at everything you can now do, all inside Claude Chat. You understand how Claude thinks — tokens, turns, context. You've organized your workspace. You've got Projects with memory and instructions. Skills that teach Claude your way. Artifacts that turn Claude into something that builds. And Connectors that plug it into your real tools.

That is *fluency* in Claude Chat. And that was the whole goal — because this is the doorway. Remember the three levels: Chat, Cowork, Code. You've mastered the ground floor.

🟡 *[Free vs paid / Cowork bridge — verify gating:]* The next level — Cowork, where Claude executes tasks and works on your real files — lives in the Claude desktop app, and that's where a paid plan comes in. That's where we're headed next.

So if you're ready to stop using Claude like a search box and start using it like a coworker — that's exactly what Camp Claude is. Come build it with me. I'll see you in the next one.

**✂️ END OF MASTER SCRIPT**

---

## Editing notes (after you film)
- **Natural cut points** are marked `✂️`. Seven parts = up to seven videos.
- **Tighter option (5 videos):** Intro · Tokens · Workspace · **Projects+Skills** · **Artifacts+Connectors**.
- **Best social clips** to pull: "chatting is the ground floor — it's the smallest thing Claude does" (Part 1), "it's not getting dumber, it's getting overloaded" (Part 2), "your tabs are your channels" (Part 3), "a skill is a connector's know-how / a connector is access" (Part 7).
- **Each PART opens with a callback and ends with a tease** — so they work as standalone videos *and* as one continuous film.
