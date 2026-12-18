# GT4 Dash - APK releases

**Language:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site with automatic language detection: https://renatotuller.github.io/gt4dash-releases/

**Alternative Android dashboard** for the **iSinwheel GT4 Dual** electric scooter.

> This repository hosts **APK installers only** and usage docs.  
> It does **not** include the application source code.

| | |
|---|---|
| **Scooter manufacturer** | [iSinwheel](https://www.isinwheel.com/) |
| **Compatible model** | **GT4 Dual** (typical BLE name: `GT4DUAL`) |
| **Official app** | *isinwheel club* (`com.suwl.wheel`) |
| **This app** | **GT4 Dash** (`dev.gt4dash`) - **unofficial / independent** alternative, not affiliated with the manufacturer |
| **Platform** | Android 12+ (API 31+), portrait |
| **Price** | Free |

GT4 Dash does **not** replace every factory feature of the official app, does **not** modify firmware, and is **not** an iSinwheel product. Use at your own risk. Close the official app while using GT4 Dash (both compete for the same Bluetooth connection).

---

## Download

Get the latest APK from **[Releases](https://github.com/renatotuller/gt4dash-releases/releases/latest)**.

### Promo videos

- **Portuguese (Brazil):** [YouTube](https://www.youtube.com/watch?v=U1q97cLfSyc)
- **English:** [YouTube](https://www.youtube.com/watch?v=qX-Cspuhax8)

### Installation (Android)

1. Allow **Install unknown apps** / enable the file manager (or Chrome) as a source.
2. Open the downloaded `.apk` and install.
3. Grant Bluetooth and location (required by Android for BLE/GPS).
4. Turn on Bluetooth and location; keep the **official app closed**.

---

## Screenshots

<p align="center">
  <img src="screenshots/01-main.png" width="220" alt="Main dashboard" />
  <img src="screenshots/02-language.png" width="220" alt="Language" />
  <img src="screenshots/03-advanced.png" width="220" alt="Advanced" />
</p>
<p align="center">
  <img src="screenshots/04-history.png" width="220" alt="History" />
  <img src="screenshots/05-replay.png" width="220" alt="Replay" />
  <img src="screenshots/06-telemetry.png" width="220" alt="Telemetry" />
</p>
<p align="center">
  <img src="screenshots/07-help.png" width="220" alt="Help" />
  <img src="screenshots/08-manual.png" width="220" alt="Manual" />
</p>

| Screen | Content |
|------|----------|
| Main dashboard | Scooter + GPS speed, battery, power, gear, tilt, control chips |
| Language | Português, English, Español, Français, 中文 |
| Advanced | Automations (hill, descent, display, headlight), energy recovery, zero start, distance lock, speed limit |
| History | Connections and rides hub |
| Replay | Map + speed curve + summary |
| Telemetry | Received frames, security, inspector |
| Help / Manual | Guidance and step-by-step chapters |

---

## Features

### Connection and live panel

- **Bluetooth Low Energy** connection to the GT4 Dual scooter
- Scooter speed, GPS speed, battery, power (color zones), gear, motor and battery temperature
- Tilt (pitch / roll) and altitude, with per-axis **calibration**
- BLE status with signal quality and a shortcut to the official app when needed

### Live regeneration

When regenerative braking returns energy to the battery:

- Three green circular arrows on the **speedometer** (counter-clockwise, semi-transparent)
- Power card becomes **↻ REGENERATING** in green, with negative watts (e.g. −350 W)
- Shows when you release the throttle / brake with recovery on

**Energy recovery** levels (Advanced screen, while stopped only):

| Level | Effect |
|------|--------|
| Adaptive | Minimum (least aggressive) |
| Weak | Light recovery |
| Medium | Everyday balance |
| Strong | Maximum return to the battery |

### Controls and Advanced screen

- Headlight (ambient light follows on GT4 Dual)
- Single / dual motor (can switch **while riding**)
- Cruise control
- Lock with PIN (saved on device) and PIN recovery option
- Gear (can change **while riding**) and speed limiter
- **Energy recovery** — Adaptive / Weak / Medium / Strong (stopped)
- **Zero start** — stopped
- **Distance smart lock** — locks when the phone moves away — stopped
- Hill/descent assists, scheduled headlight, display automation, and speed limit

### Automations

- **Hill assist** - enables dual motor on a slow climb
- **Descent assist** - motor brake via temporary limit; thermal relief
- **Scheduled headlight** by time of day
- **Display automation** - keep screen on + brightness by speed (with phone battery guard)
- **Focus mode** - highlights speedometers and battery

### Rides and history

- Ride recording (samples + GPS track)
- Connection and ride history
- Synchronized **replay**: map, curve, metrics, and summary

### Diagnostics and support

- Telemetry and logs (frames, security events, packet inspector)
- Controller and device panels (regeneration level, zero start, temperatures, panel brightness)
- Help and user manual
- UI in **5 languages** (Português, English, Español, Français, 中文)

### Other models and brands

Support today is for the **iSinwheel GT4 Dual**. The plan is to add **other models** and **other brands**, but each scooter needs its behavior **mapped first** (commands, telemetry, and quirks) before support can ship. Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com).

### What this app does **not** do

- Does not modify controller firmware
- Does not replace iSinwheel maintenance or support
- Is not the official *isinwheel club* app

---

## Usage and liability

- **Binary** license: free for personal use on your device.
- Reverse engineering, commercial APK republication, or claiming affiliation with iSinwheel is prohibited.
- Software is provided "as is", with no warranties. Riding requires attention to local laws and the mechanical brake - automations are assistive, not a substitute for safe riding.

## Contact

Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Website: [renatotuller.com](https://renatotuller.com)

---

## For maintainers (releases)

```bash
# Download counts per asset
gh api repos/renatotuller/gt4dash-releases/releases --paginate \
  -q '.[] | "\(.tag_name)\t" + ([.assets[] | "\(.name)=\(.download_count)"] | join("  "))'
```
