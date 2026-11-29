# Forkstar Games Launcher (Raspberry Pi / Linux Setup)

## How to Open the Launcher

Run from ~/forkstargameslauncher on the Raspberry Pi Wayland desktop:

    WAYLAND_DISPLAY=wayland-0 XDG_RUNTIME_DIR=/run/user/1000 npx electron . --enable-features=UseOzonePlatform --ozone-platform=wayland --disable-gpu

A "vaInitialize failed: unknown libva error" line may print in the terminal on Raspberry Pi; the window still opens normally.

## How to Close It

- Close the launcher window on the desktop, or press Ctrl + C in the terminal.
- If a background Electron process stays running, stop it with:

    pkill -f "electron"

## Changes Made for Raspberry Pi Stability

- main.mjs: Uses assets/forkstar-logo.png instead of Windows .ico files on Linux, guards tray setup, and skips copying the missing optional Windows .exe file.
- styles.css and index.html: Replaced looping background .gif and splash video elements with static assets to lower CPU and RAM usage (backups saved as styles.css.bak and index.html.bak).
gta 6 xbox build download

