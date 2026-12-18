# GT4 Dash - APK releases

**Idioma:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site com detecção automática: https://renatotuller.github.io/gt4dash-releases/

**Painel Android alternativo** para o patinete elétrico **iSinwheel GT4 Dual**.

> Este repositório contém **apenas instaladores (APK)** e documentação de uso.  
> **Não** inclui o código-fonte do aplicativo.

| | |
|---|---|
| **Fabricante do patinete** | [iSinwheel](https://www.isinwheel.com/) |
| **Modelo compatível** | **GT4 Dual** (nome BLE típico: `GT4DUAL`) |
| **App oficial** | *isinwheel club* (`com.suwl.wheel`) |
| **Este app** | **GT4 Dash** (`dev.gt4dash`) - aplicativo **alternativo / independente**, não afiliado ao fabricante |
| **Plataforma** | Android 12+ (API 31+), retrato |
| **Preço** | Gratuito |

O GT4 Dash **não substitui** o app oficial para todas as funções de fábrica, **não altera firmware** e **não é** produto da iSinwheel. Use por sua conta e risco. Feche o app oficial ao usar o GT4 Dash (os dois competem pelo mesmo Bluetooth).

---

## Download

Baixe o APK mais recente em **[Releases](https://github.com/renatotuller/gt4dash-releases/releases/latest)**.

### Vídeos de divulgação

- **Português (Brasil):** [YouTube](https://www.youtube.com/watch?v=U1q97cLfSyc)
- **English:** [YouTube](https://www.youtube.com/watch?v=qX-Cspuhax8)

### Instalação (Android)

1. Ative **Instalar apps desconhecidos** / origem do gerenciador de arquivos (ou Chrome).
2. Abra o arquivo `.apk` baixado e instale.
3. Conceda Bluetooth e localização (exigidos pelo Android para BLE/GPS).
4. Ligue o Bluetooth e a localização; mantenha o **app oficial fechado**.

---

## Amostra das telas

<p align="center">
  <img src="screenshots/01-main.png" width="220" alt="Painel principal" />
  <img src="screenshots/02-language.png" width="220" alt="Idioma" />
  <img src="screenshots/11-advanced.png" width="220" alt="Avançado" />
</p>
<p align="center">
  <img src="screenshots/04-history.png" width="220" alt="Histórico" />
  <img src="screenshots/05-replay.png" width="220" alt="Replay" />
  <img src="screenshots/06-telemetry.png" width="220" alt="Telemetria" />
</p>
<p align="center">
  <img src="screenshots/07-help.png" width="220" alt="Ajuda" />
  <img src="screenshots/08-manual.png" width="220" alt="Manual" />
</p>

| Tela | Conteúdo |
|------|----------|
| Painel principal | Velocidade do patinete + GPS, bateria, potência, marcha, inclinação, chips de controle |
| Idioma | Português, English, Español, Français, 中文 |
| Avançado | Automações (subida, descida, tela, farol), recuperação de energia, partida sem auxílio, trava por distância, limite |
| Histórico | Hub de conexões e passeios |
| Replay | Mapa + curva de velocidade + resumo |
| Telemetria | Quadros recebidos, segurança, inspetor |
| Ajuda / Manual | Orientações e capítulos passo a passo |

---

## Recursos e capacidades

### Conexão e painel ao vivo

- Conexão **Bluetooth Low Energy** com o patinete GT4 Dual
- Velocidade do patinete, velocidade GPS, bateria, potência (com zona de cor), marcha, temperatura do motor e da bateria
- Inclinômetros (inclinação / rolagem) e altitude, com **calibração** por eixo
- Status BLE com qualidade de sinal e atalho para o app oficial quando necessário

### Regeneração ao vivo

Quando o freio regenerativo devolve energia à bateria:

- Três setas verdes em círculo no **velocímetro** (anti-horário, semitransparentes)
- Card de potência vira **↻ REGENERANDO** em verde, com watts negativos (ex.: −350 W)
- Aparece ao soltar o acelerador / frear com recuperação ligada

Níveis de **recuperação de energia** (tela Avançado, só com o patinete parado):

| Nível | Efeito |
|------|--------|
| Adaptativa | Mínimo (o menos agressivo) |
| Fraca | Recuperação leve |
| Média | Equilíbrio usual |
| Forte | Máxima devolução à bateria |

### Controles e tela Avançado

- Farol (luz ambiente acompanha no GT4 Dual)
- Motor único / duplo (pode alternar **em movimento**)
- Cruzeiro
- Trava com PIN (salvo no aparelho) e opção de recuperação de PIN
- Marcha (pode trocar **em movimento**) e limitador de velocidade
- **Recuperação de energia** — Adaptativa / Fraca / Média / Forte (parado)
- **Partida sem auxílio** (zero start) — parado
- **Trava por distância** (bloqueio inteligente) — o patinete trava ao afastar o telefone — parado
- Assistentes de subida/descida, farol por horário, automação de tela e velocidade máxima

### Automações

- **Assistente de subida** - liga motor duplo em aclive lento
- **Assistente de descida** - freio motor via limite temporário; alívio térmico
- **Farol automático** por horário
- **Automação de tela** - tela sempre ativa + brilho por velocidade (com proteção da bateria do celular)
- **Modo foco** - destaca velocímetros e bateria

### Passeios e histórico

- Gravação de passeio (amostras + trilha GPS)
- Histórico de conexões e de passeios
- **Replay** sincronizado: mapa, curva, métricas e resumo

### Diagnóstico e suporte

- Telemetria e logs (quadros, eventos de segurança, inspetor de pacotes)
- Painéis do controlador e do aparelho (nível de regeneração, partida sem auxílio, temperaturas, brilho do painel)
- Ajuda e manual do usuário
- Interface em **5 idiomas** (Português, English, Español, Français, 中文)

### Outros modelos e marcas

Hoje o suporte é para o **iSinwheel GT4 Dual**. A intenção é incluir **outros modelos** e **outras marcas**, mas cada patinete exige **mapear o funcionamento** (comandos, telemetria e comportamento) antes de liberar o suporte. Contato: [renatotuller@gmail.com](mailto:renatotuller@gmail.com).

### O que este app **não** faz

- Não modifica firmware do controlador
- Não substitui manutenção ou assistência técnica da iSinwheel
- Não é o aplicativo oficial *isinwheel club*

---

## Uso e responsabilidade

- Licença de uso do **binário**: gratuito para uso pessoal no seu aparelho.
- Proibida engenharia reversa, republicação comercial do APK ou alegação de afiliação à iSinwheel.
- O software é oferecido "como está", sem garantias. Andar de patinete exige atenção às leis locais e ao freio mecânico - automações são auxílio, não substituto de condução segura.

## Contato

Contato: [renatotuller@gmail.com](mailto:renatotuller@gmail.com)  
Site: [renatotuller.com](https://renatotuller.com)

---

## Para quem mantém o projeto (releases)

```bash
# Contagem de downloads por asset
gh api repos/renatotuller/gt4dash-releases/releases --paginate \
  -q '.[] | "\(.tag_name)\t" + ([.assets[] | "\(.name)=\(.download_count)"] | join("  "))'
```
