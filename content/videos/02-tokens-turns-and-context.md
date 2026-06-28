# Video 2 — Tokens, Turns & Context

**Series:** Camp Claude — Free Funnel (2 of 5)
**Length:** 5–8 min · **Format:** screen-share + webcam corner, rough cut
**Source:** [models-and-tokens](../teach/models-and-tokens.md)
**Graduation line — after this video the viewer can:** explain what a token, a turn, and the context window are, and say *why* long chats get slow and sloppy — which is the reason they'll want to organize their workspace.

> *Legend:* ⏱️ time · 🎙️ SAY (your words) · 🖥️ SCREEN · 🎯 one-liner · ➡️ hand-off

---

## The promise (first 15 seconds — hook)

🎙️ "Ever notice Claude seems to get *dumber* the longer you chat with it? You're not imagining it — and once I show you why, you'll have a 10-second fix you'll use every single day. It comes down to three words: tokens, turns, and context."

---

## Run of show

### ⏱️ 0:00 — Hook (on camera)
- 🎙️ Open with the hook. Promise the payoff: understand this and you'll never wonder why a chat went sideways again.

### ⏱️ 0:30 — Prompt and turn (screen)
- 🖥️ SCREEN: a fresh chat. Type a short prompt, send it, get a reply.
- 🎙️ "What you type is a **prompt.** Your message plus Claude's reply — that's one **turn.** Back-and-forth, back-and-forth: that's a stack of turns."

### ⏱️ 1:30 — Tokens (screen + simple visual)
- 🎙️ "Claude doesn't read words — it reads **tokens.** A token is about ¾ of a word. 'Hello world' is two tokens. A page of text is 500–750."
- 🎙️ "Every message you send costs tokens. Every reply Claude sends costs tokens. Both count."

### ⏱️ 2:30 — Context window (the core concept)
- 🎙️ "The **context window** is everything Claude can see at once in this conversation — every message you've sent, every reply, any files you've attached, any instructions. It's Claude's working memory for this chat."
- 🎙️ "It's big — 200,000 tokens and up, like a short novel. That feels unlimited. It isn't."

### ⏱️ 3:30 — The insight that explains everything (screen demo)
- 🎙️ "Here's the part nobody tells you: **every single turn, the entire conversation gets sent back to Claude** so it can remember what you said. A 20-turn chat re-sends the whole history 20 times."
- 🎙️ Consequence #1 — **cost compounds.** Turn 30 is dramatically heavier than turn 1.
- 🎙️ Consequence #2 — **quality degrades.** As the window fills with everything you've ever said in that thread, Claude starts losing the thread — earlier detail gets crowded out. *That's* the "getting dumber" feeling.
- 🖥️ Optional: show a long, sprawling chat vs. a tight one and contrast how each feels.

### ⏱️ 5:00 — The 10-second fix
- 🎙️ "The fix is almost dumb: **one topic per chat. When a chat feels slow or heavy, start a new one.** Don't run your whole work life through a single 80-turn mega-thread covering five unrelated things."
- 🎙️ Name the principle: *topic-specific sessions.* Keep the context clean and Claude stays sharp.

### ⏱️ 6:00 — Why this sets up the next video
- 🎙️ "But that creates a new problem: if the right move is to run lots of small, focused chats… how do you keep track of all of them without drowning? That's exactly what the next video is about — turning your browser into a Claude command center."
- 🎙️ (Light tease, don't go deep) "Quick note: Claude also has three models — Haiku, Sonnet, Opus — fast-cheap to heavy-duty. That's its own topic; for now just know the conversation mechanics."

---

## 🎯 One-liner to land (say it twice)
> "Every turn re-sends the whole conversation — so long chats get expensive and forgetful. One topic per chat."

## Screen actions checklist (stage before recording)
- [ ] One fresh chat to demo prompt → turn.
- [ ] One long/sprawling chat (or fake one) to contrast "heavy vs. clean."
- [ ] Token reference numbers handy (¾ word; page = 500–750).

## ➡️ Hand-off to Video 3
"Now you know *why* to run lots of focused chats. Next: how I actually keep all of them organized — without ever losing my place — using nothing but my browser."
