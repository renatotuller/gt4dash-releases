# GT4 Dash - APK releases

**Idioma:** [Português (Brasil)](README.pt-BR.md) | [English](README.md)

Site com detecção automática: https://renatotuller.github.io/gt4dash-releases/

**Painel Android alternativo** para patinetes **iSinwheel Club** mapeados (**GT4 Dual**, **GT4**, **GT1 Dual**, **D2 Pro**, **S8-US**, **D2 / D2+**, **S-Nova** e outros). Validação em uso real no **GT4 Dual**; demais com aviso.

> Este repositório contém **apenas instaladores (APK)** e documentação de uso.  
> **Não** inclui o código-fonte do aplicativo.

| | |
|---|---|
| **Fabricante do patinete** | [iSinwheel](https://www.isinwheel.com/) |
| **Modelos mapeados** | **GT4 Dual**, **GT4**, **GT1 Dual**, **D2 Pro**, **S8-US**, **D2 / D2+**, **S-Nova**, outros Club (BLE `wheel`) |
| **Testado / validado** | **GT4 Dual** (`GT4DUAL`) |
| **Ainda não testados neste app** | **GT4**; **GT1 Dual**; **D2 Pro**; **S8-US**; **D2 / D2+**; **S-Nova**; outros iSinwheel Club (BLE `wheel`) |
| **App oficial** | *isinwheel club* (`com.suwl.wheel`) |
| **Este app** | **GT4 Dash** (`dev.gt4dash`) - aplicativo **alternativo / independente**, não afiliado ao fabricante |
| **Plataforma** | Android 12+ (API 31+), retrato |
| **Preço** | Gratuito |

O GT4 Dash **não substitui** o app oficial para todas as funções de fábrica, **não altera firmware** e **não é** produto da iSinwheel. Use por sua conta e risco. Feche o app oficial ao usar o GT4 Dash (os dois competem pelo mesmo Bluetooth).

---

## Download

Baixe o APK mais recente em **[Releases](https://github.com/renatotuller/gt4dash-releases/releases/latest)**.

Versão atual: **0.2.85** (build 186).

> **Aviso importante:** as versões anteriores eram de teste. No dia 31/12/2026, elas passaram a pedir uma senha para continuar. Essa trava foi removida. A versão 0.2.85 já é a versão final de produção. Se o aplicativo estiver pedindo senha, baixe e instale esta versão nova.

### Vídeos de divulgação

- **Português (Brasil):** [YouTube](https://www.youtube.com/watch?v=U1q97cLfSyc)
- **English:** [YouTube](https://www.youtube.com/watch?v=qX-Cspuhax8)

### Instalação (Android)

1. Ative **Instalar apps desconhecidos** / origem do gerenciador de arquivos (ou Chrome).
2. Abra o arquivo `.apk` baixado e instale.
3. Conceda Bluetooth e localização (exigidos pelo Android para BLE/GPS).
4. Ligue o Bluetooth e a localização; mantenha o **app oficial fechado**.

---

## GT4 Social - rede social

> **O GT4 Social está em Beta.** Nossa rede social está começando agora e continua evoluindo. Venha fazer parte dos primeiros passeios da comunidade!

**Onde a galera do rolê se encontra**

O GT4 Social é a rede social dos pilotos de patinete. Compartilhe seus passeios gravados no GT4 Dash, acompanhe outros pilotos e converse com a comunidade pelo aplicativo ou pelo navegador.

- **Compartilhe seus passeios:** Publique diretamente pela tela de passeios do GT4 Dash, com até 5 fotos, vídeos do YouTube e, se quiser, o trajeto completo no mapa.
- **Conecte-se com outros pilotos:** Crie seu perfil com foto, localização e seus patinetes. Siga outros pilotos, curta, reaja e comente as publicações.
- **Acompanhe os rankings:** Compare velocidade, distância e potência e consulte o catálogo de patinetes.

Você pode usar o GT4 Dash normalmente sem entrar em uma conta. O login com Google ou e-mail e senha é necessário apenas para acessar a rede social.

**[Abrir GT4 Social](https://gt4social.renatotuller.com.br/)**

<p align="center">
  <img src="docs/screenshots/social-feed.jpg" width="220" alt="Feed da comunidade" />
  <img src="docs/screenshots/social-ride.jpg" width="220" alt="Passeio e trajeto no mapa" />
  <img src="docs/screenshots/social-light.jpg" width="220" alt="GT4 Social no tema claro" />
</p>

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
| Avançado | Automações (subida, tela, farol), partida sem auxílio, trava por distância, curva de aceleração (Novidade) e limite; recuperação e descida visíveis (ativação conforme o modelo) |
| Histórico | Hub de conexões e passeios |
| Replay | Mapa + curva de velocidade + resumo |
| Telemetria | Quadros recebidos, segurança, inspetor |
| Ajuda / Manual | Orientações e capítulos passo a passo |

---

## Recursos e capacidades

### Conexão e painel ao vivo

- Conexão **Bluetooth Low Energy** com patinetes Club mapeados
- Velocidade do patinete, velocidade GPS, bateria, potência (com zona de cor), marcha, temperatura do motor e da bateria
- Inclinômetros (inclinação / rolagem) e altitude, com **calibração** por eixo
- Status BLE com qualidade de sinal e atalho para o app oficial quando necessário

### Regeneração, freio motor e descida

Nos testes reais (modelo validado: **GT4 Dual**), o controlador não aplicou recuperação de energia configurável nem freio motor. Por isso:

- No **GT4 Dual**, os painéis de **recuperação de energia** e **assistente de descida** continuam visíveis na tela Avançado, com aviso, e **não podem ser ativados**
- Em outros Club, esses painéis liberam depois que o app detecta potência negativa sustentada, e continuam desligados até você ativar
- O **assistente de subida** continua disponível nos modelos de dois motores; no modelo de um motor fica indisponível
- O indicador ao vivo (setas no velocímetro e card **↻ REGENERANDO**) permanece no painel, caso o controlador reporte corrente negativa
- No site, a seção **Regeneração e freio motor** mostra um vídeo curto de um passeio simulado com esse indicador no painel
- Nas descidas, use sempre o **freio mecânico**

### Controles e tela Avançado

- Farol (luz ambiente acompanha quando o modelo tiver)
- Motor único / duplo nos modelos de dois motores (pode alternar **em movimento**)
- No modelo de um motor, o card MOTOR mostra a corrente, e os controles de motor duplo ficam indisponíveis
- Modelo sem contagem de motores começa na interface de um motor; os controles de motor duplo liberam quando o segundo motor permanece ativo
- Nome de pareamento longo desliza no topo do painel, sem cobrir os indicadores
- Cruzeiro
- Trava com PIN (salvo no aparelho) e opção de recuperação de PIN
- Marcha (pode trocar **em movimento**) e limitador de velocidade
- **Idioma**: troca o idioma do aplicativo entre português, inglês, espanhol, francês e chinês
- **Tema escuro e tema claro**: o escuro é o padrão; o tema claro usa tons pastel. No site, a seção **Tema escuro e tema claro** mostra um vídeo curto dos dois temas. A tela de abertura permanece escura
- **Unidade de temperatura**: escolha entre °C e °F para o indicador, o controle de temperatura, a telemetria e o histórico
- **Assistente de descida**: painel visível; bloqueado no GT4 Dual; noutros Club libera após regeneração real. Quando o assistente é acionado, o aplicativo emite um alerta sonoro.
- **Assistente de subida**: em subida e devagar, com motor único, liga o motor duplo; quando a inclinação cai, volta ao motor único. Indisponível no modelo de um motor. Quando o assistente é acionado, o aplicativo emite um alerta sonoro.
- **Controle de Temperatura**: se o motor passar do limite configurado (90 °C por padrão), liga o segundo motor e coloca a marcha em 1. Se a marcha for alterada, ela volta para 1. Isso continua até a temperatura baixar 10 °C abaixo do limite. Quando o assistente é acionado, o aplicativo emite um alerta sonoro.
- **Automação de tela**: acima da velocidade escolhida, a tela fica ativa e com brilho máximo; abaixo, volta aos botões manuais
- **Farol por horário**: liga o farol sozinho no horário programado
- **Recuperação de energia**: painel visível; bloqueado no GT4 Dual; noutros Club libera após regeneração real
- **Partida sem auxílio** (zero start), só parado
- **Trava por distância** (bloqueio inteligente): o patinete trava ao afastar o telefone, só parado
- **Novidade · Curva de aceleração**: suaviza a arrancada. Os modos são Total, Suave e Mediana
- **Velocidade máxima**: define a velocidade máxima do patinete. O seletor pode descer até 1 km/h, mesmo que o controlador informe um mínimo maior. Só aplica com o patinete parado e conectado
- **Telemetria e logs**: abre os quadros recebidos, o inspetor de pacotes, os eventos de segurança e os painéis do controlador e do aparelho

### Automações

- **Assistente de subida** - liga motor duplo em aclive lento; indisponível no modelo de um motor
- **Assistente de descida** - visível com aviso; no GT4 Dual o freio motor não atua; noutros Club libera após potência negativa sustentada, sem ligar sozinho
- **Farol automático** por horário
- **Automação de tela** - tela sempre ativa + brilho por velocidade (com proteção da bateria do celular)
- **Modo foco** - destaca velocímetros e bateria

### Passeios e histórico

- Gravação de passeio (amostras + trilha GPS)
- Histórico de conexões e de passeios
- **Replay** sincronizado: mapa, curva, métricas e resumo
- **Exportação** dos passeios do histórico em um arquivo **.gt4**, o formato próprio de passeios do aplicativo. O botão **EXPORTAR** permite escolher um passeio, vários passeios ou todos os passeios
- **Importação** dos passeios de um arquivo .gt4 para o histórico de passeios
- **Renomear** um passeio no histórico. O nome aparece junto da data e da hora do passeio. Ao exportar um passeio, o arquivo recebe o nome do passeio, a data e a hora, como em `Volta ao parque_20-12-2026_14-40.gt4`
- [Visualizador de Passeios](https://renatotuller.github.io/gt4dash-releases/simulador.html?lang=pt) no site, na tela do computador: envie um arquivo .gt4 para acompanhar o trajeto no mapa, a telemetria, o gráfico que compara a velocidade do patinete e do GPS, o resumo do passeio e o painel dos velocímetros, com reprodução, pausa e controle da posição no tempo. O arquivo é lido somente no navegador. A página principal do site tem uma seção dedicada ao Visualizador de Passeios

### Diagnóstico e suporte

- Telemetria e logs (quadros, eventos de segurança, inspetor de pacotes)
- Painéis do controlador e do aparelho (nível reportado de recuperação, partida sem auxílio, temperaturas, brilho do painel)
- Ajuda e manual do usuário
- Interface em **5 idiomas** (Português, English, Español, Français, 中文)

### Privacidade e melhoria de compatibilidade

Nos modelos ainda não validados em uso real, o app pode enviar automaticamente (quando houver rede) dados técnicos anônimos: nome BLE, perfil, versões de firmware, idioma e país do sistema (códigos, sem GPS), evidências como regeneração, freio ou reconhecimento do segundo motor, amostra mínima de telemetria e, se houver, contagem de tipos de quadro ainda não catalogados. No GT4 Dual, só a observação de potência negativa sustentada pode ir à planilha, sem liberar os painéis. Não inclui conta, localização GPS, PIN nem trajeto. Os dados ficam no aparelho até a transmissão. O aviso na primeira abertura descreve isso antes de continuar.

### Outras marcas

Os modelos **iSinwheel Club** da lista acima já entram no app. Só o **GT4 Dual** foi validado em uso real; nos demais o uso é por conta e risco. A intenção é incluir **outras marcas** no futuro, mas cada patinete exige **mapear o funcionamento** (comandos, telemetria e comportamento) antes de liberar o suporte. Contato: [renatotuller@gmail.com](mailto:renatotuller@gmail.com).

### O que este app **não** faz

- Não modifica firmware do controlador
- Não garante recuperação de energia nem freio motor em todos os modelos (no GT4 Dual esses recursos não atuam; noutros Club só liberam após regeneração real)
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

Receptor de evidências de compatibilidade: [`COMPAT-REPORT.md`](COMPAT-REPORT.md) · URL em [`policy.json`](policy.json).

```bash
# Contagem de downloads por asset
gh api repos/renatotuller/gt4dash-releases/releases --paginate \
  -q '.[] | "\(.tag_name)\t" + ([.assets[] | "\(.name)=\(.download_count)"] | join("  "))'
```
