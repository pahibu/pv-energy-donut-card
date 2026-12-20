![PV Energy Donut Card banner](docs/images/en/showcase/pv-energy-donut-card-readme-banner.png)

![Home Assistant](https://img.shields.io/badge/home%20assistant-2026.1%2B-41BDF5)
![TypeScript](https://img.shields.io/badge/typescript-5.x-3178C6)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-community%20project-orange)
![HACS](https://img.shields.io/badge/HACS-default-orange)

# PV Energy Donut Card

A polished Home Assistant Lovelace custom card for photovoltaic energy dashboards.

`pv-energy-donut-card` renders one or two responsive donut charts for PV production and consumption breakdowns, with large percentage callouts, connector lines, and clear center totals.

<!-- ha-marketplace:exclude-start -->

## 📦 Installation

### Marketplace (Home Assistant 2026.11+)

Open **Settings → Marketplace**, search for `PV Energy Donut Card`, and install the card. Home Assistant migrates existing HACS installations; you do not need to reinstall the card.

### HACS (Home Assistant 2026.10 and earlier)

PV Energy Donut Card is available in [HACS](https://www.hacs.xyz/) (Home Assistant Community Store).

Use this link to open the repository directly in HACS:

[![Open your Home Assistant instance and open the PV Energy Donut Card repository inside HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?category=plugin&owner=pahibu&repository=pv-energy-donut-card)

1. Open HACS in Home Assistant.
2. Go to `Dashboard`.
3. Search for `PV Energy Donut Card`.
4. Install `PV Energy Donut Card`.
5. Refresh your browser or restart Home Assistant if required.

HACS usually manages the dashboard resource automatically. If you need to add it manually, use:

```yaml
url: /local/community/pv-energy-donut-card/pv-energy-donut-card.js
type: module
```

### Manual installation

If you do not use HACS, you can install the card manually.

1. Download `pv-energy-donut-card.js` from the latest release.
2. Copy it to:

```text
config/www/pv-energy-donut-card/pv-energy-donut-card.js
```

3. Add the resource in Home Assistant:

```yaml
url: /local/pv-energy-donut-card/pv-energy-donut-card.js
type: module
```

### Updates

On Home Assistant 2026.11 and later, install updates through **Settings → Updates** or the Marketplace; use HACS on older versions. For manual installations, replace the JavaScript file at its existing location. Reload the browser afterwards. If the old version persists, clear the browser cache or add a version parameter such as `?v=2` to a manually managed resource. Keep existing YAML configurations and resource URLs, and avoid registering the card twice.

If you created the `www` directory for the first time, restart Home Assistant once. Manage resources under **Settings → Dashboards → ⋮ → Resources**, using **JavaScript module**.

<!-- ha-marketplace:exclude-end -->

## ⚡ Features

- Home Assistant Lovelace custom card for PV production and consumption donut charts
- one or two donut charts per card
- external labels with connector lines instead of a legend
- center totals with automatic percentage calculation
- `simple` and `time_navigator` modes
- responsive layout for desktop and mobile dashboards
- Home Assistant language and theme support

## Screenshots

### Simple Mode

![Simple mode preview](docs/images/en/screenshots/midnight-stage/mode-simple.png)

### Time Navigator

![Time navigator preview](docs/images/en/screenshots/midnight-stage/mode-time-navigator.png)

### Time Navigator Side-by-Side

![Time navigator horizontal preview](docs/images/en/screenshots/midnight-stage/charts-two-horizontal-time-navigator.png)

### Segment Spacing

Choose between `relaxed`, `compact`, and `none` depending on how much separation you want between donut segments.

`relaxed`

![Relaxed segment spacing](docs/images/en/screenshots/midnight-stage/spacing-relaxed.png)

`compact`

![Compact segment spacing](docs/images/en/screenshots/midnight-stage/spacing-compact.png)

`none`

![No segment spacing](docs/images/en/screenshots/midnight-stage/spacing-none.png)

### Ring Size

Choose between `thin`, `airy`, `balanced`, and `bold` depending on how light or pronounced you want the donut ring to feel.

`thin`

![Thin donut ring](docs/images/en/screenshots/midnight-stage/ring-thin.png)

`airy`

![Airy donut ring](docs/images/en/screenshots/midnight-stage/ring-airy.png)

`balanced`

![Balanced donut ring](docs/images/en/screenshots/midnight-stage/ring-balanced.png)

`bold`

![Bold donut ring](docs/images/en/screenshots/midnight-stage/ring-bold.png)

### Label Style

Choose between `balanced`, `compact`, `minimal`, and `highlight` to tune connector labels without free-form styling.

`balanced`

Default label appearance with clear percent emphasis.

![Balanced connector labels](docs/images/en/screenshots/midnight-stage/label-balanced.png)

`compact`

Tighter labels for narrow or dense dashboards.

![Compact connector labels](docs/images/en/screenshots/midnight-stage/label-compact.png)

`minimal`

Quieter value and text labels with a clean look.

![Minimal connector labels](docs/images/en/screenshots/midnight-stage/label-minimal.png)

`highlight`

Stronger percent and value emphasis.

![Highlighted connector labels](docs/images/en/screenshots/midnight-stage/label-highlight.png)

Example:

```yaml
label_preset: compact
```

### Label Distance

Choose between `wide`, `balanced`, and `compact` to control how far connector labels sit away from the donut.

`wide`

Places labels close to the card edges.

![Wide connector label distance](docs/images/en/screenshots/midnight-stage/label-distance-wide.png)

`balanced`

Default. Caps the virtual label width at 600px so labels stop drifting outward on wider cards.

![Balanced connector label distance](docs/images/en/screenshots/midnight-stage/label-distance-balanced.png)

`compact`

Caps the virtual label width at 520px for shorter connector lines.

![Compact connector label distance](docs/images/en/screenshots/midnight-stage/label-distance-compact.png)

Example:

```yaml
label_distance: balanced
```

## 🧭 Modes

### `simple`

Uses the current entity states directly.

Best for:

- current day dashboards
- today sensors such as `*_today`
- compact real-time overviews

### `time_navigator`

Adds localized day, month, and year navigation and loads historical values from Home Assistant recorder data.

Best for:

- browsing previous days, months, or years
- combining cumulative `*_total` sensors with `daily_entity`
- comparing current and historical periods in the same card

> [!NOTE]
> If `daily_entity` is configured, it is used for the current day while older periods are loaded from statistics or history data.

## 🧩 Lovelace Usage

```yaml
type: custom:pv-energy-donut-card
title: PV Energy Overview
mode: simple
ring_size: balanced
segment_spacing: relaxed
label_preset: balanced
label_distance: balanced
value_precision: 1
total_precision: 1
charts:
  - key: production
    title: Production
    unit: kWh
    segments:
      - entity: sensor.feed_in_total
        daily_entity: sensor.feed_in_today
        label: Feed-in
        color: "#5dade2"
      - entity: sensor.battery_charge_total
        daily_entity: sensor.battery_charge_today
        label: Battery charge
        color: "#f5b041"
      - entity: sensor.pv_self_use_total
        daily_entity: sensor.pv_self_use_today
        label: PV self-consumption
        color: "#58d68d"

  - key: consumption
    title: Consumption
    unit: kWh
    segments:
      - entity: sensor.pv_self_use_total
        daily_entity: sensor.pv_self_use_today
        label: PV self-consumption
        color: "#58d68d"
      - entity: sensor.battery_discharge_total
        daily_entity: sensor.battery_discharge_today
        label: Battery discharge
        color: "#af7ac5"
      - entity: sensor.grid_import_total
        daily_entity: sensor.grid_import_today
        label: Grid import
        color: "#ec7063"
```

## Home Assistant Sensor Examples

Some inverter or meter integrations do not provide a dedicated PV self-consumption sensor. You can derive it from PV production, battery charge, and grid export power.

Adjust the entity IDs to match your setup:

```yaml
template:
  - sensor:
      - name: "PV Self Consumption Power"
        unique_id: pv_self_consumption_power_w
        unit_of_measurement: "W"
        device_class: power
        state_class: measurement
        state: >
          {% set pv = states('sensor.pv_total_power') | float(0) %}
          {% set battery_charge = states('sensor.battery_charge_power') | float(0) %}
          {% set grid_export = states('sensor.grid_export_power') | float(0) %}
          {% set self_consumption = pv - battery_charge - grid_export %}
          {{ [self_consumption, 0] | max | round(0) }}
```

Convert the power sensor into an energy sensor in `kWh`:

```yaml
sensor:
  - platform: integration
    name: "PV Self Consumption Energy"
    unique_id: pv_self_consumption_energy_kwh
    source: sensor.pv_self_consumption_power
    unit_prefix: k
    round: 3
    method: left
```

If you want daily, monthly, or yearly values for `daily_entity` or `time_navigator`, add utility meters:

```yaml
utility_meter:
  pv_self_consumption_daily:
    source: sensor.pv_self_consumption_energy
    cycle: daily

  pv_self_consumption_monthly:
    source: sensor.pv_self_consumption_energy
    cycle: monthly

  pv_self_consumption_yearly:
    source: sensor.pv_self_consumption_energy
    cycle: yearly
```

## ⚙️ Configuration Overview

- `type`: must be `custom:pv-energy-donut-card`
- `title`: optional card title
- `locale`: optional number formatting override
- `mode`: `simple` or `time_navigator`
- `ring_size`: `thin`, `airy`, `balanced`, or `bold`
- `segment_spacing`: `relaxed`, `compact`, or `none`
- `label_preset`: `balanced`, `compact`, `minimal`, or `highlight`
- `label_distance`: `wide`, `balanced`, or `compact`
- `value_precision`: decimal places for segment values
- `total_precision`: decimal places for the center total
- `charts`: one or two chart definitions

Each chart supports:

- `key`
- `title`
- `unit`
- `no_data_text`
- `segments`

Each segment supports:

- `entity`
- `daily_entity`
- `label`
- `color`

For the full configuration reference, see [docs/configuration.md](docs/configuration.md).

## 📌 Behavior Notes

- One configured chart expands to the full card width.
- Two charts render side by side when space allows and stack automatically on smaller layouts.
- Unknown, unavailable, and non-numeric states are treated as `0`.
- The card updates when Home Assistant entity states change.
- In Home Assistant, card UI strings follow `hass.locale.language`.
- `locale` only overrides number and date formatting, not the card language.
- `time_navigator` shows localized day, month, and year tabs and loads past periods from recorder data.
- If `daily_entity` is configured, it is used for the current day while older periods come from history/statistics.

## 📚 Additional Documentation

- [Configuration reference](docs/configuration.md)
- [Development notes](docs/development.md)
