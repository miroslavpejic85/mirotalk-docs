---
title: MiroTalk LK Live Captions
description: Add live captions, translated into everyone's language, and an AI meeting summary to MiroTalk LK meetings with a LiveKit Agents worker using self-hosted Whisper, OpenAI, or Deepgram, and any OpenAI-compatible LLM.
---

# MiroTalk LK live captions

Live captions are optional and use a [LiveKit Agents](https://docs.livekit.io/agents/) worker ([`agent/`](https://github.com/miroslavpejic85/mirotalk-lk/blob/main/agent/main.py), Python). It joins a meeting, transcribes everyone's microphone and sends the text to the browsers, which show it over the video with the speaker's name.

- The host or a co-host turns captions on with the **Captions** (CC) button. The app dispatches the agent to that meeting only, so nothing is transcribed until someone asks for it. Everyone is told that captions are on and that anyone in the meeting can download a transcript (also people who join later), and the button appears for them too.
- Anyone can **hide or show** captions for themselves with the button (remembered in the browser). The host's button also offers **Turn off for everyone**, which asks the agent to stop (with the [AI meeting summary](#ai-meeting-summary) on, it posts the summary in the chat first). The agent also leaves once everyone else has left.
- Finished lines are also read out by screen readers (a polite live region), without the partial text.
- During the meeting, choose **More → Download transcript** to save a UTF-8 text file with speaker names and finished lines. The action appears after your browser receives its first finished line. Your transcript starts when you join, includes lines received while you hide captions, and stays available if the host turns captions off. Download it before leaving the meeting.
- The agent isn't a person: it gets no video tile and doesn't appear in the People panel, the participant count or the chat recipients. Captions are only accepted from the agent (participants can't set the attribute that identifies it).
- Captions aren't offered in an [end-to-end encrypted](host-controls.md#end-to-end-encryption-optional) meeting: the agent couldn't decrypt anyone's microphone.
- MiroTalk keeps the transcript in browser memory and clears it when you leave. Downloaded files remain on the device where they were saved. Audio goes to the speech-to-text service you choose, so with a cloud provider let participants know where consent is required.
- With the [`transcript.ready` webhook](webhooks.md) turned on, the agent also sends the transcript (and the AI summary) to your webhook URLs when captions end.

**Speech-to-text** – set `STT_PROVIDER`:

| `STT_PROVIDER`      | Runs on                                                                                                                                                                         | Captions appear                                                                                                   |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `whisper` (default) | **Self-hosted Whisper**: the bundled [Speaches](https://speaches.ai) server (`--profile whisper`), or any OpenAI-compatible `/v1/audio/transcriptions` server in `STT_BASE_URL` | while you talk: the sentence being spoken is transcribed again every `WHISPER_INTERIM_S` (2 s) and once you pause |
| `openai`            | OpenAI realtime transcription (`gpt-4o-mini-transcribe`), needs `STT_API_KEY`                                                                                                   | streaming, word by word                                                                                           |
| `deepgram`          | Deepgram (`nova-3`), needs `STT_API_KEY`                                                                                                                                        | streaming, word by word                                                                                           |

The `whisper` provider also works with hosted Whisper APIs, e.g. Groq: `STT_BASE_URL=https://api.groq.com/openai/v1`, `STT_MODEL=whisper-large-v3-turbo`, `STT_API_KEY=gsk_...`. `STT_LANGUAGE` sets the spoken language (`en`, `de`, `it`...), or `auto` to detect it.

**Local development**

```bash
# instead of `npm run livekit:dev` (starts LiveKit + the captions agent + self-hosted Whisper)
npm run captions:dev
# .env: CAPTIONS_ENABLED=true
npm run dev
```

The first start downloads the Whisper model (`Systran/faster-whisper-small`, ~0.5 GB). To use a cloud provider instead, set `STT_PROVIDER` and `STT_API_KEY` in `.env` (the Whisper containers can then be skipped). You can also run the agent without Docker: `cd agent && python -m venv .venv && .venv/bin/pip install -r requirements.txt && STT_BASE_URL=http://localhost:8000/v1 .venv/bin/python main.py dev` (it reads the app's `.env`).

To try the [AI meeting summary](#ai-meeting-summary), also set `SUMMARY_ENABLED=true` and an LLM in `.env` (e.g. `LLM_API_KEY=sk-...` for OpenAI, or a local Ollama: `LLM_BASE_URL=http://host.docker.internal:11434/v1`, `LLM_MODEL=llama3.1`), then restart `npm run captions:dev`. Talk for half a minute with captions on and turn them off: the summary appears in the chat. For the `transcript.ready` webhook, add `WEBHOOK_URLS=<your test URL>` and `WEBHOOK_EVENTS=room.ended,transcript.ready`; in Docker the agent reaches the app on the host by itself, and an agent run without Docker needs `APP_URL=http://localhost:3030`.

If captions don't appear and the agent logs `speech-to-text failed ... Request timed out`, Whisper is too slow for the machine (common on older laptops, where Docker makes it slower still): set a smaller model such as `STT_MODEL=Systran/faster-whisper-base` (or `-tiny`) and/or `WHISPER_INTERIM_S=0`, then restart `npm run captions:dev`. Also keep only one browser tab's microphone on while testing: every participant is transcribed separately.

**Production** – set `CAPTIONS_ENABLED=true` and start the captions profile, with self-hosted Whisper:

```bash
docker compose --profile captions --profile whisper up -d --build
```

or with a cloud provider (`STT_PROVIDER=openai` or `deepgram` and `STT_API_KEY` in `.env`):

```bash
docker compose --profile captions up -d --build
```

Whisper on a CPU works with small models: the default `Systran/faster-whisper-small` needs ~1 GB RAM and transcribes a few seconds of speech in about 1-3 s with 2 vCPUs, which is fine for a meeting or two with a few people talking. The whisper container is capped at `WHISPER_CPUS` (default `2`) so transcription can't starve live calls. For larger models (e.g. `Systran/faster-whisper-large-v3`), more meetings or faster captions, use an NVIDIA GPU (`WHISPER_IMAGE=ghcr.io/speaches-ai/speaches:0.8.3-cuda` and give the container the GPU) or point `STT_BASE_URL` at a Whisper server on another machine. Set `WHISPER_INTERIM_S=0` to transcribe each sentence only once (lines then appear when the speaker pauses), which roughly halves the load.

## AI meeting summary

Optional: when a host turns captions off, the agent sends what was said while they were on to an **OpenAI-compatible LLM** (OpenAI, Groq, or self-hosted with [Ollama](https://ollama.com) or vLLM) and posts a short summary with **action items** in the chat, written in the language of the meeting. It shows as **AI summary**, also when the host turned the chat off. Everyone is told when captions turn on that the meeting will be summarized, and when they turn off that the summary is on its way.

```bash
# .env (read by the captions agent)
SUMMARY_ENABLED=true
LLM_MODEL=gpt-4o-mini             # OpenAI, with LLM_API_KEY=sk-...
# LLM_BASE_URL=http://ollama:11434/v1  LLM_MODEL=llama3.1   # a self-hosted Ollama (no key needed)
# LLM_BASE_URL=https://api.groq.com/openai/v1  LLM_MODEL=llama-3.3-70b-versatile  LLM_API_KEY=gsk_...
```

- Meetings with fewer than about 25 spoken words aren't summarized.
- When the meeting ends with captions still on (everyone left, or the host ended it), there's nobody left to read the chat: the summary then only goes to the [`transcript.ready` webhook](webhooks.md), and isn't written at all if that webhook is off.
- Long meetings: the LLM gets at most `SUMMARY_MAX_CHARS` of the transcript (32,000 by default, about 8,000 tokens); a longer one keeps its start and end. Ollama's default context is small: raise it (e.g. `OLLAMA_CONTEXT_LENGTH=16384`) or lower `SUMMARY_MAX_CHARS`.
- A slow LLM (a large model on a CPU) can take a minute: `SUMMARY_TIMEOUT_S` (default `120`) is how long the agent waits. The summary is posted when it's ready; turning captions back on meanwhile starts a new agent.
- The transcript goes to the LLM you choose, so with a cloud LLM let participants know where consent is required.

## Translated captions

Optional: everyone reads captions in **their own UI language** (the one picked in the language menu, or their browser's). Each browser tells the agent its language; the agent translates every finished line once per language in use, through the same OpenAI-compatible LLM as the [AI meeting summary](#ai-meeting-summary) (`LLM_*`), and sends each translation only to the people reading that language. It replaces the original line a moment later.

```bash
# .env (read by the captions agent)
TRANSLATION_ENABLED=true
LLM_MODEL=gpt-4o-mini             # or any OpenAI-compatible LLM, as for the summary
```

- People who read the language that was spoken get no translation. With `STT_LANGUAGE=auto` the agent uses the language the speech-to-text service detected, when it reports one; otherwise every line is translated, and the LLM leaves lines already in the reader's language as they are.
- Lines still being spoken stay in the language spoken: only finished lines are translated. The downloaded transcript, the summary and the `transcript.ready` webhook keep what was said.
- Each finished line costs one LLM request per language in use (other than the one spoken), at most 8 at a time. A small, fast model is enough; `TRANSLATION_TIMEOUT_S` (default `15`) is how long the agent waits for one. A line whose translation fails or comes too late stays in the original.
- What's said goes to the LLM you choose, so with a cloud LLM let participants know where consent is required.

