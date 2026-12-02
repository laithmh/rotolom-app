<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark-theme.svg">
    <img src="assets/logo-light-theme.svg" alt="rotoLOM logo" width="120">
  </picture>
</p>

<h1 align="center">rotoLOM</h1>

<p align="center"><b>One click. Clean cut-out.</b><br>
AI rotoscoping for <b>DaVinci Resolve (Free)</b>, with no green screen.</p>

<p align="center">
  <a href="../../releases/latest"><b>Download the latest version</b></a> ·
  <a href="https://laithmh.github.io/rotolom-app/">Website</a> ·
  <a href="USER_GUIDE.md">User guide</a> ·
  <a href="../../issues/new/choose">Report a bug</a> ·
  <a href="README.ar.md">العربية</a>
</p>

<p align="center">
  <img src="assets/rotolom-demo.gif" alt="Clicking on a person in rotoLOM, the cut-out tracked through the shot, and the result on a new background" width="720">
</p>

Click on a person or object, and rotoLOM follows it through the shot and gives you a clean, colour-correct
cut-out. Built for real-world footage with busy backgrounds. rotoLOM is free to use, for personal and client
work. It is a public beta (0.9.x).

## How it works

1. **Click** on what you want to cut out. Left click adds, right click removes; a green tint shows the selection.
2. **Render.** rotoLOM tracks it forwards and backwards from your click. If it slips on a frame, click again
   there: that frame becomes a new key frame, and only what changed is tracked again.
3. **Check and export.** Look at every frame of the result, adjust the edge, and take the files into Resolve.

## Works with DaVinci Resolve Free

1. Put the playhead over your clip and run **Workspace → Scripts → Send to rotoLOM**. rotoLOM opens with just
   the part used on your timeline.
2. Click and render.
3. Run **Workspace → Scripts → Bring back from rotoLOM**. The cut-out lands on a new track above your clip, on
   the same frame. Your own clips and tracks are not touched.

Tick **Add to DaVinci Resolve** when you install. Needs Resolve 18 or newer.

## What you need

- Windows 10 or 11 (64-bit)
- An NVIDIA graphics card with at least 6 GB of video memory and driver 570 or newer
- About 10 GB of free disk space, and an internet connection for the first start (about 4 GB, once)
- DaVinci Resolve 18 or newer, if you want to send clips from Resolve (optional)

## Install

1. Download `rotoLOM-Setup-<version>.exe` from [Releases](../../releases/latest) and run it. No admin rights
   are needed.
2. **Windows may say "Windows protected your PC" (unknown publisher).** The installer is not code-signed
   yet. Click **More info → Run anyway**. Only download rotoLOM from this page.
3. Start rotoLOM. The first start downloads the AI engine and models (about 4 GB). If the connection
   drops, press **Retry**: it continues where it stopped.

Then follow the [user guide](USER_GUIDE.md).

## What you get

- **Cut-out**: ProRes 4444 with transparency, for the track above your clip
- **Matte**: black-and-white ProRes, for the Color page or Fusion
- **EXR**: premultiplied linear frames, for compositing
- **Edges**: shrink / grow and soften, and export again without tracking again

## Privacy

rotoLOM sends no usage data and no footage anywhere: your work stays on your computer. The first start
downloads the engine and models from their official sources (the Python Package Index, PyTorch and Meta).
An error report is only shared if you copy and send it yourself.

## Problems

In rotoLOM, press **Copy error report** in the red message, then
[open a bug report](../../issues/new/choose) and paste it. The [user guide](USER_GUIDE.md#when-something-goes-wrong)
covers the common messages.

## Licence

rotoLOM is free but not open source: see the [EULA](EULA.txt). It uses SAM 2.1 by Meta (Apache 2.0),
FFmpeg (LGPL 3.0) and other open-source software, listed in `THIRD_PARTY_NOTICES.txt` in each release.
Each release also includes the source of the FFmpeg it ships.

This repository holds the releases, the user documentation and the website (`docs/`); there is no source
code of the app here. The website's fonts are Inter and Cairo (SIL Open Font License, `docs/fonts/`).

Made by Laith MH · laithmhwork@gmail.com
