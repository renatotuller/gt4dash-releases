(function () {
  "use strict";

  var I18N = {
    pt: {
      tag: "Visualizador de Passeios", back: "Voltar", scooter: "Patinete elétrico",
      recorded: "Passeio gravado", gear: "Marcha", pitch: "Inclinação", altitude: "Altitude", roll: "Rolagem",
      battery: "Bateria", power: "Potência", trip: "Viagem", light: "Farol", lock: "Trava", cruise: "Cruzeiro",
      brake: "Freio", fault: "Falha", searching: "BUSCANDO", uploadTitle: "Enviar arquivo do passeio",
      uploadHelp: "Use o arquivo .gt4 gerado pelo botão EXPORTAR do histórico de passeios do GT4 Dash.",
      dropTitle: "Escolher arquivo", dropSub: "ou arraste o arquivo .gt4 para cá",
      privacy: "O arquivo é lido somente neste navegador e não é enviado a nenhum servidor.",
      chooseRide: "Passeio", telemetryTitle: "Dados telemétricos", summaryTitle: "Resumo do passeio",
      fullscreen: "Exibir em tela cheia", exitFullscreen: "Sair da tela cheia",
      collapseUpload: "Contrair o envio do arquivo", expandUpload: "Expandir o envio do arquivo",
      chartTitle: "VELOCIDADE NO TEMPO · Patinete × GPS", chartScooter: "Patinete", chartGps: "GPS",
      chartEmpty: "Sem amostras suficientes", chartGuide: "Linha da velocidade atual", chartUpload: "Envie um arquivo de passeio para ver o gráfico.",
      mapTitle: "Mapa do passeio", mapEmpty: "Envie um arquivo de passeio para ver o trajeto no mapa.",
      layerMap: "Mapa", layerSatellite: "Satélite",
      noTrack: "Este passeio não tem trilha GPS para mostrar no mapa.",
      play: "Reproduzir", pause: "Pausar", rate: "Velocidade de reprodução",
      invalid: "Este arquivo não é uma exportação de passeios do GT4 Dash.",
      extension: "Escolha um arquivo .gt4 exportado pelo GT4 Dash.",
      empty: "O arquivo não contém amostras de passeio.",
      loaded: "Arquivo carregado.", ride: "Passeio", ridesOne: "1 passeio", ridesMany: "{n} passeios", seek: "Posição no tempo",
      time: "Horário", speedBle: "Velocidade do patinete", speedGps: "Velocidade do GPS",
      current: "Corrente", voltage: "Tensão", motorTemp: "Temperatura do motor",
      motorMode: "Motor", single: "Único", dual: "Duplo",
      duration: "Duração", distance: "Distância", topBle: "Velocidade máxima do patinete",
      topGps: "Velocidade máxima do GPS", peakSingle: "Potência máxima com motor único",
      peakDual: "Potência máxima com dois motores", peakTemp: "Temperatura máxima",
      samples: "Amostras", trackPoints: "Pontos da trilha",
      on: "Ligado", off: "Desligado",
      gears: ["Caminhada", "ECO", "Equilibrado", "Esportivo", "Esportivo 2", "Esportivo 3"]
    },
    en: {
      tag: "Ride Viewer", back: "Back", scooter: "Electric scooter",
      recorded: "Recorded ride", gear: "Gear", pitch: "Tilt", altitude: "Altitude", roll: "Roll",
      battery: "Battery", power: "Power", trip: "Trip", light: "Light", lock: "Lock", cruise: "Cruise",
      brake: "Brake", fault: "Fault", searching: "SEEKING", uploadTitle: "Upload ride file",
      uploadHelp: "Use the .gt4 file created by the EXPORT button in the GT4 Dash ride history.",
      dropTitle: "Choose file", dropSub: "or drop a .gt4 file here",
      privacy: "The file is read only in this browser and is not sent to any server.",
      chooseRide: "Ride", telemetryTitle: "Telemetry data", summaryTitle: "Ride summary",
      fullscreen: "View fullscreen", exitFullscreen: "Exit fullscreen",
      collapseUpload: "Collapse file upload", expandUpload: "Expand file upload",
      chartTitle: "SPEED OVER TIME · Scooter × GPS", chartScooter: "Scooter", chartGps: "GPS",
      chartEmpty: "Not enough samples", chartGuide: "Current speed line", chartUpload: "Upload a ride file to see the chart.",
      mapTitle: "Ride map", mapEmpty: "Upload a ride file to see the route on the map.",
      layerMap: "Map", layerSatellite: "Satellite",
      noTrack: "This ride has no GPS track to show on the map.",
      play: "Play", pause: "Pause", rate: "Playback speed",
      invalid: "This file is not a GT4 Dash ride export.",
      extension: "Choose a .gt4 file exported by GT4 Dash.",
      empty: "The file contains no ride samples.",
      loaded: "File loaded.", ride: "Ride", ridesOne: "1 ride", ridesMany: "{n} rides", seek: "Position in time",
      time: "Time", speedBle: "Scooter speed", speedGps: "GPS speed",
      current: "Current", voltage: "Voltage", motorTemp: "Motor temperature",
      motorMode: "Motor", single: "Single", dual: "Dual",
      duration: "Duration", distance: "Distance", topBle: "Top scooter speed",
      topGps: "Top GPS speed", peakSingle: "Peak power on single motor",
      peakDual: "Peak power on dual motor", peakTemp: "Peak temperature",
      samples: "Samples", trackPoints: "Track points",
      on: "On", off: "Off",
      gears: ["Walk", "ECO", "Balanced", "Sport", "Sport 2", "Sport 3"]
    },
    es: {
      tag: "Visualizador de paseos", back: "Volver", scooter: "Patinete eléctrico",
      recorded: "Paseo grabado", gear: "Marcha", pitch: "Inclin.", altitude: "Altitud", roll: "Balanceo",
      battery: "Batería", power: "Potencia", trip: "Viaje", light: "Farola", lock: "Bloqueo", cruise: "Crucero",
      brake: "Freno", fault: "Falla", searching: "BUSCANDO", uploadTitle: "Subir archivo del paseo",
      uploadHelp: "Usa el archivo .gt4 generado por el botón EXPORTAR del historial de paseos de GT4 Dash.",
      dropTitle: "Elegir archivo", dropSub: "o arrastra aquí el archivo .gt4",
      privacy: "El archivo se lee solo en este navegador y no se envía a ningún servidor.",
      chooseRide: "Paseo", telemetryTitle: "Datos de telemetría", summaryTitle: "Resumen del paseo",
      fullscreen: "Ver en pantalla completa", exitFullscreen: "Salir de pantalla completa",
      collapseUpload: "Contraer el envío del archivo", expandUpload: "Expandir el envío del archivo",
      chartTitle: "VELOCIDAD EN EL TIEMPO · Patinete × GPS", chartScooter: "Patinete", chartGps: "GPS",
      chartEmpty: "No hay muestras suficientes", chartGuide: "Línea de la velocidad actual", chartUpload: "Sube un archivo de paseo para ver el gráfico.",
      mapTitle: "Mapa del paseo", mapEmpty: "Sube un archivo de paseo para ver el recorrido en el mapa.",
      layerMap: "Mapa", layerSatellite: "Satélite",
      noTrack: "Este paseo no tiene recorrido GPS para mostrar en el mapa.",
      play: "Reproducir", pause: "Pausar", rate: "Velocidad de reproducción",
      invalid: "Este archivo no es una exportación de paseos de GT4 Dash.",
      extension: "Elige un archivo .gt4 exportado por GT4 Dash.",
      empty: "El archivo no contiene muestras de paseo.",
      loaded: "Archivo cargado.", ride: "Paseo", ridesOne: "1 paseo", ridesMany: "{n} paseos", seek: "Posición en el tiempo",
      time: "Hora", speedBle: "Velocidad del patinete", speedGps: "Velocidad del GPS",
      current: "Corriente", voltage: "Voltaje", motorTemp: "Temperatura del motor",
      motorMode: "Motor", single: "Único", dual: "Doble",
      duration: "Duración", distance: "Distancia", topBle: "Velocidad máxima del patinete",
      topGps: "Velocidad máxima del GPS", peakSingle: "Potencia máxima con motor único",
      peakDual: "Potencia máxima con dos motores", peakTemp: "Temperatura máxima",
      samples: "Muestras", trackPoints: "Puntos del recorrido",
      on: "Encendido", off: "Apagado",
      gears: ["Caminata", "ECO", "Equilibrado", "Deportivo", "Deportivo 2", "Deportivo 3"]
    },
    fr: {
      tag: "Visualiseur de trajets", back: "Retour", scooter: "Trottinette électrique",
      recorded: "Trajet enregistré", gear: "Vitesse", pitch: "Inclinaison", altitude: "Altitude", roll: "Roulis",
      battery: "Batterie", power: "Puissance", trip: "Trajet", light: "Phare", lock: "Verrou", cruise: "Régul.",
      brake: "Frein", fault: "Panne", searching: "RECHERCHE", uploadTitle: "Envoyer le fichier du trajet",
      uploadHelp: "Utilisez le fichier .gt4 créé par le bouton EXPORTER de l'historique des trajets de GT4 Dash.",
      dropTitle: "Choisir un fichier", dropSub: "ou déposez ici le fichier .gt4",
      privacy: "Le fichier est lu uniquement dans ce navigateur et n'est envoyé à aucun serveur.",
      chooseRide: "Trajet", telemetryTitle: "Données de télémétrie", summaryTitle: "Résumé du trajet",
      fullscreen: "Afficher en plein écran", exitFullscreen: "Quitter le plein écran",
      collapseUpload: "Réduire l'envoi du fichier", expandUpload: "Développer l'envoi du fichier",
      chartTitle: "VITESSE DANS LE TEMPS · Trottinette × GPS", chartScooter: "Trott.", chartGps: "GPS",
      chartEmpty: "Pas assez d'échantillons", chartGuide: "Ligne de la vitesse actuelle", chartUpload: "Envoyez un fichier de trajet pour voir le graphique.",
      mapTitle: "Carte du trajet", mapEmpty: "Envoyez un fichier de trajet pour voir le parcours sur la carte.",
      layerMap: "Carte", layerSatellite: "Satellite",
      noTrack: "Ce trajet n'a pas de trace GPS à afficher sur la carte.",
      play: "Lire", pause: "Pause", rate: "Vitesse de lecture",
      invalid: "Ce fichier n'est pas une exportation de trajets de GT4 Dash.",
      extension: "Choisissez un fichier .gt4 exporté par GT4 Dash.",
      empty: "Le fichier ne contient aucun échantillon de trajet.",
      loaded: "Fichier chargé.", ride: "Trajet", ridesOne: "1 trajet", ridesMany: "{n} trajets", seek: "Position dans le temps",
      time: "Heure", speedBle: "Vitesse de la trottinette", speedGps: "Vitesse GPS",
      current: "Courant", voltage: "Tension", motorTemp: "Température du moteur",
      motorMode: "Moteur", single: "Simple", dual: "Double",
      duration: "Durée", distance: "Distance", topBle: "Vitesse maximale de la trottinette",
      topGps: "Vitesse maximale GPS", peakSingle: "Puissance maximale en moteur simple",
      peakDual: "Puissance maximale avec deux moteurs", peakTemp: "Température maximale",
      samples: "Échantillons", trackPoints: "Points du tracé",
      on: "Allumé", off: "Éteint",
      gears: ["Marche", "ECO", "Équilibré", "Sport", "Sport 2", "Sport 3"]
    },
    zh: {
      tag: "行程查看器", back: "返回", scooter: "电动滑板车",
      recorded: "已记录行程", gear: "挡位", pitch: "俯仰", altitude: "海拔", roll: "侧倾",
      battery: "电池", power: "功率", trip: "里程", light: "大灯", lock: "锁车", cruise: "巡航",
      brake: "刹车", fault: "故障", searching: "定位中", uploadTitle: "上传行程文件",
      uploadHelp: "请使用 GT4 Dash 行程历史中“导出”按钮生成的 .gt4 文件。",
      dropTitle: "选择文件", dropSub: "或将 .gt4 文件拖到这里",
      privacy: "文件仅在此浏览器中读取，不会上传到任何服务器。",
      chooseRide: "行程", telemetryTitle: "遥测数据", summaryTitle: "行程摘要",
      fullscreen: "全屏显示", exitFullscreen: "退出全屏",
      collapseUpload: "收起文件上传", expandUpload: "展开文件上传",
      chartTitle: "速度曲线 · 滑板车 × GPS", chartScooter: "滑板车", chartGps: "GPS",
      chartEmpty: "采样数据不足", chartGuide: "当前速度线", chartUpload: "上传行程文件后即可查看图表。",
      mapTitle: "行程地图", mapEmpty: "上传行程文件后即可在地图上查看路线。",
      layerMap: "地图", layerSatellite: "卫星",
      noTrack: "此行程没有可在地图上显示的 GPS 轨迹。",
      play: "播放", pause: "暂停", rate: "播放速度",
      invalid: "此文件不是 GT4 Dash 的行程导出文件。",
      extension: "请选择 GT4 Dash 导出的 .gt4 文件。",
      empty: "文件中没有行程采样数据。",
      loaded: "文件已加载。", ride: "行程", ridesOne: "1 个行程", ridesMany: "{n} 个行程", seek: "时间位置",
      time: "时间", speedBle: "滑板车速度", speedGps: "GPS 速度",
      current: "电流", voltage: "电压", motorTemp: "电机温度",
      motorMode: "电机", single: "单电机", dual: "双电机",
      duration: "时长", distance: "距离", topBle: "滑板车最高速度",
      topGps: "GPS 最高速度", peakSingle: "单电机最高功率",
      peakDual: "双电机最高功率", peakTemp: "最高温度",
      samples: "采样数", trackPoints: "轨迹点数",
      on: "开启", off: "关闭",
      gears: ["步行", "ECO", "均衡", "运动", "运动 2", "运动 3"]
    }
  };

  var params = new URLSearchParams(location.search);
  var lang = (params.get("lang") || "").toLowerCase();
  if (!I18N[lang]) {
    var nav = (navigator.language || "pt").toLowerCase();
    lang = ["pt", "en", "es", "fr", "zh"].filter(function (code) { return nav.indexOf(code) === 0; })[0] || "pt";
  }
  var t = I18N[lang];
  var homePage = { pt: "pt.html", en: "en.html", es: "es.html", fr: "fr.html", zh: "zh.html" }[lang];

  function $(id) { return document.getElementById(id); }

  function applyLanguage() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = t.tag + " - GT4 Dash";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.querySelectorAll("#sim-lang [data-lang]").forEach(function (a) {
      if (a.getAttribute("data-lang") === lang) {
        var strong = document.createElement("strong");
        strong.textContent = a.textContent;
        strong.setAttribute("data-lang", lang);
        a.replaceWith(strong);
      }
    });
    $("back-link").href = homePage;
    document.querySelector(".sim-grid").setAttribute("aria-label", t.tag);
    $("dashboard").setAttribute("aria-label", { pt: "Painel principal", en: "Main dashboard", es: "Panel principal", fr: "Tableau de bord principal", zh: "主仪表盘" }[lang]);
    $("seek").setAttribute("aria-label", t.seek);
    $("rate").setAttribute("aria-label", t.rate);
    $("chart-guide").setAttribute("aria-label", t.chartGuide);
    $("chart-guide").setAttribute("title", t.chartGuide);
    $("speed-chart").setAttribute("aria-label", t.chartTitle);
    updateFullscreenButton();
    updateUploadToggle();
  }

  function updateUploadToggle() {
    var button = $("upload-toggle");
    if (!button) return;
    var collapsed = document.querySelector(".upload-panel").classList.contains("collapsed");
    var label = collapsed ? t.expandUpload : t.collapseUpload;
    button.setAttribute("aria-expanded", collapsed ? "false" : "true");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function setUploadCollapsed(collapsed) {
    document.querySelector(".upload-panel").classList.toggle("collapsed", collapsed);
    updateUploadToggle();
  }

  function fullscreenElement() {
    return document.fullscreenElement || document.webkitFullscreenElement || null;
  }

  function isDashboardFullscreen() {
    var root = document.documentElement;
    var active = fullscreenElement();
    return active === root || active === document.body || root.classList.contains("page-fullscreen-fallback");
  }

  function updateFullscreenButton() {
    var button = $("dash-fullscreen");
    if (!button) return;
    var active = isDashboardFullscreen();
    var label = active ? t.exitFullscreen : t.fullscreen;
    button.classList.toggle("is-fullscreen", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
  }

  function toggleDashboardFullscreen() {
    var root = document.documentElement;
    if (isDashboardFullscreen()) {
      if (fullscreenElement()) {
        var exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          var exiting = exit.call(document);
          if (exiting && exiting.catch) exiting.catch(function () {});
        }
      }
      root.classList.remove("page-fullscreen-fallback");
      updateFullscreenButton();
      fitDashboard();
      return;
    }
    var request = root.requestFullscreen || root.webkitRequestFullscreen;
    function usePageFallback() {
      root.classList.add("page-fullscreen-fallback");
      updateFullscreenButton();
      fitDashboard();
      if (state.map) state.map.invalidateSize();
    }
    if (request) {
      try {
        var entering = request.call(root);
        if (entering && entering.catch) {
          entering.catch(usePageFallback);
        }
      } catch (e) {
        usePageFallback();
      }
    } else {
      usePageFallback();
    }
    updateFullscreenButton();
    fitDashboard();
  }

  function num(value) {
    if (value === undefined || value === null) return null;
    var text = String(value).trim().replace(",", ".");
    if (!text) return null;
    var n = Number(text);
    return Number.isFinite(n) ? n : null;
  }

  function parseTime(value) {
    var text = String(value || "").trim();
    var m = text.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})(?:\.(\d+))?/);
    if (!m) {
      var parsed = Date.parse(text);
      return Number.isFinite(parsed) ? parsed : null;
    }
    return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6], m[7] ? Number(("0." + m[7]) * 1000) : 0).getTime();
  }

  function parseExport(text) {
    var lines = String(text || "").replace(/^\uFEFF/, "").split(/\r?\n/);
    var looksLikeExport = lines.some(function (line) {
      return /exporta[cç][aã]o de passeios/i.test(line) || /^---\s*passeio\s*#/i.test(line.trim()) || /^ts;speed_ble;/i.test(line.trim());
    });
    if (!looksLikeExport) return { error: "invalid", rides: [] };

    var rides = [];
    var current = null;
    var mode = null;
    var columns = [];

    function startRide(id) {
      current = { id: id, name: "", start: null, end: null, meta: {}, samples: [], track: [] };
      rides.push(current);
      mode = null;
    }

    lines.forEach(function (raw) {
      var line = raw.trim();
      if (!line) return;
      var header = line.match(/^---\s*passeio\s*#\s*(\d+)\s*---/i);
      if (header) {
        startRide(header[1]);
        return;
      }
      if (/^ts;speed_ble;/i.test(line)) {
        if (!current) startRide(String(rides.length + 1));
        columns = line.split(";");
        mode = "samples";
        return;
      }
      if (/^trilha_ts;lat;lng/i.test(line)) {
        if (!current) startRide(String(rides.length + 1));
        columns = line.split(";");
        mode = "track";
        return;
      }
      if (!current) return;
      if (mode === "samples" || mode === "track") {
        if (line.indexOf(";") < 0 || /^##/.test(line)) {
          mode = null;
        } else {
          var cells = line.split(";");
          var row = {};
          columns.forEach(function (name, i) { row[name.trim()] = cells[i]; });
          var ts = parseTime(row[columns[0]]);
          if (ts === null) return;
          if (mode === "samples") {
            var tempKey = columns.filter(function (name) { return /^motor_temp_/i.test(name); })[0];
            var battTempKey = columns.filter(function (name) { return /^battery_temp_/i.test(name); })[0];
            var fahrenheit = tempKey ? /_f$/i.test(tempKey) : false;
            var temp = tempKey ? num(row[tempKey]) : null;
            if (temp !== null && fahrenheit) temp = (temp - 32) * 5 / 9;
            current.samples.push({
              ts: ts,
              speed: num(row.speed_ble),
              gpsSpeed: num(row.speed_gps),
              pitch: num(row.pitch),
              roll: num(row.roll),
              battery: num(row.battery),
              voltage: num(row.voltage),
              power: num(row.power),
              current: num(row.current_a),
              gear: num(row.gear),
              headlight: num(row.headlight),
              singleMotor: num(row.single_motor),
              brake: num(row.brake),
              trip: num(row.trip_km),
              odometer: num(row.odometer_km),
              motorTemp: temp,
              tempFahrenheit: fahrenheit,
              batteryTemp: battTempKey ? num(row[battTempKey]) : null,
              fault: num(row.fault),
              locked: num(row.locked),
              cruise: num(row.cruise_active),
              accuracy: num(row.gps_accuracy_m),
              lat: num(row.gps_lat),
              lng: num(row.gps_lng),
              altitude: num(row.altitude_m)
            });
          } else {
            var lat = num(row.lat);
            var lng = num(row.lng);
            if (lat === null || lng === null || (lat === 0 && lng === 0)) return;
            current.track.push({
              ts: ts, lat: lat, lng: lng,
              accuracy: num(row.accuracy_m),
              speed: num(row.speed_gps),
              altitude: num(row.altitude_m),
              bearing: num(row.bearing)
            });
          }
          return;
        }
      }
      var start = line.match(/^inicio=(.*)$/i);
      var end = line.match(/^fim=(.*)$/i);
      if (start) current.start = parseTime(start[1]);
      if (end && end[1]) current.end = parseTime(end[1]);
      var rideName = line.match(/^nome=(.*)$/i);
      if (rideName) current.name = rideName[1].trim().slice(0, 60);
      if (/^dist_km=/i.test(line)) {
        line.split(";").forEach(function (part) {
          var pair = part.trim().split("=");
          if (pair.length === 2) current.meta[pair[0].trim()] = num(pair[1]);
        });
      }
    });

    rides = rides.filter(function (ride) { return ride.samples.length || ride.track.length; });
    rides.forEach(function (ride) {
      ride.samples.sort(function (a, b) { return a.ts - b.ts; });
      ride.track.sort(function (a, b) { return a.ts - b.ts; });
      if (!ride.track.length) {
        ride.track = ride.samples.filter(function (s) {
          return s.lat !== null && s.lng !== null && !(s.lat === 0 && s.lng === 0);
        }).map(function (s) {
          return { ts: s.ts, lat: s.lat, lng: s.lng, accuracy: s.accuracy, speed: s.gpsSpeed, altitude: s.altitude, bearing: null };
        });
        ride.trackFromSamples = true;
      }
    });
    if (!rides.length) return { error: "empty", rides: [] };
    return { error: null, rides: rides };
  }

  var state = {
    rides: [],
    ride: null,
    position: 0,
    playing: false,
    rate: 4,
    lastFrame: 0,
    map: null,
    future: null,
    played: null,
    marker: null,
    startMarker: null,
    endMarker: null
  };

  function fmt(value, digits, suffix) {
    if (value === null || value === undefined || !Number.isFinite(value)) return "-";
    var text = value.toFixed(digits === undefined ? 1 : digits);
    if (lang !== "en" && lang !== "zh") text = text.replace(".", ",");
    return suffix ? text + " " + suffix : text;
  }

  function clock(ms) {
    var total = Math.max(0, Math.floor(ms / 1000));
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    var mm = (h ? String(m).padStart(2, "0") : String(m));
    return (h ? h + ":" : "") + mm + ":" + String(s).padStart(2, "0");
  }

  function timeLabel(ts) {
    var d = new Date(ts);
    function p(n) { return String(n).padStart(2, "0"); }
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear() + " " + p(d.getHours()) + ":" + p(d.getMinutes()) + ":" + p(d.getSeconds());
  }

  function rideBounds(ride) {
    var times = [];
    if (ride.samples.length) times.push(ride.samples[0].ts, ride.samples[ride.samples.length - 1].ts);
    if (ride.track.length) times.push(ride.track[0].ts, ride.track[ride.track.length - 1].ts);
    if (ride.start) times.push(ride.start);
    if (ride.end) times.push(ride.end);
    return { start: Math.min.apply(null, times), end: Math.max.apply(null, times) };
  }

  function sampleAt(list, ts) {
    if (!list.length) return null;
    var lo = 0;
    var hi = list.length - 1;
    if (ts <= list[0].ts) return list[0];
    if (ts >= list[hi].ts) return list[hi];
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (list[mid].ts <= ts) lo = mid; else hi = mid;
    }
    return list[lo];
  }

  function indexAt(list, ts) {
    var lo = 0;
    var hi = list.length - 1;
    if (!list.length || ts <= list[0].ts) return 0;
    if (ts >= list[hi].ts) return hi;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (list[mid].ts <= ts) lo = mid; else hi = mid;
    }
    return lo;
  }

  function trackPosition(track, ts) {
    if (!track.length) return null;
    var i = indexAt(track, ts);
    var a = track[i];
    var b = track[Math.min(i + 1, track.length - 1)];
    if (b.ts <= a.ts || ts <= a.ts) return { lat: a.lat, lng: a.lng, index: i, bearing: a.bearing };
    var f = Math.min(1, Math.max(0, (ts - a.ts) / (b.ts - a.ts)));
    var bearing = a.bearing;
    if (bearing === null || bearing === undefined) {
      var dy = b.lat - a.lat;
      var dx = (b.lng - a.lng) * Math.cos(a.lat * Math.PI / 180);
      if (Math.abs(dx) + Math.abs(dy) > 1e-9) bearing = Math.atan2(dx, dy) * 180 / Math.PI;
    }
    return {
      lat: a.lat + (b.lat - a.lat) * f,
      lng: a.lng + (b.lng - a.lng) * f,
      index: i,
      fraction: f,
      bearing: bearing
    };
  }

  function gearDisplayName(gear) {
    if (gear === null || gear === undefined || gear === "") return "-";
    var index = Number(gear);
    if (Number.isFinite(index) && t.gears[index]) return t.gears[index];
    return t.gear + " " + gear;
  }

  function tempColor(tempC) {
    if (tempC === null || tempC === undefined || tempC <= 45) return "#19D3F0";
    if (tempC < 60) return "#16A34A";
    if (tempC < 75) return "#84CC16";
    if (tempC < 85) return "#EAB308";
    if (tempC < 90) return "#F97316";
    if (tempC < 100) return "#DC2626";
    return "#991B1B";
  }

  function displayTemp(sample) {
    if (!sample || sample.motorTemp === null) return "-";
    if (sample.tempFahrenheit) return Math.round(sample.motorTemp * 9 / 5 + 32) + " °F";
    return Math.round(sample.motorTemp) + " °C";
  }

  function signedDeg(value) {
    var rounded = Math.round(value);
    if (rounded === 0) return "+0°";
    return (rounded > 0 ? "+" : "") + rounded + "°";
  }

  function centerGpsQuality() {
    var text = $("gps-accuracy");
    var led = $("gps-led");
    var width = 0;
    try { width = text.getComputedTextLength(); } catch (e) { width = text.textContent.length * 7; }
    var ledR = 4;
    var gap = 6;
    var start = 110 - (ledR * 2 + gap + width) / 2;
    led.setAttribute("cx", (start + ledR).toFixed(1));
    text.setAttribute("x", (start + ledR * 2 + gap).toFixed(1));
  }

  function polar(cx, cy, r, angleDeg) {
    var a = angleDeg * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }

  function arcPath(cx, cy, r, start, end) {
    var s = polar(cx, cy, r, start);
    var e = polar(cx, cy, r, end);
    var large = end - start > 180 ? 1 : 0;
    return "M " + s[0].toFixed(2) + " " + s[1].toFixed(2) + " A " + r + " " + r + " 0 " + large + " 1 " + e[0].toFixed(2) + " " + e[1].toFixed(2);
  }

  var GAUGES = {
    main: { cx: 150, cy: 145, r: 112, start: 150, sweep: 240, max: 80, step: 10, minor: 5, track: "main-track", arc: "main-arc", ticks: "main-ticks", needle: "main-needle", labelSize: 13, labelInset: 34, majorInset: 20, minorInset: 11, tickOuter: 4, needleInset: 38 },
    gps: { cx: 110, cy: 116, r: 84, start: 150, sweep: 240, max: 80, step: 20, minor: 10, track: "gps-track", arc: "gps-arc", ticks: "gps-ticks", needle: "gps-needle", labelSize: 14, labelInset: 28, majorInset: 17, minorInset: 11, tickOuter: 4, needleInset: 24 }
  };

  function svgEl(name) {
    return document.createElementNS("http://www.w3.org/2000/svg", name);
  }

  function mixColor(a, b, f) {
    var pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
    var pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
    return "#" + pa.map(function (c, i) {
      var v = Math.round(c + (pb[i] - c) * f);
      return ("0" + v.toString(16)).slice(-2);
    }).join("");
  }

  // Degradê circular do anel do app: ciano, azul, azul-claro, laranja e ciano.
  function sweepColor(position) {
    var stops = [[0, "#19d3f0"], [0.25, "#1687ff"], [0.5, "#87dfff"], [0.78, "#ff7a00"], [1, "#19d3f0"]];
    for (var i = 1; i < stops.length; i++) {
      if (position <= stops[i][0]) {
        var f = (position - stops[i - 1][0]) / (stops[i][0] - stops[i - 1][0]);
        return mixColor(stops[i - 1][1], stops[i][1], f);
      }
    }
    return "#19d3f0";
  }

  function setupGauge(g) {
    var track = $(g.track);
    track.setAttribute("d", arcPath(g.cx, g.cy, g.r, g.start, g.start + g.sweep));
    if (g === GAUGES.main) {
      track.setAttribute("stroke", "none");
      var old = document.getElementById("main-sweep");
      if (old) old.remove();
      var sweepGroup = svgEl("g");
      sweepGroup.id = "main-sweep";
      sweepGroup.setAttribute("filter", "url(#glow)");
      var segments = 48;
      for (var s = 0; s < segments; s++) {
        var a0 = g.start + g.sweep * s / segments;
        var a1 = g.start + g.sweep * (s + 1) / segments + 0.35;
        var seg = svgEl("path");
        seg.setAttribute("d", arcPath(g.cx, g.cy, g.r, a0, Math.min(a1, g.start + g.sweep)));
        seg.setAttribute("class", "gauge-track");
        seg.setAttribute("stroke", sweepColor((s + 0.5) / segments));
        sweepGroup.appendChild(seg);
      }
      track.parentNode.insertBefore(sweepGroup, track.nextSibling);
      var inner = $("main-inner");
      inner.setAttribute("d", arcPath(g.cx, g.cy, g.r - 11, g.start, g.start + g.sweep));
    }
    var group = $(g.ticks);
    group.innerHTML = "";
    for (var v = 0; v <= g.max; v += g.minor) {
      var angle = g.start + g.sweep * v / g.max;
      var major = v % g.step === 0;
      var p1 = polar(g.cx, g.cy, g.r - (major ? g.majorInset : g.minorInset), angle);
      var p2 = polar(g.cx, g.cy, g.r - g.tickOuter, angle);
      var line = svgEl("line");
      line.setAttribute("x1", p1[0]); line.setAttribute("y1", p1[1]);
      line.setAttribute("x2", p2[0]); line.setAttribute("y2", p2[1]);
      line.setAttribute("class", major ? "tick" : "tick minor");
      group.appendChild(line);
      if (!major) continue;
      var lp = polar(g.cx, g.cy, g.r - g.labelInset, angle);
      var label = svgEl("text");
      label.setAttribute("x", lp[0]);
      label.setAttribute("y", lp[1] + 4);
      label.setAttribute("class", "tick-label");
      label.setAttribute("font-size", g.labelSize);
      label.textContent = v;
      group.appendChild(label);
    }
  }

  function setGauge(g, value) {
    var v = Math.max(0, Math.min(g.max, value || 0));
    var end = g.start + Math.max(0.01, g.sweep * v / g.max);
    var arc = $(g.arc);
    arc.setAttribute("d", arcPath(g.cx, g.cy, g.r, g.start, end));
    arc.style.opacity = v / g.max > (g === GAUGES.main ? 0.002 : 0.01) ? "1" : "0";
    var angle = g.start + g.sweep * v / g.max;
    var tip = polar(g.cx, g.cy, g.r - g.needleInset, angle);
    var needle = $(g.needle);
    needle.setAttribute("x1", g.cx);
    needle.setAttribute("y1", g.cy);
    needle.setAttribute("x2", tip[0]);
    needle.setAttribute("y2", tip[1]);
    if (g === GAUGES.main) setSpeedZone(v);
  }

  function speedZone(speed) {
    if (speed <= 10) return null;
    var base;
    if (speed < 25) base = mixColor("#2eff7a", "#ff7a00", (speed - 10) / 15);
    else if (speed < 45) base = mixColor("#ff7a00", "#ff3b30", (speed - 25) / 20);
    else base = "#ff3b30";
    var alpha;
    if (speed < 13) alpha = (speed - 10) / 3 * 170;
    else if (speed < 45) alpha = 170 + (speed - 13) / 32 * 30;
    else alpha = 200;
    return { color: base, alpha: alpha / 255 };
  }

  function setSpeedZone(speed) {
    var zone = speedZone(speed);
    var s0 = $("zone-stop-0");
    var s1 = $("zone-stop-1");
    if (!zone) {
      s0.setAttribute("stop-opacity", "0");
      s1.setAttribute("stop-opacity", "0");
      return;
    }
    s0.setAttribute("stop-color", zone.color);
    s1.setAttribute("stop-color", zone.color);
    s0.setAttribute("stop-opacity", zone.alpha.toFixed(3));
    s1.setAttribute("stop-opacity", (zone.alpha * 0.3).toFixed(3));
  }

  function rgba(hex, alpha) {
    return "rgba(" + parseInt(hex.slice(1, 3), 16) + "," + parseInt(hex.slice(3, 5), 16) + "," + parseInt(hex.slice(5, 7), 16) + "," + alpha.toFixed(3) + ")";
  }

  function setCardColor(id, color, tint, fraction) {
    var card = $(id);
    card.style.setProperty("--accent", color);
    if (tint && fraction > 0) {
      card.style.backgroundImage = "linear-gradient(" + rgba(tint, fraction) + ", " + rgba(tint, fraction) + "), linear-gradient(180deg, #0b1b2a, #07111c)";
    } else {
      card.style.backgroundImage = "";
    }
  }

  function setBatteryCard(value) {
    if (value === null || value === undefined) {
      setCardColor("card-battery", "#3de04a", null, 0);
      return;
    }
    if (value >= 70) setCardColor("card-battery", "#3de04a", "#3de04a", 0.15);
    else if (value >= 50) setCardColor("card-battery", "#ff7a00", "#ff7a00", 0.22);
    else setCardColor("card-battery", "#ff4d4d", "#ff4d4d", 0.30);
  }

  function setPowerCard(watts, singleMotor) {
    if (watts === null || watts === undefined) {
      setCardColor("card-power", "#19d3f0", null, 0);
      return;
    }
    if (watts < 0) {
      setCardColor("card-power", "#3de04a", "#3de04a", 0.16);
      return;
    }
    var peak = singleMotor === 1 ? 1200 : 2400;
    var zone = speedZone(watts / peak * 45);
    if (!zone) {
      setCardColor("card-power", "#19d3f0", null, 0);
      return;
    }
    setCardColor("card-power", zone.color, zone.color, 0.12 + zone.alpha * 0.16);
  }

  function setRows(target, rows) {
    target.innerHTML = "";
    rows.forEach(function (row) {
      var dt = document.createElement("dt");
      var dd = document.createElement("dd");
      dt.textContent = row[0];
      dd.textContent = row[1];
      if (row[2]) dd.style.color = row[2];
      target.appendChild(dt);
      target.appendChild(dd);
    });
  }

  function setBars(id, ratio, count) {
    var el = $(id);
    el.innerHTML = "";
    var filled = Math.round(Math.max(0, Math.min(1, ratio || 0)) * count);
    for (var i = 0; i < count; i++) {
      var bar = document.createElement("i");
      if (i < filled) bar.className = "on";
      el.appendChild(bar);
    }
  }

  function setChip(id, on, alert) {
    var el = $(id);
    el.classList.toggle("on", !!on && !alert);
    el.classList.toggle("alert", !!alert);
  }

  function maxOf(list, pick, filter) {
    var best = null;
    list.forEach(function (item) {
      if (filter && !filter(item)) return;
      var v = pick(item);
      if (v === null || v === undefined || !Number.isFinite(v)) return;
      if (best === null || v > best) best = v;
    });
    return best;
  }

  function distanceKm(track) {
    var total = 0;
    for (var i = 1; i < track.length; i++) {
      var a = track[i - 1], b = track[i];
      var dLat = (b.lat - a.lat) * Math.PI / 180;
      var dLng = (b.lng - a.lng) * Math.PI / 180;
      var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
      total += 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
    }
    return total;
  }

  function sprintTime(samples, untilTs) {
    // Mesma regra do aplicativo: começa a partir de 3 km/h, termina em 40 km/h
    // e só rearma depois de cair abaixo de 5 km/h. Mostra a medição em andamento
    // ou a última concluída até o instante reproduzido.
    var phase = "IDLE";
    var start = 0;
    var last = null;
    var live = null;
    for (var i = 0; i < samples.length; i++) {
      var s = samples[i];
      if (untilTs !== undefined && s.ts > untilTs) break;
      if (s.speed === null) continue;
      var speed = s.speed;
      if (speed < 5) {
        phase = "IDLE";
        live = null;
      } else if (phase === "IDLE" && speed >= 3) {
        phase = "TIMING";
        start = s.ts;
        live = 0;
      } else if (phase === "TIMING") {
        var elapsed = (s.ts - start) / 1000;
        if (speed >= 40) {
          last = elapsed;
          live = null;
          phase = "DONE";
        } else {
          live = elapsed;
        }
      }
    }
    return live !== null ? live : last;
  }

  function renderSummary(ride) {
    var bounds = rideBounds(ride);
    var distance = ride.meta.dist_km;
    if (distance === null || distance === undefined) distance = distanceKm(ride.track);
    var topBle = maxOf(ride.samples, function (s) { return s.speed; });
    var topGps = maxOf(ride.samples, function (s) { return s.gpsSpeed; });
    if (topGps === null) topGps = maxOf(ride.track, function (p) { return p.speed; });
    var peakSingle = maxOf(ride.samples, function (s) { return s.power; }, function (s) { return s.singleMotor === 1; });
    var peakDual = maxOf(ride.samples, function (s) { return s.power; }, function (s) { return s.singleMotor === 0; });
    var peakTemp = maxOf(ride.samples, function (s) { return s.motorTemp; });
    var fahrenheit = ride.samples.some(function (s) { return s.tempFahrenheit; });
    var tempText = peakTemp === null ? "-" : (fahrenheit ? Math.round(peakTemp * 9 / 5 + 32) + " °F" : Math.round(peakTemp) + " °C");
    setRows($("summary"), [
      [t.time, timeLabel(bounds.start)],
      [t.duration, clock(bounds.end - bounds.start)],
      [t.distance, fmt(distance, 2, "km")],
      [t.topBle, fmt(topBle, 1, "km/h")],
      [t.topGps, fmt(topGps, 1, "km/h")],
      [t.peakSingle, fmt(peakSingle, 0, "W")],
      [t.peakDual, fmt(peakDual, 0, "W")],
      [t.peakTemp, tempText, peakTemp === null ? null : tempColor(peakTemp)],
      [t.samples, String(ride.samples.length)],
      [t.trackPoints, String(ride.trackFromSamples ? 0 : ride.track.length)]
    ]);
    $("main-top").textContent = fmt(topBle || 0, 1);
    $("gps-top").textContent = fmt(topGps || 0, 0);
  }

  function ensureMap() {
    if (state.map || typeof L === "undefined") return state.map;
    state.map = L.map("map", {
      zoomControl: true,
      attributionControl: true,
      fadeAnimation: false,
      zoomAnimation: false,
      markerZoomAnimation: false
    });
    state.map.zoomControl.setPosition("topright");
    state.map.on("zoomstart dragstart", function () { state.mapBusy = true; });
    state.map.on("zoomend moveend", function () {
      state.mapBusy = false;
      if (state.pendingCenter && state.marker) {
        var pending = state.pendingCenter;
        state.pendingCenter = null;
        state.map.setView(pending, state.map.getZoom(), { animate: false });
      }
    });
    var tileOptions = {
      maxZoom: 19,
      updateWhenIdle: false,
      updateWhenZooming: false,
      keepBuffer: 4
    };
    var street = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", Object.assign({
      attribution: "&copy; OpenStreetMap"
    }, tileOptions));
    var imagery = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", Object.assign({
      attribution: "Imagens &copy; Esri, Maxar, Earthstar Geographics e comunidade GIS"
    }, tileOptions));
    var labels = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}", Object.assign({
      attribution: "Nomes &copy; Esri"
    }, tileOptions));
    state.tileLayers = [street, imagery, labels];
    state.tileLayers.forEach(retryFailedTiles);
    var satellite = L.layerGroup([imagery, labels]);
    state.map.on("zoomend baselayerchange", function () {
      scheduleRoutePreload();
    });
    street.addTo(state.map);
    var layers = {};
    layers[t.layerMap] = street;
    layers[t.layerSatellite] = satellite;
    L.control.layers(layers, null, { position: "topleft", collapsed: false }).addTo(state.map);
    state.map.setView([-15.8, -47.9], 4);
    return state.map;
  }

  function scooterIcon(bearing) {
    var rotation = bearing === null || bearing === undefined ? 0 : bearing;
    var svg = '<div class="scooter-wrap"><svg viewBox="0 0 64 64" style="transform: rotate(' + rotation + 'deg)">' +
      '<path d="M32 6 L40 18 L24 18 Z" fill="#FF7A00" stroke="#5A2A00" stroke-width="1.2"/>' +
      '<rect x="27" y="16" width="10" height="30" rx="3.5" fill="#FF7A00" stroke="#5A2A00" stroke-width="1.4"/>' +
      '<circle cx="32" cy="20" r="5.5" fill="#19D3F0" stroke="#063038" stroke-width="1.4"/>' +
      '<circle cx="32" cy="46" r="5.5" fill="#19D3F0" stroke="#063038" stroke-width="1.4"/>' +
      '<rect x="20" y="12" width="24" height="4.5" rx="2" fill="#E86800" stroke="#5A2A00" stroke-width="1"/>' +
      '</svg></div>';
    return L.divIcon({ className: "scooter-icon", html: svg, iconSize: [40, 40], iconAnchor: [20, 20] });
  }

  function clearMapLayers() {
    [state.future, state.played, state.marker, state.startMarker, state.endMarker].forEach(function (layer) {
      if (layer && state.map) state.map.removeLayer(layer);
    });
    state.future = state.played = state.marker = state.startMarker = state.endMarker = null;
  }

  function drawTrack(ride) {
    var map = ensureMap();
    var empty = $("map-empty");
    clearMapLayers();
    if (!ride.track.length || !map) {
      empty.hidden = false;
      empty.textContent = ride.samples.length ? t.noTrack : t.mapEmpty;
      return;
    }
    empty.hidden = true;
    var latlngs = ride.track.map(function (p) { return [p.lat, p.lng]; });
    state.future = L.polyline(latlngs, { color: "#19D3F0", weight: 4, opacity: 0.3 }).addTo(map);
    state.played = L.polyline([], { color: "#19D3F0", weight: 5, opacity: 0.95 }).addTo(map);
    state.startMarker = L.circleMarker(latlngs[0], { radius: 6, color: "#3DE04A", fillColor: "#3DE04A", fillOpacity: 1 }).addTo(map);
    state.endMarker = L.circleMarker(latlngs[latlngs.length - 1], { radius: 6, color: "#FF7A00", fillColor: "#FF7A00", fillOpacity: 1 }).addTo(map);
    state.marker = L.marker(latlngs[0], { icon: scooterIcon(0), interactive: false }).addTo(map);
    map.invalidateSize();
    map.fitBounds(state.future.getBounds(), { padding: [28, 28], animate: false });
    scheduleRoutePreload();
  }

  var tilePreload = {
    requested: {},
    images: [],
    queue: [],
    active: 0,
    timer: null,
    limit: 700
  };

  function retryFailedTiles(layer) {
    layer.on("tileerror", function (event) {
      var tile = event.tile;
      if (!tile) return;
      var tries = Number(tile.getAttribute("data-retry") || 0);
      if (tries >= 2) return;
      tile.setAttribute("data-retry", String(tries + 1));
      var src = tile.getAttribute("src");
      setTimeout(function () {
        if (!src || !tile.isConnected) return;
        tile.src = src;
      }, 400 * (tries + 1));
    });
  }

  function tileUrlFor(layer, coords) {
    var template = layer._url || "";
    var subdomains = layer.options.subdomains;
    if (typeof subdomains === "string") subdomains = subdomains.split("");
    var subdomain = subdomains && subdomains.length ? subdomains[Math.abs(coords.x + coords.y) % subdomains.length] : "";
    return template
      .replace("{s}", subdomain)
      .replace("{z}", String(coords.z))
      .replace("{x}", String(coords.x))
      .replace("{y}", String(coords.y))
      .replace("{r}", "");
  }

  function tileCoords(lat, lng, zoom) {
    var n = Math.pow(2, zoom);
    var latRad = lat * Math.PI / 180;
    var x = Math.floor((lng + 180) / 360 * n);
    var y = Math.floor((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n);
    return { x: Math.max(0, Math.min(n - 1, x)), y: Math.max(0, Math.min(n - 1, y)), z: zoom };
  }

  function scheduleRoutePreload() {
    if (tilePreload.timer) clearTimeout(tilePreload.timer);
    tilePreload.timer = setTimeout(preloadRouteTiles, 250);
  }

  function preloadRouteTiles() {
    tilePreload.timer = null;
    var map = state.map;
    var ride = state.ride;
    if (!map || !ride || !ride.track.length || !state.tileLayers) return;
    var zoom = Math.round(map.getZoom());
    if (zoom < 10) return;
    var keys = {};
    var coordsList = [];
    function add(x, y) {
      var n = Math.pow(2, zoom);
      if (x < 0 || y < 0 || x >= n || y >= n) return;
      var key = zoom + "/" + x + "/" + y;
      if (keys[key]) return;
      keys[key] = true;
      coordsList.push({ x: x, y: y, z: zoom });
    }
    var current = state.marker ? state.marker.getLatLng() : null;
    var startIndex = 0;
    if (current) {
      var nearest = 0;
      var nearestDist = Infinity;
      for (var i = 0; i < ride.track.length; i++) {
        var dLat = ride.track[i].lat - current.lat;
        var dLng = ride.track[i].lng - current.lng;
        var dist = dLat * dLat + dLng * dLng;
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = i;
        }
      }
      startIndex = nearest;
    }
    var ordered = ride.track.slice(startIndex).concat(ride.track.slice(0, startIndex));
    var bounds = map.getBounds().pad(0.6);
    ordered.forEach(function (point) {
      var c = tileCoords(point.lat, point.lng, zoom);
      var radius = bounds.contains([point.lat, point.lng]) ? 2 : 1;
      for (var dx = -radius; dx <= radius; dx++) {
        for (var dy = -radius; dy <= radius; dy++) add(c.x + dx, c.y + dy);
      }
    });
    var center = map.getCenter();
    var cc = tileCoords(center.lat, center.lng, zoom);
    for (var ox = -3; ox <= 3; ox++) {
      for (var oy = -3; oy <= 3; oy++) add(cc.x + ox, cc.y + oy);
    }

    coordsList.forEach(function (coords) {
      state.tileLayers.forEach(function (layer) {
        var url = tileUrlFor(layer, coords);
        if (!url || tilePreload.requested[url]) return;
        tilePreload.requested[url] = true;
        tilePreload.queue.push(url);
      });
    });
    if (tilePreload.queue.length > tilePreload.limit) {
      tilePreload.queue.length = tilePreload.limit;
    }
    pumpTilePreload();
  }

  function pumpTilePreload() {
    while (tilePreload.active < 4 && tilePreload.queue.length) {
      var url = tilePreload.queue.shift();
      tilePreload.active++;
      var image = new Image();
      tilePreload.images.push(image);
      if (tilePreload.images.length > 900) tilePreload.images.splice(0, tilePreload.images.length - 900);
      var done = function () {
        tilePreload.active--;
        pumpTilePreload();
      };
      image.onload = done;
      image.onerror = done;
      image.decoding = "async";
      image.src = url;
    }
  }

  function updateMap(ride, ts) {
    if (!state.marker || !ride.track.length) return;
    var pos = trackPosition(ride.track, ts);
    if (!pos) return;
    state.marker.setLatLng([pos.lat, pos.lng]);
    state.marker.setIcon(scooterIcon(pos.bearing));
    var played = ride.track.slice(0, pos.index + 1).map(function (p) { return [p.lat, p.lng]; });
    played.push([pos.lat, pos.lng]);
    state.played.setLatLngs(played);
    centerOnScooter(pos.lat, pos.lng);
    if (!state.lastPreloadAt || Math.abs(ts - state.lastPreloadAt) > 15000) {
      state.lastPreloadAt = ts;
      scheduleRoutePreload();
    }
  }

  function centerOnScooter(lat, lng) {
    if (!state.map) return;
    if (state.mapBusy) {
      state.pendingCenter = [lat, lng];
      return;
    }
    state.pendingCenter = null;
    var center = state.map.getCenter();
    if (Math.abs(center.lat - lat) < 1e-9 && Math.abs(center.lng - lng) < 1e-9) return;
    state.map.setView([lat, lng], state.map.getZoom(), { animate: false });
  }

  var chartView = { t0: 0, t1: 1, left: 0, right: 1 };
  var showSpeedGuide = true;

  function chartTimeStep(spanMs, maxTicks) {
    var slots = Math.max(2, (maxTicks || 5) - 1);
    var raw = Math.max(spanMs, 1) / slots;
    var steps = [1000, 2000, 5000, 10000, 15000, 20000, 30000, 60000, 120000, 300000, 600000, 900000, 1800000];
    for (var i = 0; i < steps.length; i++) if (steps[i] >= raw) return steps[i];
    return steps[steps.length - 1];
  }

  function chartTimeTicks(viewStart, viewEnd, origin, maxTicks) {
    if (viewEnd <= viewStart) return [];
    var step = chartTimeStep(viewEnd - viewStart, maxTicks || 5);
    var rel = Math.ceil(((viewStart - origin) / step) - 1e-9) * step;
    if (rel < 0) rel = 0;
    var out = [];
    var guard = 0;
    while (origin + rel <= viewEnd + 0.5 && guard++ < 32) {
      if (origin + rel >= viewStart - 0.5) out.push(origin + rel);
      rel += step;
    }
    return out;
  }

  function formatChartElapsed(elapsedMs) {
    var sec = Math.max(0, Math.floor(elapsedMs / 1000));
    var h = Math.floor(sec / 3600);
    var m = Math.floor((sec % 3600) / 60);
    var s = sec % 60;
    function p(n) { return String(n).padStart(2, "0"); }
    return h > 0 ? h + ":" + p(m) + ":" + p(s) : m + ":" + p(s);
  }

  function drawSpeedChart() {
    var canvas = $("speed-chart");
    if (!canvas) return;
    var cssW = canvas.clientWidth;
    var cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;
    var dpr = window.devicePixelRatio || 1;
    var pxW = Math.round(cssW * dpr);
    var pxH = Math.round(cssH * dpr);
    if (canvas.width !== pxW || canvas.height !== pxH) {
      canvas.width = pxW;
      canvas.height = pxH;
    }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    ctx.fillStyle = "#05090f";
    ctx.fillRect(0, 0, cssW, cssH);

    var compact = cssH < 130;
    var left = compact ? 24 : 28;
    var right = cssW - (compact ? 6 : 8);
    var top = compact ? 16 : 18;
    var bottom = cssH - (compact ? 16 : 18);
    if (right <= left || bottom <= top) return;
    chartView.left = left;
    chartView.right = right;

    var maxSpeed = 80;
    var font = compact ? 9 : 10;
    ctx.font = font + "px \"Segoe UI\", system-ui, sans-serif";
    ctx.textBaseline = "alphabetic";
    ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var gy = bottom - (bottom - top) * (i / 4);
      ctx.strokeStyle = "#2a3440";
      ctx.beginPath();
      ctx.moveTo(left, gy);
      ctx.lineTo(right, gy);
      ctx.stroke();
      ctx.fillStyle = "#6c7a8c";
      ctx.textAlign = "left";
      ctx.fillText(String(Math.round(i * maxSpeed / 4)), 3, gy + 3);
    }

    var ride = state.ride;
    var list = ride ? ride.samples : [];

    function legend(x, color, text) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 8);
      ctx.lineTo(x + 12, 8);
      ctx.stroke();
      ctx.fillStyle = "#b7c6d6";
      ctx.font = font + "px \"Segoe UI\", system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(text, x + 16, 11);
      return x + 16 + ctx.measureText(text).width + 12;
    }
    var lx = left;
    lx = legend(lx, "#19d3f0", t.chartScooter);
    legend(lx, "#ff7a00", t.chartGps);

    if (!ride) {
      ctx.fillStyle = "#6c7a8c";
      ctx.textAlign = "center";
      ctx.font = (compact ? 10 : 11) + "px \"Segoe UI\", system-ui, sans-serif";
      var emptyText = t.chartUpload;
      var maxText = right - left - 8;
      if (ctx.measureText(emptyText).width > maxText) {
        var words = emptyText.split(" ");
        var lines = [""];
        words.forEach(function (word) {
          var line = lines[lines.length - 1];
          var next = line ? line + " " + word : word;
          if (ctx.measureText(next).width > maxText && line) lines.push(word);
          else lines[lines.length - 1] = next;
        });
        lines.forEach(function (line, idx) {
          ctx.fillText(line, (left + right) / 2, (top + bottom) / 2 + (idx - (lines.length - 1) / 2) * 14);
        });
      } else {
        ctx.fillText(emptyText, (left + right) / 2, (top + bottom) / 2);
      }
      chartView.t0 = 0;
      chartView.t1 = 1;
      return;
    }

    var bounds = rideBounds(ride);
    var tripStart = list.length ? list[0].ts : bounds.start;
    var tripEnd = Math.max(list.length ? list[list.length - 1].ts : bounds.end, tripStart + 1);
    var tripSpan = tripEnd - tripStart;
    var windowMs = 45000;
    var win = tripSpan <= windowMs ? tripSpan : windowMs;
    var cursor = Math.max(tripStart, Math.min(tripEnd, bounds.start + state.position));
    var viewStart = win >= tripSpan ? tripStart : cursor - 0.25 * win;
    viewStart = Math.max(tripStart, Math.min(tripEnd - win, viewStart));
    var t0 = viewStart;
    var t1 = viewStart + win;
    chartView.t0 = t0;
    chartView.t1 = t1;

    function xOf(ts) { return left + ((ts - t0) / (t1 - t0)) * (right - left); }
    function ySpeed(v) {
      var value = Math.max(0, Math.min(maxSpeed, v));
      return bottom - (value / maxSpeed) * (bottom - top);
    }

    if (list.length < 2) {
      ctx.fillStyle = "#6c7a8c";
      ctx.textAlign = "center";
      ctx.fillText(t.chartEmpty, (left + right) / 2, (top + bottom) / 2);
    } else {
      ctx.save();
      ctx.beginPath();
      ctx.rect(left, top, right - left, bottom - top);
      ctx.clip();

      var cx = Math.max(left, Math.min(right, xOf(Math.max(t0, Math.min(t1, cursor)))));
      ctx.fillStyle = "rgba(25, 211, 240, 0.2)";
      ctx.fillRect(left, top, cx - left, bottom - top);

      function drawSeries(color, pick) {
        ctx.beginPath();
        var started = false;
        var prev = null;
        var stopped = false;
        for (var n = 0; n < list.length && !stopped; n++) {
          var s = list[n];
          var value = pick(s);
          if (value === null || value === undefined || !Number.isFinite(value)) {
            prev = s;
            continue;
          }
          var yv = ySpeed(value);
          var inWin = s.ts >= t0 && s.ts <= t1;
          var prevIn = prev && prev.ts >= t0 && prev.ts <= t1;
          var crosses = prev && prev.ts < t0 && s.ts > t1;
          if (inWin || prevIn || crosses) {
            var x = xOf(s.ts);
            if (!started) {
              var py = prev && prev.ts < t0 ? pick(prev) : null;
              if (py !== null && py !== undefined && Number.isFinite(py)) {
                ctx.moveTo(xOf(prev.ts), ySpeed(py));
                ctx.lineTo(x, yv);
              } else {
                ctx.moveTo(x, yv);
              }
              started = true;
            } else {
              ctx.lineTo(x, yv);
            }
          } else if (started && s.ts > t1) {
            ctx.lineTo(xOf(s.ts), yv);
            stopped = true;
          }
          prev = s;
        }
        if (started) {
          ctx.strokeStyle = color;
          ctx.lineWidth = 2;
          ctx.lineJoin = "round";
          ctx.shadowColor = color;
          ctx.shadowBlur = 4;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }

      drawSeries("#19d3f0", function (s) { return s.speed; });
      drawSeries("#ff7a00", function (s) { return s.gpsSpeed; });

      var current = sampleAt(list, cursor);
      var currentSpeed = current && current.speed !== null && current.speed !== undefined ? current.speed : null;
      if (showSpeedGuide && currentSpeed !== null) {
        var guideY = ySpeed(currentSpeed);
        ctx.strokeStyle = "#19d3f0";
        ctx.lineWidth = 1.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(left, guideY);
        ctx.lineTo(right, guideY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.strokeStyle = "#ff7a00";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "#ff7a00";
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(cx, top);
      ctx.lineTo(cx, bottom);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ff7a00";
      ctx.beginPath();
      ctx.arc(cx, top + 4, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (showSpeedGuide && currentSpeed !== null) {
        var labelY = ySpeed(currentSpeed);
        ctx.fillStyle = "#19d3f0";
        ctx.font = "bold " + font + "px \"Segoe UI\", system-ui, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(String(Math.round(Math.max(0, Math.min(maxSpeed, currentSpeed)))), 2, labelY);
        ctx.textBaseline = "alphabetic";
      }
    }

    var ticks = chartTimeTicks(t0, t1, tripStart, cssW < 260 ? 4 : 5);
    ctx.strokeStyle = "#2a3440";
    ctx.fillStyle = "#6c7a8c";
    ctx.font = (compact ? 8 : 9) + "px \"Segoe UI\", system-ui, sans-serif";
    var lastRight = -Infinity;
    ticks.forEach(function (ts) {
      var x = xOf(ts);
      if (x < left - 0.5 || x > right + 0.5) return;
      ctx.beginPath();
      ctx.moveTo(x, bottom);
      ctx.lineTo(x, bottom + 3);
      ctx.stroke();
      var label = formatChartElapsed(Math.max(0, ts - tripStart));
      var w = ctx.measureText(label).width;
      var align = "center";
      var tx = x;
      if (x - left < w * 0.55) { align = "left"; tx = left; }
      else if (right - x < w * 0.55) { align = "right"; tx = right; }
      var textLeft = align === "left" ? tx : (align === "right" ? tx - w : tx - w / 2);
      if (textLeft < lastRight + 5) return;
      ctx.textAlign = align;
      ctx.fillText(label, tx, bottom + (compact ? 12 : 14));
      lastRight = textLeft + w;
    });
    ctx.textAlign = "left";
  }

  function seekFromChart(event) {
    if (!state.ride || chartView.right <= chartView.left) return;
    var canvas = $("speed-chart");
    var rect = canvas.getBoundingClientRect();
    var x = event.clientX - rect.left;
    var f = Math.max(0, Math.min(1, (x - chartView.left) / (chartView.right - chartView.left)));
    var ts = chartView.t0 + f * (chartView.t1 - chartView.t0);
    var bounds = rideBounds(state.ride);
    state.position = Math.max(0, Math.min(bounds.end - bounds.start, ts - bounds.start));
    renderFrame();
  }

  function renderFrame() {
    var ride = state.ride;
    if (!ride) return;
    var bounds = rideBounds(ride);
    var duration = Math.max(0, bounds.end - bounds.start);
    var ts = bounds.start + state.position;
    var sample = sampleAt(ride.samples, ts) || {};
    var point = sampleAt(ride.track, ts);

    var speed = sample.speed;
    var gpsSpeed = sample.gpsSpeed;
    if ((gpsSpeed === null || gpsSpeed === undefined) && point) gpsSpeed = point.speed;
    var altitude = sample.altitude;
    if ((altitude === null || altitude === undefined) && point) altitude = point.altitude;
    var accuracy = sample.accuracy;
    if ((accuracy === null || accuracy === undefined) && point) accuracy = point.accuracy;

    setRows($("telemetry"), [
      [t.time, timeLabel(ts)],
      [t.speedBle, fmt(speed, 1, "km/h")],
      [t.speedGps, fmt(gpsSpeed, 1, "km/h")],
      [t.power, fmt(sample.power, 0, "W")],
      [t.current, fmt(sample.current, 2, "A")],
      [t.voltage, fmt(sample.voltage, 1, "V")],
      [t.battery, fmt(sample.battery, 0, "%")],
      [t.motorTemp, displayTemp(sample), sample.motorTemp === null || sample.motorTemp === undefined ? null : tempColor(sample.motorTemp)],
      [t.gear, gearDisplayName(sample.gear)],
      [t.motorMode, sample.singleMotor === null || sample.singleMotor === undefined ? "-" : (sample.singleMotor === 1 ? t.single : t.dual)],
      [t.pitch, fmt(sample.pitch, 1, "°")],
      [t.roll, fmt(sample.roll, 1, "°")],
      [t.altitude, fmt(altitude, 0, "m")],
      [t.light, sample.headlight === null || sample.headlight === undefined ? "-" : (sample.headlight ? t.on : t.off)],
      [t.brake, sample.brake === null || sample.brake === undefined ? "-" : (sample.brake ? t.on : t.off)],
      [t.cruise, sample.cruise === null || sample.cruise === undefined ? "-" : (sample.cruise ? t.on : t.off)]
    ]);

    setGauge(GAUGES.main, speed || 0);
    setGauge(GAUGES.gps, gpsSpeed || 0);
    var sprint = sprintTime(ride.samples, ts);
    $("dash-sprint").textContent = sprint === null ? "-" : fmt(sprint, 1);
    $("main-speed").textContent = fmt(speed || 0, 1);
    $("gps-speed").textContent = fmt(gpsSpeed || 0, 0);
    var quality = $("gps-quality");
    if (accuracy === null || accuracy === undefined || !Number.isFinite(accuracy)) {
      $("gps-accuracy").textContent = t.searching;
      quality.setAttribute("class", "searching");
    } else {
      $("gps-accuracy").textContent = "±" + fmt(accuracy, 0, "m");
      quality.setAttribute("class", accuracy <= 20 ? "good" : (accuracy <= 50 ? "weak" : "weak"));
    }
    centerGpsQuality();

    $("dash-gear").textContent = sample.gear === null || sample.gear === undefined ? "-" : String(sample.gear);
    $("dash-gear-name").textContent = sample.gear === null || sample.gear === undefined ? "" : (t.gears[sample.gear] || "");
    var motor = $("dash-motor");
    motor.textContent = t.motorMode.toUpperCase() + " " + displayTemp(sample);
    var color = tempColor(sample.motorTemp);
    motor.style.color = color;

    $("dash-pitch").textContent = sample.pitch === null || sample.pitch === undefined ? "-" : signedDeg(sample.pitch);
    $("dash-roll").textContent = sample.roll === null || sample.roll === undefined ? "-" : signedDeg(sample.roll);
    $("dash-altitude").innerHTML = altitude === null || altitude === undefined ? "-" : fmt(altitude, 0) + " <small>m</small>";
    var pitchAngle = Math.max(-45, Math.min(45, sample.pitch || 0));
    var rollAngle = Math.max(-45, Math.min(45, sample.roll || 0));
    $("pitch-icon").setAttribute("transform", "rotate(" + (-pitchAngle) + " 50 52)");
    $("roll-icon").setAttribute("transform", "rotate(" + rollAngle + " 50 52)");

    $("dash-battery").innerHTML = sample.battery === null || sample.battery === undefined ? "-" : fmt(sample.battery, 0) + " <small>%</small>";
    $("dash-power").innerHTML = (sample.power === null || sample.power === undefined ? "-" : fmt(sample.power, 0) + " <small>W</small>");
    $("dash-trip").innerHTML = (sample.trip === null || sample.trip === undefined ? "-" : fmt(sample.trip, 1) + " <small>km</small>");
    setBars("battery-bars", (sample.battery || 0) / 100, 10);
    var powerPeak = sample.singleMotor === 1 ? 1200 : 2400;
    setBars("power-bars", Math.abs(sample.power || 0) / powerPeak, 10);
    setBatteryCard(sample.battery);
    setPowerCard(sample.power, sample.singleMotor);

    $("chip-motor-label").textContent = sample.singleMotor === 0 ? t.motorMode + " ×2" : (sample.singleMotor === 1 ? t.motorMode + " ×1" : t.motorMode);
    setChip("chip-light", sample.headlight === 1);
    setChip("chip-motor", sample.singleMotor === 0);
    setChip("chip-lock", sample.locked === 1);
    setChip("chip-cruise", sample.cruise === 1);
    setChip("chip-brake", sample.brake === 1);
    setChip("chip-fault", false, sample.fault !== null && sample.fault !== undefined && sample.fault !== 0);

    $("clock").textContent = clock(state.position) + " / " + clock(duration);
    if (document.activeElement !== $("seek")) {
      $("seek").value = duration ? String(Math.round(state.position / duration * 1000)) : "0";
    }
    updateMap(ride, ts);
    drawSpeedChart();
  }

  function setPlaying(on) {
    state.playing = on && !!state.ride;
    $("play").textContent = state.playing ? t.pause : t.play;
    if (state.playing) {
      var ride = state.ride;
      var bounds = rideBounds(ride);
      if (state.position >= bounds.end - bounds.start) state.position = 0;
      state.lastFrame = performance.now();
      requestAnimationFrame(tick);
    }
  }

  function tick(now) {
    if (!state.playing || !state.ride) return;
    var bounds = rideBounds(state.ride);
    var duration = Math.max(0, bounds.end - bounds.start);
    var dt = now - state.lastFrame;
    state.lastFrame = now;
    state.position = Math.min(duration, state.position + dt * state.rate);
    renderFrame();
    if (state.position >= duration) {
      setPlaying(false);
      return;
    }
    requestAnimationFrame(tick);
  }

  function seekBy(ms) {
    if (!state.ride) return;
    var bounds = rideBounds(state.ride);
    var duration = Math.max(0, bounds.end - bounds.start);
    state.position = Math.max(0, Math.min(duration, state.position + ms));
    renderFrame();
  }

  function selectRide(index) {
    setPlaying(false);
    state.ride = state.rides[index] || null;
    state.position = 0;
    if (!state.ride) return;
    renderSummary(state.ride);
    drawTrack(state.ride);
    renderFrame();
    ["play", "back10", "forward10", "seek", "rate"].forEach(function (id) { $(id).disabled = false; });
  }

  function showMessage(text, kind) {
    var el = $("message");
    el.textContent = text || "";
    el.className = "sim-message" + (kind ? " " + kind : "");
  }

  function loadText(text, name) {
    var result = parseExport(text);
    $("file-name").textContent = name || "";
    document.querySelector(".upload-panel").classList.toggle("loaded", !result.error);
    if (result.error) {
      state.rides = [];
      state.ride = null;
      state.position = 0;
      setPlaying(false);
      $("ride-picker").hidden = true;
      $("ride-select").innerHTML = "";
      clearMapLayers();
      if (state.map) state.map.setView([-15.8, -47.9], 4);
      $("map-empty").hidden = false;
      $("map-empty").textContent = t.mapEmpty;
      setRows($("telemetry"), [[t.time, "-"], [t.speedBle, "-"], [t.speedGps, "-"], [t.power, "-"], [t.motorTemp, "-"]]);
      setRows($("summary"), [[t.duration, "-"], [t.distance, "-"], [t.peakTemp, "-"]]);
      setGauge(GAUGES.main, 0);
      setGauge(GAUGES.gps, 0);
      $("main-speed").textContent = fmt(0, 1);
      $("gps-speed").textContent = fmt(0, 0);
      $("main-top").textContent = fmt(0, 1);
      $("gps-top").textContent = fmt(0, 0);
      $("gps-accuracy").textContent = t.searching;
      $("gps-quality").setAttribute("class", "searching");
      centerGpsQuality();
      setCardColor("card-battery", "#3de04a", null, 0);
      setCardColor("card-power", "#19d3f0", null, 0);
      $("dash-sprint").textContent = "-";
      $("dash-gear").textContent = "-";
      $("dash-gear-name").textContent = "";
      $("dash-motor").textContent = t.motorMode.toUpperCase() + " -";
      $("dash-motor").style.color = "";
      $("dash-pitch").textContent = "-";
      $("dash-roll").textContent = "-";
      $("dash-altitude").textContent = "-";
      $("dash-battery").textContent = "-";
      $("dash-power").innerHTML = "-";
      $("dash-trip").innerHTML = "-";
      setBars("battery-bars", 0, 10);
      setBars("power-bars", 0, 10);
      $("chip-motor-label").textContent = t.motorMode;
      ["chip-light", "chip-motor", "chip-lock", "chip-cruise", "chip-brake"].forEach(function (id) { setChip(id, false); });
      setChip("chip-fault", false, false);
      $("clock").textContent = "0:00 / 0:00";
      $("seek").value = "0";
      ["play", "back10", "forward10", "seek", "rate"].forEach(function (id) { $(id).disabled = true; });
      showMessage(result.error === "empty" ? t.empty : t.invalid, "error");
      setUploadCollapsed(false);
      drawSpeedChart();
      return;
    }
    state.rides = result.rides;
    var select = $("ride-select");
    select.innerHTML = "";
    result.rides.forEach(function (ride, i) {
      var option = document.createElement("option");
      option.value = String(i);
      var when = ride.start || (ride.samples[0] && ride.samples[0].ts) || (ride.track[0] && ride.track[0].ts);
      var label = t.ride + " #" + ride.id + (when ? " · " + timeLabel(when) : "");
      option.textContent = ride.name ? ride.name + " · " + label : label;
      option.title = option.textContent;
      select.appendChild(option);
    });
    $("ride-picker").hidden = false;
    var initial = 0;
    var longest = -1;
    result.rides.forEach(function (ride, i) {
      if (ride.samples.length > longest) {
        longest = ride.samples.length;
        initial = i;
      }
    });
    select.value = String(initial);
    select.title = select.options[initial] ? select.options[initial].textContent : "";
    var count = result.rides.length;
    showMessage(t.loaded + " " + (count === 1 ? t.ridesOne : t.ridesMany.replace("{n}", String(count))) + (lang === "zh" ? "。" : "."), "ok");
    selectRide(initial);
    setUploadCollapsed(true);
  }

  function readFile(file) {
    if (!file) return;
    if (!/\.gt4$/i.test(file.name || "")) {
      showMessage(t.extension, "error");
      $("ride-file").value = "";
      setUploadCollapsed(false);
      return;
    }
    var reader = new FileReader();
    reader.onload = function () { loadText(String(reader.result || ""), file.name); };
    reader.onerror = function () { showMessage(t.invalid, "error"); };
    reader.readAsText(file);
  }

  function bind() {
    setupGauge(GAUGES.main);
    setupGauge(GAUGES.gps);
    setGauge(GAUGES.main, 0);
    setGauge(GAUGES.gps, 0);
    $("gps-accuracy").textContent = t.searching;
    centerGpsQuality();
    setBatteryCard(null);
    setPowerCard(null);
    $("chip-motor-label").textContent = t.motorMode;
    ensureMap();
    setRows($("telemetry"), [[t.time, "-"], [t.speedBle, "-"], [t.speedGps, "-"], [t.power, "-"], [t.motorTemp, "-"]]);
    setRows($("summary"), [[t.duration, "-"], [t.distance, "-"], [t.peakTemp, "-"]]);
    ["play", "back10", "forward10", "seek", "rate"].forEach(function (id) { $(id).disabled = true; });
    drawSpeedChart();

    $("chart-guide").addEventListener("click", function () {
      showSpeedGuide = !showSpeedGuide;
      $("chart-guide").classList.toggle("on", showSpeedGuide);
      $("chart-guide").setAttribute("aria-pressed", showSpeedGuide ? "true" : "false");
      drawSpeedChart();
    });
    var chartDragging = false;
    var chartCanvas = $("speed-chart");
    chartCanvas.addEventListener("pointerdown", function (event) {
      if (!state.ride) return;
      chartDragging = true;
      chartCanvas.setPointerCapture(event.pointerId);
      seekFromChart(event);
    });
    chartCanvas.addEventListener("pointermove", function (event) {
      if (chartDragging) seekFromChart(event);
    });
    ["pointerup", "pointercancel"].forEach(function (name) {
      chartCanvas.addEventListener(name, function () { chartDragging = false; });
    });

    $("ride-file").addEventListener("change", function (event) {
      readFile(event.target.files && event.target.files[0]);
    });
    var zone = $("dropzone");
    ["dragenter", "dragover"].forEach(function (name) {
      zone.addEventListener(name, function (event) {
        event.preventDefault();
        zone.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach(function (name) {
      zone.addEventListener(name, function (event) {
        event.preventDefault();
        zone.classList.remove("dragover");
      });
    });
    zone.addEventListener("drop", function (event) {
      var files = event.dataTransfer && event.dataTransfer.files;
      readFile(files && files[0]);
    });
    $("ride-select").addEventListener("change", function (event) {
      selectRide(Number(event.target.value));
      var option = event.target.options[event.target.selectedIndex];
      event.target.title = option ? option.textContent : "";
    });
    $("upload-toggle").addEventListener("click", function () {
      setUploadCollapsed(!document.querySelector(".upload-panel").classList.contains("collapsed"));
    });
    document.querySelector(".upload-panel").addEventListener("drop", function (event) {
      if (event.target.closest && event.target.closest("#dropzone")) return;
      if (!document.querySelector(".upload-panel").classList.contains("collapsed")) return;
      event.preventDefault();
      var files = event.dataTransfer && event.dataTransfer.files;
      readFile(files && files[0]);
    });
    document.querySelector(".upload-panel").addEventListener("dragover", function (event) {
      if (document.querySelector(".upload-panel").classList.contains("collapsed")) event.preventDefault();
    });
    $("play").addEventListener("click", function () { setPlaying(!state.playing); });
    $("back10").addEventListener("click", function () { seekBy(-10000); });
    $("forward10").addEventListener("click", function () { seekBy(10000); });
    $("rate").addEventListener("change", function (event) { state.rate = Number(event.target.value) || 1; });
    $("seek").addEventListener("input", function (event) {
      if (!state.ride) return;
      var bounds = rideBounds(state.ride);
      var duration = Math.max(0, bounds.end - bounds.start);
      state.position = duration * Number(event.target.value) / 1000;
      renderFrame();
    });
    window.addEventListener("resize", function () {
      fitDashboard();
      drawSpeedChart();
      if (state.map) state.map.invalidateSize();
    });
    $("dash-fullscreen").addEventListener("click", function (event) {
      event.stopPropagation();
      toggleDashboardFullscreen();
    });
    ["fullscreenchange", "webkitfullscreenchange"].forEach(function (name) {
      document.addEventListener(name, function () {
        updateFullscreenButton();
        fitDashboard();
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.documentElement.classList.contains("page-fullscreen-fallback")) {
        document.documentElement.classList.remove("page-fullscreen-fallback");
        updateFullscreenButton();
        fitDashboard();
      }
    });
    fitDashboard();
  }

  function fitDashboard() {
    var dash = $("dashboard");
    var fit = $("dash-fit");
    var scaler = $("dash-scale");
    var grid = document.querySelector(".sim-grid");
    var right = document.querySelector(".sim-right");
    if (!dash || !fit || !scaler || !grid || !right) return;

    var baseWidth = 430;
    scaler.style.transform = "none";
    dash.style.height = "";
    dash.style.removeProperty("display");
    dash.style.removeProperty("flex-direction");
    dash.style.removeProperty("justify-content");
    var naturalHeight = dash.offsetHeight;
    if (!naturalHeight) return;

    var sideBySide = window.innerWidth > 1180;
    var bottomGap = 10;
    var top = fit.getBoundingClientRect().top + window.scrollY;
    var availableHeight;
    var maxWidth;

    if (sideBySide) {
      grid.style.removeProperty("--dash-col");
      var leftWidth = 290;
      grid.style.setProperty("--left-col", leftWidth + "px");
      var gridWidth = grid.getBoundingClientRect().width;
      maxWidth = gridWidth - leftWidth - 320 - 24;
      availableHeight = Math.min(grid.getBoundingClientRect().height, window.innerHeight - top - bottomGap);
    } else {
      maxWidth = right.getBoundingClientRect().width;
      availableHeight = window.innerHeight - 24;
    }

    var scale = Math.min(availableHeight / naturalHeight, maxWidth / baseWidth);
    var height = naturalHeight * scale;

    if (sideBySide) {
      // Painel mais estreito, na proporção de uma tela de celular, para deixar o mapa maior.
      var targetWidth = availableHeight * 0.5;
      scale = Math.min(scale, targetWidth / baseWidth, availableHeight / naturalHeight);
      height = availableHeight;
      dash.style.height = (availableHeight / scale) + "px";
      dash.style.display = "flex";
      dash.style.flexDirection = "column";
      dash.style.justifyContent = "space-between";
    }
    scale = Math.max(0.4, scale);

    var width = baseWidth * scale;
    scaler.style.transform = "scale(" + scale + ")";
    fit.style.width = width + "px";
    fit.style.height = height + "px";
    scaler.style.left = "";
    scaler.style.top = "";
    if (sideBySide) {
      grid.style.setProperty("--dash-col", Math.ceil(width) + "px");
    }
    if (state.map) state.map.invalidateSize();
  }

  applyLanguage();
  bind();

  window.GT4Simulator = {
    parseExport: parseExport,
    loadText: loadText,
    getState: function () {
      return {
        rides: state.rides.length,
        ride: state.ride && state.ride.id,
        position: state.position,
        playing: state.playing,
        samples: state.ride ? state.ride.samples.length : 0,
        track: state.ride ? state.ride.track.length : 0
      };
    }
  };
})();
