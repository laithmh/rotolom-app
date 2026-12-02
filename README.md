<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark-theme.svg">
    <img src="assets/logo-light-theme.svg" alt="rotoLOM logo" width="120">
  </picture>
</p>

<h1 align="center">rotoLOM</h1>

AI rotoscoping for **DaVinci Resolve (Free)**. Click on a person or object, and rotoLOM follows it through
the shot and gives you a clean, colour-correct cut-out, with no green screen. Built for real-world
footage with busy backgrounds.

**[Download the latest version](../../releases/latest)** · [User guide](USER_GUIDE.md) ·
[Report a bug](../../issues/new/choose)

rotoLOM is free to use, for personal and client work. It is a public beta (0.9.x).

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

Then follow the [user guide](USER_GUIDE.md): click, render, check, and bring the cut-out back into Resolve
with **Workspace → Scripts → Bring back from rotoLOM**.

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

This repository holds the releases and the user documentation only; there is no source code here.

Made by Laith MH · laithmhwork@gmail.com
