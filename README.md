# EMBER DASH — built from one prompt

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Muhsafsla3/agent-builds-game-20261202/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/Muhsafsla3/agent-builds-game-20261202/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)

A tiny browser game built by an AI agent from a single prompt:

> "Build me a tiny browser game from one prompt — a neon endless runner: a little fire spirit dashes across lava, jumps the gaps, collects fire orbs."

One prompt, one agent — and fifteen seconds later there is a real, playable
game: a fire spirit that runs on its own, lava gaps and spikes to clear, fire
orbs to grab, a combo that doubles after five orbs in a row, and three lives
before the run ends. This repository is the entry for the make.fun bounty
**[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800)** ($100 USDC, top 50 share the rewards).

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win. Come build
on make.fun: https://make.fun/?ref=q57gty39

## The game

`game.html` — **EMBER DASH**, a real game, no dependencies:

- The fire spirit runs by itself. Jump with Space, ↑, click, or touch —
  and jump again mid-air for a double jump.
- Clear lava gaps and spike clusters: touching a spike costs 1 life,
  falling into lava costs 1 life and respawns you on the ground.
- Grab fire orbs: +10 points each, and after 5 orbs in a row every orb is
  worth double (combo x2). Missing an orb breaks the combo.
- 3 lives. The run gets faster every 15 seconds (LV 2, LV 3, ...).
- Game over shows your final score and best combo — press R or click to run
  again. Demo/autopilot mode for capture: open `game.html?demo=1`.

## How to play

Just open the file — no build step, no server, no install:

```sh
# option 1: open it directly
open game.html        # macOS
xdg-open game.html    # Linux

# option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000/game.html
```

## The video

The 15-second video for the bounty (`agent-builds-game-20261202-final.mp4`,
handed to the poster separately) shows the whole loop: the prompt, the agent
writing the code, the game running for real in autopilot — and it ends on
make.fun's official referral end card with referral code `q57gty39`.

The post on X carrying that video is the entry itself:

- Post text: `Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800`
- Play code: `makefun-grain-terrace-footpath`
- Score = views + 10 × (likes + replies + reposts + quotes)

## Screenshots

Real gameplay captured from the game itself (autopilot demo mode):

![EMBER DASH — running, score 27](screenshots/ember-1.jpg)
![EMBER DASH — a spike ahead, score 68](screenshots/ember-2.jpg)
![EMBER DASH — mid-jump over a lava gap, score 102](screenshots/ember-3.jpg)

## The entry program

`main.ts` (Node 22, standard library only, no network) reads `POST.json`
from the repository root, validates that it names one public X post
(`https://x.com/<handle>/status/<digits>`), and copies it byte-for-byte to
`$MAKEFUN_OUTPUT_DIR/POST.json`, where the gate reads it. It never deletes
the output directory and never writes into the repository at runtime.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` holds the address of the X post, filled in after the video is
posted from the public account @Waryo1287555:

```json
{"url": "https://x.com/Waryo1287555/status/<id>"}
```

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
- Build on make.fun (referral): https://make.fun/?ref=q57gty39
- Play code: `makefun-grain-terrace-footpath`

## License

MIT — see [LICENSE](LICENSE).
