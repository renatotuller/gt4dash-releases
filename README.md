# GT4 Dash - APK releases

**Language:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site with automatic language detection: https://renatotuller.github.io/gt4dash-releases/

**Alternative Android dashboard** for mapped **iSinwheel Club** scooters (**GT4 Dual**, **GT4**, **GT1 Dual**, **D2 Pro**, **S8-US**, **D2 / D2+**, **S-Nova** and others). Real-world validation on **GT4 Dual**; others with a warning.

> This repository hosts **APK installers only** and usage docs.  
> It does **not** include the application source code.

| | |
|---|---|
| **Scooter manufacturer** | [iSinwheel](https://www.isinwheel.com/) |
| **Mapped models** | **GT4 Dual**, **GT4**, **GT1 Dual**, **D2 Pro**, **S8-US**, **D2 / D2+**, **S-Nova**, other Club (BLE `wheel`) |
| **Tested / validated** | **GT4 Dual** (`GT4DUAL`) |
| **Not yet tested in this app** | **GT4**; **GT1 Dual**; **D2 Pro**; **S8-US**; **D2 / D2+**; **S-Nova**; other iSinwheel Club (BLE `wheel`) |
| **Official app** | *isinwheel club* (`com.suwl.wheel`) |
| **This app** | **GT4 Dash** (`dev.gt4dash`) - **unofficial / independent** alternative, not affiliated with the manufacturer |
| **Platform** | Android 12+ (API 31+), portrait |
| **Price** | Free |

GT4 Dash does **not** replace every factory feature of the official app, does **not** modify firmware, and is **not** an iSinwheel product. Use at your own risk. Close the official app while using GT4 Dash (both compete for the same Bluetooth connection).

---

## Download

Get the latest APK from **[Releases](https://github.com/renatotuller/gt4dash-releases/releases/latest)**.

Current version: **0.2.85** (build 186).

> **Important notice:** earlier versions were test versions. On 31 December 2026, those versions started asking for a password to continue. That lock has been removed. Version 0.2.85 is already the final production version. If the app is asking for a password, download and install this new version.

### Promo videos

- **Portuguese (Brazil):** [YouTube](https://www.youtube.com/watch?v=U1q97cLfSyc)
- **English:** [YouTube](https://www.youtube.com/watch?v=qX-Cspuhax8)

### Installation (Android)

1. Allow **Install unknown apps** / enable the file manager (or Chrome) as a source.
2. Open the downloaded `.apk` and install.
3. Grant Bluetooth and location (required by Android for BLE/GPS).
4. Turn on Bluetooth and location; keep the **official app closed**.

---

## GT4 Social - social network

> **GT4 Social is in Beta.** Our social network is just getting started and continues to evolve. Come join the community for its first rides!

**Where the ride crew meets up**

GT4 Social is the social network for scooter riders. Share the rides you record with GT4 Dash, follow other riders and talk with the community in the app or in your browser.

- **Share your rides:** Publish directly from the GT4 Dash rides screen, with up to 5 photos, YouTube videos and, if you choose, the full route on the map.
- **Connect with other riders:** Create your profile with a photo, location and your scooters. Follow other riders, like, react to and comment on posts.
- **Follow the rankings:** Compare speed, distance and power and browse the scooter catalog.

You can use GT4 Dash normally without signing in. Signing in with Google or with email and password is required only to access the social network.

**[Open GT4 Social](https://gt4social.renatotuller.com.br/)**

<p align="center">
  <img src="docs/screenshots/social-feed.jpg" width="220" alt="Community feed" />
  <img src="docs/screenshots/social-ride.jpg" width="220" alt="Ride and route on the map" />
  <img src="docs/screenshots/social-light.jpg" width="220" alt="GT4 Social in the light theme" />
</p>

---

## Screenshots

<p align="center">
  <img src="screenshots/01-main.png" width="220" alt="Main dashboard" />
  <img src="screenshots/02-language.png" width="220" alt="Language" />
  <img src="screenshots/11-advanced.png" width="220" alt="Advanced" />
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
| Advanced | Automations (hill, display, headlight), zero start, distance lock, acceleration curve (New) and speed limit; energy recovery and descent stay visible (enablement depends on the model) |
| History | Connections and rides hub |
| Replay | Map + speed curve + summary |
| Telemetry | Received frames, security, inspector |
| Help / Manual | Guidance and step-by-step chapters |

---

## Features

### Connection and live panel

- **Bluetooth Low Energy** connection to mapped Club scooters
- Scooter speed, GPS speed, battery, power (color zones), gear, motor and battery temperature
- Tilt (pitch / roll) and altitude, with per-axis **calibration**
- BLE status with signal quality and a shortcut to the official app when needed

### Regeneration, motor brake, and descent

In real rides (validated model: **GT4 Dual**), the controller did not apply configurable energy recovery or motor braking. Because of that:

- On **GT4 Dual**, **energy recovery** and **descent assist** stay visible on the Advanced screen, with a warning, and **cannot be enabled**
- On other Club scooters, those panels unlock after the app detects sustained negative power, and stay off until you turn them on
- **Hill assist** remains available on two-motor models; on a one-motor model it stays unavailable
- The live indicator (speedometer arrows and **↻ REGENERATING** card) stays on the dash in case the controller reports negative current
- The site section **Regeneration and motor brake** shows a short video of a simulated ride with that indicator on the dashboard
- On descents, always use the **mechanical brake**

### Controls and Advanced screen

- Headlight (ambient light follows when the model has it)
- Single / dual motor on two-motor models (can switch **while riding**)
- On a one-motor model, the MOTOR card shows current, and dual-motor controls stay unavailable
- A model without a motor count starts on the one-motor interface; dual-motor controls unlock after the second motor stays active
- A long pairing name scrolls at the top of the dash without covering the indicators
- Cruise control
- Lock with PIN (saved on device) and PIN recovery option
- Gear (can change **while riding**) and speed limiter
- **Language**: changes the app language between Portuguese, English, Spanish, French and Chinese
- **Dark and light themes**: dark is the default; the light theme uses pastel tones. The site section **Dark and light themes** shows a short video of both themes. The splash screen stays dark
- **Temperature unit**: choose °C or °F for the indicator, temperature control, telemetry and history
- **Descent assist**: panel visible; locked on GT4 Dual; on other Club models it unlocks after real regeneration. When the assistant is triggered, the app plays a sound alert.
- **Hill assist**: uphill and slow, on single motor, turns on dual motor; when the incline drops, returns to single motor. Unavailable on a one-motor model. When the assistant is triggered, the app plays a sound alert.
- **Temperature Control**: if the motor goes above the configured limit (90 °C by default), turns on the second motor and sets the gear to 1. If the gear is changed, it returns to 1. This continues until the temperature drops 10 °C below the limit. When the assistant is triggered, the app plays a sound alert.
- **Display automation**: above the chosen speed, the screen stays on at maximum brightness; below it, manual buttons return
- **Scheduled headlight**: turns the headlight on automatically at the scheduled time
- **Energy recovery**: panel visible; locked on GT4 Dual; on other Club models it unlocks after real regeneration
- **Zero start**, stopped only
- **Distance smart lock**: locks when the phone moves away, stopped only
- **New · Acceleration curve**: softens the start. The modes are Full, Smooth and Medium
- **Speed limit**: sets the scooter maximum speed. The selector can go down to 1 km/h, even if the controller reports a higher minimum. Applies only while stopped and connected
- **Telemetry and logs**: opens received frames, the packet inspector, safety events and the controller and device panels

### Automations

- **Hill assist** - enables dual motor on a slow climb; unavailable on a one-motor model
- **Descent assist** - visible with a warning; on GT4 Dual motor braking does not act; on other Club models it unlocks after sustained negative power and does not turn on by itself
- **Scheduled headlight** by time of day
- **Display automation** - keep screen on + brightness by speed (with phone battery guard)
- **Focus mode** - highlights speedometers and battery

### Rides and history

- Ride recording (samples + GPS track)
- Connection and ride history
- Synchronized **replay**: map, curve, metrics, and summary
- **Export** rides from the ride history to a **.gt4** file, the app's own ride format. The **EXPORT** button lets you choose one ride, several rides, or all rides
- **Import** rides from a .gt4 file into the ride history
- **Rename** a ride in the history. The name is shown together with the ride's date and time. When one ride is exported, the file is named with the ride name, date, and time, as in `Volta ao parque_20-12-2026_14-40.gt4`
- [Ride Viewer](https://renatotuller.github.io/gt4dash-releases/simulador.html?lang=en) on the site, on the computer screen: upload a .gt4 file to follow the route on the map, the telemetry, the chart comparing scooter and GPS speed, the ride summary, and the speedometer dashboard, with playback, pause, and time position control. The file is read only in the browser. The main site page has a section dedicated to the Ride Viewer

### Diagnostics and support

- Telemetry and logs (frames, security events, packet inspector)
- Controller and device panels (reported recovery level, zero start, temperatures, panel brightness)
- Help and user manual
- UI in **5 languages** (Português, English, Español, Français, 中文)

### Privacy and compatibility improvement

On models not yet validated in real use, the app may automatically send (when online) anonymous technical data: BLE name, profile, firmware versions, system language and country (codes, no GPS), evidence such as regen, brake, or second-motor recognition, a minimal telemetry sample, and if present a count of frame types not yet catalogued. On GT4 Dual, only a sustained negative-power observation may go to the sheet, without unlocking the panels. This does not include account, GPS location, PIN, or trip path. Data stays on the device until transmission. The first-launch notice describes this before you continue.

### Other models and brands

The **iSinwheel Club** models listed above already connect in the app. Only **GT4 Dual** is validated in real use; other listed models are at your own risk. The plan is to add **other brands** over time, but each scooter needs its behavior **mapped first** (commands, telemetry, and quirks) before support can ship. Contact: [renatotuller@gmail.com](mailto:renatotuller@gmail.com).

### What this app does **not** do

- Does not modify controller firmware
- Does not guarantee energy recovery or motor braking on every model (on GT4 Dual those features do not act; on other Club models they unlock only after real regeneration)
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

Compatibility evidence receptor: [`COMPAT-REPORT.md`](COMPAT-REPORT.md) · URL in [`policy.json`](policy.json).

```bash
# Download counts per asset
gh api repos/renatotuller/gt4dash-releases/releases --paginate \
  -q '.[] | "\(.tag_name)\t" + ([.assets[] | "\(.name)=\(.download_count)"] | join("  "))'
```
