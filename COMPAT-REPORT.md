# Relatórios de compatibilidade (GT4 Dash)

Receptor: Google Apps Script → planilha privada + e-mail.

## URL

Definida em [`policy.json`](policy.json) como `compat_report_url`.

Kill-switch remoto: `"compat_report_url": ""` ou `"off"`.

## Quando o app envia

- Perfis **diferentes de** `gt4_dual` (inclui `club_generic` / nomes não catalogados).
- Evidências: `regen_live`, `regen_unlock`, `dual_motor_unlock`, `energy_recovery_level`, `brake_on`, `fingerprint`, `unmapped_types`.
- `dual_motor_unlock`: modelo sem contagem de motores reportou modo duplo contínuo; aquele MAC passa a usar a interface de motor duplo.
- No `gt4_dual`, só `regen_observed_dual` (potência negativa sustentada). Não libera recuperação nem descida.
- `regen_live` exige potência ≤ −20 W, corrente negativa, velocidade > 3 km/h e patinete sem carga.
- Fila local no aparelho até HTTP OK; dedupe por instalação + perfil + evidência.

## Payload (JSON POST)

| Campo | Conteúdo |
|-------|----------|
| `ts` | ISO UTC |
| `appVersion` / `versionCode` | build do APK |
| `profileId` / `bleName` | identidade Club |
| `evidence` | tipo da evidência |
| `sample` | telemetria mínima (strings) |
| `unmappedTypes` | opcional, contagens `0xNN` |
| `installId` | UUID anônimo persistente |
| `language` | tag BCP-47 do locale (ex.: `pt-BR`) |
| `country` | país ISO do locale (ex.: `BR`; pode ficar vazio) |

Não envia: conta, GPS, PIN, trajeto, MAC em claro.

## Script (Apps Script)

Fonte de manutenção: [`compat-report.gs`](compat-report.gs). Após editar: colar no projeto Apps Script e **Nova implantação** (ou nova versão da implantação Web app).
