# rotoLOM user guide

rotoLOM cuts people and objects out of your footage with AI. You click on what you want, and rotoLOM
follows it through the shot and gives you a clean cut-out for DaVinci Resolve. It works in Resolve
**Free** and needs no green screen.

## What you need

- Windows 10 or 11 (64-bit)
- An NVIDIA graphics card with at least 6 GB of video memory (tested with an RTX 3070, 8 GB) and a current
  NVIDIA driver (version 570 or newer)
- About 10 GB of free disk space
- An internet connection for the first start (about 4 GB is downloaded once)
- DaVinci Resolve 18 or newer, if you want to send clips from Resolve (optional)

## Install

1. Run `rotoLOM-Setup.exe`. Windows may warn that the publisher is unknown: click **More info → Run
   anyway**.
2. Tick **Add to DaVinci Resolve** if you use Resolve.
3. Start rotoLOM. The first time, it downloads its AI engine and the SAM 2.1 models (about 4 GB). If your
   connection drops, press **Retry**: it continues where it stopped.

## Your first cut-out

1. **Open a clip.** Drop it on the window, or click **Choose video**. The original camera file gives the
   best result.
2. **Click on what you want to cut out.** A green tint shows the selection.
   - Left click adds, right click removes.
   - Click again to add a missed part (an arm, hair).
3. **Render.** rotoLOM follows the object through the shot, forwards and backwards from your click.
4. **Check the result.** Switch between **Original**, **Cut-out** and **Matte** above the picture.
   - Zoom with the mouse wheel to look at the edges.
   - Scrub through the shot.
5. **Fix a frame that went wrong.** Go to that frame and click on the object again: it becomes a new
   key frame. Render again, and only what changed is tracked again.

## Edges

- **Shrink / grow** moves the edge in or out by whole pixels. Shrink a little if you see a thin outline
  of the background.
- **Soften** makes the edge softer.
- You see the change in the Cut-out and Matte views when you let go of the slider. **Export again**
  writes the files with the new edges in seconds, without tracking again.

## What you get

The files go into a `<clip name>_rotolom` folder next to your clip, or in the folder you chose under
**Save to**.

| File | Use it for |
|---|---|
| **Cut-out** (`_cutout.mov`, ProRes 4444 with transparency) | Put it on a track above your clip in Resolve. |
| **Matte** (`_matte.mov`, black and white) | Color page: connect it to a node's key input. |
| **EXR sequence** | Compositing (Fusion, Nuke, After Effects). |

## With DaVinci Resolve

1. Put the playhead over a clip on your timeline.
2. **Workspace → Scripts → Send to rotoLOM**. rotoLOM opens that clip, limited to the part you use on
   the timeline.
3. Click, render, check.
4. Back in Resolve: **Workspace → Scripts → Bring back from rotoLOM**. The cut-out lands on a new track
   above your clip, on exactly the same frame.

The clip and the timeline must have the same frame rate (no speed change on the clip).

## Keyboard

Press **?** or **F1** in rotoLOM for all shortcuts. The most used:

| Key | Does |
|---|---|
| Ctrl+O | Open a clip |
| ← / → | Previous / next frame (Shift: 10 frames) |
| Z, Ctrl+Z / Ctrl+Y | Undo / redo |
| 1 / 2 / 3 | Original / Cut-out / Matte |
| Enter | Render |
| Esc | Stop the render |

## When something goes wrong

- **"No NVIDIA GPU was found" or "driver too old":** update the driver from nvidia.com, then press
  Retry.
- **"The GPU ran out of memory":** close games, Resolve's playback and browsers playing video, then try
  again. For 4K, render a shorter part.
- **"Windows denied access" or "The disk is full":** choose another folder under **Save to**, or free
  some space.
- **Anything else:** press **Copy error report** in the message and send it to us. It contains the
  error and the last lines of rotoLOM's log, no files from your PC. The logs are in
  `%LOCALAPPDATA%\rotoLOM\logs` (ⓘ → Log files).

## Uninstall

*Windows Settings → Apps → rotoLOM → Uninstall*. This removes the downloaded engine (about 5 GB) and the
Resolve scripts too. Your rendered files stay where they are.

## Licences

rotoLOM is free to use, for personal and client work. It uses SAM 2.1 by Meta (Apache 2.0) and other
open-source software. The full list is under ⓘ → Licences and in `THIRD_PARTY_NOTICES.txt` in the rotoLOM
folder.
