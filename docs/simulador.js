(function () {
  "use strict";

  var I18N = {
    pt: {
      tag: "Simulador de passeios", back: "Voltar", scooter: "Patinete elétrico", official: "App oficial",
      recorded: "Passeio gravado", gear: "Marcha", pitch: "Inclinação", altitude: "Altitude", roll: "Rolagem",
      battery: "Bateria", power: "Potência", trip: "Viagem", light: "Farol", lock: "Trava", cruise: "Cruzeiro",
      brake: "Freio", fault: "Falha", uploadTitle: "Enviar arquivo do passeio",
      uploadHelp: "Use o arquivo de texto gerado pelo botão EXPORTAR do histórico de passeios do GT4 Dash.",
      dropTitle: "Escolher arquivo", dropSub: "ou arraste o arquivo .txt ou .csv para cá",
      privacy: "O arquivo é lido somente neste navegador e não é enviado a nenhum servidor.",
      chooseRide: "Passeio", telemetryTitle: "Dados telemétricos", summaryTitle: "Resumo do passeio",
      mapTitle: "Mapa do passeio", mapEmpty: "Envie um arquivo de passeio para ver o trajeto no mapa.",
      noTrack: "Este passeio não tem trilha GPS para mostrar no mapa.",
      play: "Reproduzir", pause: "Pausar", rate: "Velocidade de reprodução",
      invalid: "Este arquivo não é uma exportação de passeios do GT4 Dash.",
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
      tag: "Ride simulator", back: "Back", scooter: "Electric scooter", official: "Official app",
      recorded: "Recorded ride", gear: "Gear", pitch: "Pitch", altitude: "Altitude", roll: "Roll",
      battery: "Battery", power: "Power", trip: "Trip", light: "Headlight", lock: "Lock", cruise: "Cruise",
      brake: "Brake", fault: "Fault", uploadTitle: "Upload ride file",
      uploadHelp: "Use the text file created by the EXPORT button in the GT4 Dash ride history.",
      dropTitle: "Choose file", dropSub: "or drop a .txt or .csv file here",
      privacy: "The file is read only in this browser and is not sent to any server.",
      chooseRide: "Ride", telemetryTitle: "Telemetry data", summaryTitle: "Ride summary",
      mapTitle: "Ride map", mapEmpty: "Upload a ride file to see the route on the map.",
      noTrack: "This ride has no GPS track to show on the map.",
      play: "Play", pause: "Pause", rate: "Playback speed",
      invalid: "This file is not a GT4 Dash ride export.",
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
      tag: "Simulador de paseos", back: "Volver", scooter: "Patinete eléctrico", official: "App oficial",
      recorded: "Paseo grabado", gear: "Marcha", pitch: "Inclinación", altitude: "Altitud", roll: "Balanceo",
      battery: "Batería", power: "Potencia", trip: "Viaje", light: "Faro", lock: "Bloqueo", cruise: "Crucero",
      brake: "Freno", fault: "Fallo", uploadTitle: "Subir archivo del paseo",
      uploadHelp: "Usa el archivo de texto generado por el botón EXPORTAR del historial de paseos de GT4 Dash.",
      dropTitle: "Elegir archivo", dropSub: "o arrastra aquí el archivo .txt o .csv",
      privacy: "El archivo se lee solo en este navegador y no se envía a ningún servidor.",
      chooseRide: "Paseo", telemetryTitle: "Datos de telemetría", summaryTitle: "Resumen del paseo",
      mapTitle: "Mapa del paseo", mapEmpty: "Sube un archivo de paseo para ver el recorrido en el mapa.",
      noTrack: "Este paseo no tiene recorrido GPS para mostrar en el mapa.",
      play: "Reproducir", pause: "Pausar", rate: "Velocidad de reproducción",
      invalid: "Este archivo no es una exportación de paseos de GT4 Dash.",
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
      tag: "Simulateur de trajets", back: "Retour", scooter: "Trottinette électrique", official: "App officielle",
      recorded: "Trajet enregistré", gear: "Vitesse", pitch: "Inclinaison", altitude: "Altitude", roll: "Roulis",
      battery: "Batterie", power: "Puissance", trip: "Trajet", light: "Phare", lock: "Verrou", cruise: "Régulateur",
      brake: "Frein", fault: "Défaut", uploadTitle: "Envoyer le fichier du trajet",
      uploadHelp: "Utilisez le fichier texte créé par le bouton EXPORTER de l'historique des trajets de GT4 Dash.",
      dropTitle: "Choisir un fichier", dropSub: "ou déposez ici le fichier .txt ou .csv",
      privacy: "Le fichier est lu uniquement dans ce navigateur et n'est envoyé à aucun serveur.",
      chooseRide: "Trajet", telemetryTitle: "Données de télémétrie", summaryTitle: "Résumé du trajet",
      mapTitle: "Carte du trajet", mapEmpty: "Envoyez un fichier de trajet pour voir le parcours sur la carte.",
      noTrack: "Ce trajet n'a pas de trace GPS à afficher sur la carte.",
      play: "Lire", pause: "Pause", rate: "Vitesse de lecture",
      invalid: "Ce fichier n'est pas une exportation de trajets de GT4 Dash.",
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
      tag: "行程模拟器", back: "返回", scooter: "电动滑板车", official: "官方应用",
      recorded: "已记录行程", gear: "挡位", pitch: "俯仰", altitude: "海拔", roll: "横滚",
      battery: "电池", power: "功率", trip: "里程", light: "大灯", lock: "锁车", cruise: "巡航",
      brake: "刹车", fault: "故障", uploadTitle: "上传行程文件",
      uploadHelp: "请使用 GT4 Dash 行程历史中“导出”按钮生成的文本文件。",
      dropTitle: "选择文件", dropSub: "或将 .txt 或 .csv 文件拖到这里",
      privacy: "文件仅在此浏览器中读取，不会上传到任何服务器。",
      chooseRide: "行程", telemetryTitle: "遥测数据", summaryTitle: "行程摘要",
      mapTitle: "行程地图", mapEmpty: "上传行程文件后即可在地图上查看路线。",
      noTrack: "此行程没有可在地图上显示的 GPS 轨迹。",
      play: "播放", pause: "暂停", rate: "播放速度",
      invalid: "此文件不是 GT4 Dash 的行程导出文件。",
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
      current = { id: id, start: null, end: null, meta: {}, samples: [], track: [] };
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
    main: { cx: 150, cy: 145, r: 112, start: 140, sweep: 260, max: 80, step: 10, track: "main-track", arc: "main-arc", ticks: "main-ticks", needle: "main-needle", labelSize: 13 },
    gps: { cx: 110, cy: 112, r: 82, start: 140, sweep: 260, max: 80, step: 20, track: "gps-track", arc: "gps-arc", ticks: "gps-ticks", needle: "gps-needle", labelSize: 12 }
  };

  function setupGauge(g) {
    $(g.track).setAttribute("d", arcPath(g.cx, g.cy, g.r, g.start, g.start + g.sweep));
    var group = $(g.ticks);
    group.innerHTML = "";
    for (var v = 0; v <= g.max; v += g.step) {
      var angle = g.start + g.sweep * v / g.max;
      var p1 = polar(g.cx, g.cy, g.r - 10, angle);
      var p2 = polar(g.cx, g.cy, g.r - 20, angle);
      var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", p1[0]); line.setAttribute("y1", p1[1]);
      line.setAttribute("x2", p2[0]); line.setAttribute("y2", p2[1]);
      line.setAttribute("class", "tick");
      group.appendChild(line);
      var lp = polar(g.cx, g.cy, g.r - 34, angle);
      var label = document.createElementNS("http://www.w3.org/2000/svg", "text");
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
    $(g.arc).setAttribute("d", arcPath(g.cx, g.cy, g.r, g.start, end));
    var angle = g.start + g.sweep * v / g.max;
    var tip = polar(g.cx, g.cy, g.r - 18, angle);
    var needle = $(g.needle);
    needle.setAttribute("x1", g.cx);
    needle.setAttribute("y1", g.cy);
    needle.setAttribute("x2", tip[0]);
    needle.setAttribute("y2", tip[1]);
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
    state.map = L.map("map", { zoomControl: true, attributionControl: true });
    state.map.zoomControl.setPosition("topright");
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap"
    }).addTo(state.map);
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
    map.fitBounds(state.future.getBounds(), { padding: [28, 28] });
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
      [t.gear, sample.gear === null || sample.gear === undefined ? "-" : String(sample.gear)],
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
    $("gps-accuracy").textContent = accuracy === null || accuracy === undefined ? "" : "±" + fmt(accuracy, 0, "m");

    $("dash-gear").textContent = sample.gear === null || sample.gear === undefined ? "-" : String(sample.gear);
    $("dash-gear-name").textContent = sample.gear === null || sample.gear === undefined ? "" : (t.gears[sample.gear] || "");
    var motor = $("dash-motor");
    motor.textContent = "MOTOR " + displayTemp(sample);
    var color = tempColor(sample.motorTemp);
    motor.style.color = color;

    $("dash-pitch").textContent = sample.pitch === null || sample.pitch === undefined ? "-" : (sample.pitch > 0 ? "+" : "") + fmt(sample.pitch, 0, "°");
    $("dash-roll").textContent = sample.roll === null || sample.roll === undefined ? "-" : (sample.roll > 0 ? "+" : "") + fmt(sample.roll, 0, "°");
    $("dash-altitude").textContent = fmt(altitude, 0, "m");
    $("pitch-icon").setAttribute("transform", "rotate(" + (-(sample.pitch || 0)) + " 35 28)");
    $("roll-icon").setAttribute("transform", "rotate(" + (sample.roll || 0) + " 35 22)");

    $("dash-battery").textContent = fmt(sample.battery, 0, "%");
    $("dash-power").innerHTML = (sample.power === null || sample.power === undefined ? "-" : fmt(sample.power, 0)) + " <small>W</small>";
    $("dash-trip").innerHTML = (sample.trip === null || sample.trip === undefined ? "-" : fmt(sample.trip, 1)) + " <small>km</small>";
    setBars("battery-bars", (sample.battery || 0) / 100, 10);
    setBars("power-bars", Math.abs(sample.power || 0) / 3000, 10);

    $("chip-motor").textContent = sample.singleMotor === 0 ? t.motorMode + " ×2" : t.motorMode + " ×1";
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
      $("gps-accuracy").textContent = "";
      $("dash-sprint").textContent = "-";
      $("dash-gear").textContent = "-";
      $("dash-gear-name").textContent = "";
      $("dash-motor").textContent = "MOTOR -";
      $("dash-motor").style.color = "";
      $("dash-pitch").textContent = "-";
      $("dash-roll").textContent = "-";
      $("dash-altitude").textContent = "-";
      $("dash-battery").textContent = "-";
      $("dash-power").innerHTML = "-";
      $("dash-trip").innerHTML = "-";
      setBars("battery-bars", 0, 10);
      setBars("power-bars", 0, 10);
      $("chip-motor").textContent = t.motorMode;
      ["chip-light", "chip-motor", "chip-lock", "chip-cruise", "chip-brake"].forEach(function (id) { setChip(id, false); });
      setChip("chip-fault", false, false);
      $("clock").textContent = "0:00 / 0:00";
      $("seek").value = "0";
      ["play", "back10", "forward10", "seek", "rate"].forEach(function (id) { $(id).disabled = true; });
      showMessage(result.error === "empty" ? t.empty : t.invalid, "error");
      return;
    }
    state.rides = result.rides;
    var select = $("ride-select");
    select.innerHTML = "";
    result.rides.forEach(function (ride, i) {
      var option = document.createElement("option");
      option.value = String(i);
      var when = ride.start || (ride.samples[0] && ride.samples[0].ts) || (ride.track[0] && ride.track[0].ts);
      option.textContent = t.ride + " #" + ride.id + (when ? " · " + timeLabel(when) : "");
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
    var count = result.rides.length;
    showMessage(t.loaded + " " + (count === 1 ? t.ridesOne : t.ridesMany.replace("{n}", String(count))) + (lang === "zh" ? "。" : "."), "ok");
    selectRide(initial);
  }

  function readFile(file) {
    if (!file) return;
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
    ensureMap();
    setRows($("telemetry"), [[t.time, "-"], [t.speedBle, "-"], [t.speedGps, "-"], [t.power, "-"], [t.motorTemp, "-"]]);
    setRows($("summary"), [[t.duration, "-"], [t.distance, "-"], [t.peakTemp, "-"]]);
    ["play", "back10", "forward10", "seek", "rate"].forEach(function (id) { $(id).disabled = true; });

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
      if (state.map) state.map.invalidateSize();
    });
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
