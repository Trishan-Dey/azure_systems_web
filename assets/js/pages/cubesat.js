    (function () {
      // 1. Subsystem Inspector Data
      var compData = {
        telemetry: {
          name: 'Top Deck: RF Telemetry & GPS Module',
          purpose: 'Long-range RF packet telemetry and satellite GPS positioning.',
          pos: 'Upper Payload Layer',
          spec: 'Long-Range RF + GPS',
          mission: 'Transmits structured environmental and GPS telemetry packets to the terrestrial ground station.'
        },
        sensors: {
          name: 'Mid Deck: Environmental Sensor Array',
          purpose: 'Measures atmospheric pressure, temperature, humidity, and air-quality gas patterns.',
          pos: 'Middle Stack Layer',
          spec: 'Atmospheric & Gas Sensors',
          mission: 'Captures multi-parameter environmental readings across the atmospheric monitoring payload.'
        },
        compute: {
          name: 'Base Deck: On-Board Flight Computer',
          purpose: 'Coordinates sensor polling, GPS parsing, edge-vision status intake, and telemetry packet framing.',
          pos: 'Lower Compute Layer',
          spec: 'Embedded Microcontroller',
          mission: 'Acts as the central modular coordinator for onboard data acquisition and telemetry.'
        },
        solar: {
          name: 'Side Solar Panels & Structural Standoffs',
          purpose: 'Perimeter solar energy harvesting and rigid multi-deck mechanical mounting.',
          pos: 'Perimeter Enclosure',
          spec: 'Dual PV Cells + Standoff Frame',
          mission: 'Supports ongoing power management, thermal analysis, and structural integration.'
        },
        camera: {
          name: 'Side-Mounted Edge Vision Module',
          purpose: 'Independent visual monitoring subsystem capturing environmental observations.',
          pos: 'Front Perimeter Side (+Z)',
          spec: 'Compact Vision + TinyML',
          mission: 'Supports experimental on-device TinyML visual classification integrated with onboard telemetry.'
        }
      };

      var compBtns = document.querySelectorAll('.comp-btn');
      var compMeshes = {};
      var currentStage = 0;

      function selectComp(key) {
        var d = compData[key];
        if (!d) return;
        document.getElementById('comp-name').textContent = d.name;
        document.getElementById('comp-purpose').textContent = d.purpose;
        document.getElementById('comp-pos').textContent = d.pos;
        document.getElementById('comp-spec').textContent = d.spec;
        document.getElementById('comp-mission').textContent = d.mission;

        compBtns.forEach(function (b) {
          var active = b.getAttribute('data-comp') === key;
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          b.className = active
            ? 'comp-btn px-3 py-1.5 rounded-md bg-surface-high border border-primary text-on-surface font-mono text-label-md'
            : 'comp-btn px-3 py-1.5 rounded-md bg-void-bg border border-outline-variant text-on-surface-variant font-mono text-label-md';
        });

        Object.keys(compMeshes).forEach(function (k) {
          var grp = compMeshes[k];
          if (!grp) return;
          grp.traverse(function (child) {
            if (child.isMesh && child.material && child.material.emissive) {
              child.material.emissive.setHex(k === key ? 0x398BFF : 0x000000);
              child.material.emissiveIntensity = k === key ? 0.38 : 0;
            }
          });
        });
      }
      compBtns.forEach(function (b) {
        b.addEventListener('click', function () { selectComp(b.getAttribute('data-comp')); });
      });

      // 2. Three.js Interactive 3-Stage Actual CubeSat Hardware Model
      var canvas = document.getElementById('cubesat-canvas');
      var fallback = document.getElementById('webgl-fallback');
      var stageBadge = document.getElementById('stage-badge');
      var stageBtns = document.querySelectorAll('.stage-btn');
      var stageLabels = [
        'STAGE 1: COMPLETE SATELLITE',
        'STAGE 2: EXPLODED VIEW',
        'STAGE 3: REASSEMBLED'
      ];

      if (typeof THREE !== 'undefined' && canvas) {
        try {
          var isCoarsePointer = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
          function targetPixelRatio() {
            var dpr = window.devicePixelRatio || 1;
            // Phones and tablets render at up to 1.5x; desktops keep the 2x look.
            return isCoarsePointer ? Math.min(Math.max(dpr, 1), 1.5) : Math.min(Math.max(dpr, 2), 2);
          }
          var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
          renderer.setPixelRatio(targetPixelRatio());
          renderer.outputEncoding = THREE.sRGBEncoding;
          renderer.toneMapping = THREE.ACESFilmicToneMapping;
          renderer.toneMappingExposure = 1.18;
          renderer.shadowMap.enabled = true;
          renderer.shadowMap.type = isCoarsePointer ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;

          var scene = new THREE.Scene();
          var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
          var camDist = 5.4;
          camera.position.set(3.2, 2.15, 3.95);
          camera.lookAt(0, -0.02, 0);

          // Studio 3-Point + Hemisphere Lighting for crisp specular definition
          var hemiLight = new THREE.HemisphereLight(0xDCEBFF, 0x101828, 0.75);
          scene.add(hemiLight);
          var dirLight = new THREE.DirectionalLight(0xFFFFFF, 1.35);
          dirLight.position.set(4.5, 7.5, 5.5);
          dirLight.castShadow = true;
          var shadowSize = isCoarsePointer ? 1024 : 2048;
          dirLight.shadow.mapSize.width = shadowSize;
          dirLight.shadow.mapSize.height = shadowSize;
          dirLight.shadow.camera.near = 1;
          dirLight.shadow.camera.far = 20;
          dirLight.shadow.bias = -0.0005;
          scene.add(dirLight);
          var rimLight = new THREE.DirectionalLight(0x55C7FF, 0.95);
          rimLight.position.set(-5.5, 2.5, -4.5);
          scene.add(rimLight);
          var fillLight = new THREE.DirectionalLight(0x93C5FD, 0.5);
          fillLight.position.set(0, -4.5, 3.5);
          scene.add(fillLight);

          var root = new THREE.Group();
          root.rotation.y = -0.58;
          scene.add(root);

          var maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy ? renderer.capabilities.getMaxAnisotropy() : 4, 8);

          // Procedural High-Res Textures
          function makePerfboardTexture(bgHex, padHex) {
            var c = document.createElement('canvas');
            c.width = 512; c.height = 512;
            var ctx = c.getContext('2d');
            ctx.fillStyle = bgHex;
            ctx.fillRect(0, 0, 512, 512);
            // Subtle fiberglass grid
            ctx.strokeStyle = 'rgba(255,255,255,0.04)';
            ctx.lineWidth = 1;
            for (var i = 0; i <= 512; i += 16) {
              ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
            }
            // Solder pads
            for (var y = 16; y < 512; y += 16) {
              for (var x = 16; x < 512; x += 16) {
                ctx.fillStyle = padHex;
                ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#09110D';
                ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
              }
            }
            var tex = new THREE.CanvasTexture(c);
            tex.anisotropy = maxAniso;
            tex.encoding = THREE.sRGBEncoding;
            return tex;
          }

          function makeSolarTexture() {
            var c = document.createElement('canvas');
            c.width = 512; c.height = 512;
            var ctx = c.getContext('2d');
            var grad = ctx.createLinearGradient(0, 0, 512, 512);
            grad.addColorStop(0, '#0B162C');
            grad.addColorStop(0.5, '#112244');
            grad.addColorStop(1, '#0A1324');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, 512, 512);
            // Fine horizontal finger lines
            ctx.strokeStyle = 'rgba(148, 184, 232, 0.22)';
            ctx.lineWidth = 1;
            for (var y = 6; y < 512; y += 8) {
              ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
            }
            // Cell grid dividers
            ctx.strokeStyle = '#64748B';
            ctx.lineWidth = 4;
            for (var r = 1; r < 4; r++) {
              ctx.beginPath(); ctx.moveTo(0, r * 128); ctx.lineTo(512, r * 128); ctx.stroke();
            }
            // Vertical silver busbars
            ctx.fillStyle = '#CBD5E1';
            [85, 256, 427].forEach(function (bx) { ctx.fillRect(bx - 2, 0, 4, 512); });
            var tex = new THREE.CanvasTexture(c);
            tex.anisotropy = maxAniso;
            tex.encoding = THREE.sRGBEncoding;
            return tex;
          }

          function makeMeshTexture() {
            var c = document.createElement('canvas');
            c.width = 256; c.height = 256;
            var ctx = c.getContext('2d');
            ctx.fillStyle = '#B8C4D4';
            ctx.fillRect(0, 0, 256, 256);
            ctx.fillStyle = '#1E293B';
            for (var y = 6; y < 256; y += 10) {
              for (var x = (y % 20 === 6 ? 6 : 11); x < 256; x += 10) {
                ctx.beginPath(); ctx.arc(x, y, 2.6, 0, Math.PI * 2); ctx.fill();
              }
            }
            var tex = new THREE.CanvasTexture(c);
            tex.anisotropy = maxAniso;
            tex.encoding = THREE.sRGBEncoding;
            return tex;
          }

          function makeMat(hex, rough, metal, map) {
            var opts = { color: hex, roughness: rough, metalness: metal };
            if (map) opts.map = map;
            return new THREE.MeshStandardMaterial(opts);
          }

          function addCrispEdges(mesh, colorHex, opacity) {
            var edges = new THREE.EdgesGeometry(mesh.geometry, 25);
            var line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: opacity || 0.45 }));
            mesh.add(line);
          }

          function enableShadows(group) {
            group.traverse(function (obj) {
              if (obj.isMesh) { obj.castShadow = true; obj.receiveShadow = true; }
            });
          }

          var perfTex = makePerfboardTexture('#145A32', '#C9A255');
          var solarTex = makeSolarTexture();
          var meshTex = makeMeshTexture();

          var perfPcbMat = makeMat(0xFFFFFF, 0.42, 0.15, perfTex);
          var blueModMat = makeMat(0x165496, 0.35, 0.25);
          var unoTealMat = makeMat(0x007E98, 0.36, 0.22);
          var silverMat = makeMat(0xDCE4EE, 0.22, 0.88);
          var goldMat = makeMat(0xEAB308, 0.24, 0.92);
          var meshMetalMat = makeMat(0xFFFFFF, 0.32, 0.78, meshTex);
          var darkICMat = makeMat(0x181E29, 0.4, 0.32);
          var standoffMat = makeMat(0x161B24, 0.45, 0.35);
          var whiteFrameMat = makeMat(0xEEF2F8, 0.38, 0.08);
          var solarCellMat = makeMat(0xFFFFFF, 0.18, 0.65, solarTex);
          var ceramicBaseMat = makeMat(0xD89C82, 0.45, 0.1);
          var ceramicTopMat = makeMat(0xF8FAFC, 0.35, 0.05);
          var glassLensMat = new THREE.MeshStandardMaterial({ color: 0x09162E, roughness: 0.06, metalness: 0.92 });
          var ledCyanMat = new THREE.MeshStandardMaterial({ color: 0x55C7FF, emissive: 0x398BFF, emissiveIntensity: 1.6, roughness: 0.2 });
          var ledGreenMat = new THREE.MeshStandardMaterial({ color: 0x22C55E, emissive: 0x16A34A, emissiveIntensity: 1.4, roughness: 0.2 });

          // --- LAYER 1: TOP DECK (RF Telemetry + GPS + Ceramic Patch Antenna) ---
          var topDeckGroup = new THREE.Group();
          var topBoard = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.05, 1.75), perfPcbMat);
          addCrispEdges(topBoard, 0x4ADE80, 0.28);
          topDeckGroup.add(topBoard);

          // RF Telemetry Module + Gold SMA Connector + Whip Antenna
          var loraPcb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.52), blueModMat);
          loraPcb.position.set(-0.35, 0.14, 0.22);
          addCrispEdges(loraPcb, 0x60A5FA, 0.35);
          var loraShield = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.09, 0.42), silverMat);
          loraShield.position.set(-0.35, 0.2, 0.22);
          addCrispEdges(loraShield, 0x94A3B8, 0.45);
          var loraHeaders = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.48), darkICMat);
          loraHeaders.position.set(-0.35, 0.07, 0.22);
          var smaNut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.07, 6), goldMat);
          smaNut.position.set(-0.5, 0.18, -0.05);
          var whipAnt = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.022, 0.56, 16), darkICMat);
          whipAnt.position.set(-0.5, 0.48, -0.05);
          var whipTip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 16, 16), darkICMat);
          whipTip.position.set(-0.5, 0.76, -0.05);
          topDeckGroup.add(loraPcb, loraShield, loraHeaders, smaNut, whipAnt, whipTip);

          // GPS Module + Status LED
          var gpsPcb = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.04, 0.62), blueModMat);
          gpsPcb.position.set(0.32, 0.06, 0.15);
          addCrispEdges(gpsPcb, 0x60A5FA, 0.35);
          var gpsShield = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.06, 0.34), silverMat);
          gpsShield.position.set(0.32, 0.1, 0.15);
          addCrispEdges(gpsShield, 0x94A3B8, 0.45);
          var gpsLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.04), ledCyanMat);
          gpsLed.position.set(0.48, 0.09, 0.34);
          topDeckGroup.add(gpsPcb, gpsShield, gpsLed);

          // Ceramic Patch Antenna
          var antBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.09, 0.48), ceramicBaseMat);
          antBase.position.set(0.28, 0.07, -0.45);
          addCrispEdges(antBase, 0xFDBA74, 0.35);
          var antPatch = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.03, 0.36), ceramicTopMat);
          antPatch.position.set(0.28, 0.125, -0.45);
          var antPin = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 24), goldMat);
          antPin.position.set(0.28, 0.14, -0.45);
          topDeckGroup.add(antBase, antPatch, antPin);

          // Corner hex screw heads on top deck
          [[-0.78, -0.78], [0.78, -0.78], [-0.78, 0.78], [0.78, 0.78]].forEach(function (pt) {
            var screw = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.04, 6), silverMat);
            screw.position.set(pt[0], 0.04, pt[1]);
            topDeckGroup.add(screw);
          });
          topDeckGroup.position.y = 0.78;
          enableShadows(topDeckGroup);

          // --- LAYER 2: MID SENSOR DECK (Gas Sensor + Power Management + Breakout) ---
          var sensorDeckGroup = new THREE.Group();
          var midBoard = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.05, 1.75), perfPcbMat);
          addCrispEdges(midBoard, 0x4ADE80, 0.28);
          sensorDeckGroup.add(midBoard);

          // Air-Quality Gas Sensor with perforated stainless mesh
          var mqPcb = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.65), blueModMat);
          mqPcb.position.set(-0.22, 0.05, 0.35);
          addCrispEdges(mqPcb, 0x60A5FA, 0.35);
          var mqBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 36), darkICMat);
          mqBase.position.set(-0.22, 0.1, 0.42);
          var mqMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.28, 36), meshMetalMat);
          mqMesh.position.set(-0.22, 0.25, 0.42);
          var mqCap = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.182, 0.025, 36), silverMat);
          mqCap.position.set(-0.22, 0.39, 0.42);
          sensorDeckGroup.add(mqPcb, mqBase, mqMesh, mqCap);

          // Power Charging Module
          var tpPcb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.34), blueModMat);
          tpPcb.position.set(0.32, 0.045, -0.15);
          addCrispEdges(tpPcb, 0x60A5FA, 0.35);
          var tpUsbC = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.18), silverMat);
          tpUsbC.position.set(0.54, 0.08, -0.15);
          var tpLed = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.02, 0.035), ledGreenMat);
          tpLed.position.set(0.15, 0.07, -0.15);
          sensorDeckGroup.add(tpPcb, tpUsbC, tpLed);

          // Atmospheric sensor breakout + JST connector
          var envPcb = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.035, 0.32), darkICMat);
          envPcb.position.set(-0.35, 0.045, -0.4);
          addCrispEdges(envPcb, 0x64748B, 0.45);
          var envChip = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.025, 0.09), silverMat);
          envChip.position.set(-0.35, 0.07, -0.4);
          var jstBox = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.14), ceramicTopMat);
          jstBox.position.set(0.22, 0.07, 0.25);
          sensorDeckGroup.add(envPcb, envChip, jstBox);
          sensorDeckGroup.position.y = 0.2;
          enableShadows(sensorDeckGroup);

          // --- LAYER 3: BASE COMPUTE DECK (Onboard Flight Computer) ---
          var computeDeckGroup = new THREE.Group();
          var baseBoard = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.05, 1.75), perfPcbMat);
          addCrispEdges(baseBoard, 0x4ADE80, 0.28);
          computeDeckGroup.add(baseBoard);

          var unoBoard = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.045, 0.88), unoTealMat);
          unoBoard.position.set(0.05, 0.055, 0.05);
          addCrispEdges(unoBoard, 0x22D3EE, 0.35);
          var usbBPort = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.24), silverMat);
          usbBPort.position.set(-0.42, 0.17, 0.26);
          addCrispEdges(usbBPort, 0x94A3B8, 0.45);
          var dcJack = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.18), darkICMat);
          dcJack.position.set(-0.42, 0.16, -0.2);
          var mcuDip = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.05, 0.16), darkICMat);
          mcuDip.position.set(0.16, 0.1, -0.12);
          var crystal = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 16), silverMat);
          crystal.rotation.z = Math.PI / 2;
          crystal.position.set(-0.08, 0.09, -0.05);
          var headerA = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 0.07), darkICMat);
          headerA.position.set(0.12, 0.11, 0.42);
          var headerB = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.1, 0.07), darkICMat);
          headerB.position.set(0.12, 0.11, -0.32);
          var pwrLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.025, 0.04), ledGreenMat);
          pwrLed.position.set(0.45, 0.09, 0.25);
          computeDeckGroup.add(unoBoard, usbBPort, dcJack, mcuDip, crystal, headerA, headerB, pwrLed);
          computeDeckGroup.position.y = -0.36;
          enableShadows(computeDeckGroup);

          // --- LAYER 4: SOLAR PANELS, STANDOFFS & WHITE BASE FRAME ---
          var solarFrameGroup = new THREE.Group();
          var leftSolarGroup = new THREE.Group();
          var rightSolarGroup = new THREE.Group();

          function buildSolarPanel(targetGroup, xPos) {
            var bezel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.28, 1.48), standoffMat);
            addCrispEdges(bezel, 0x64748B, 0.45);
            var cell = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.18, 1.38), solarCellMat);
            targetGroup.add(bezel, cell);
            targetGroup.position.set(xPos, 0.22, 0);
          }
          buildSolarPanel(leftSolarGroup, -0.94);
          buildSolarPanel(rightSolarGroup, 0.94);
          solarFrameGroup.add(leftSolarGroup, rightSolarGroup);

          // 4 Hex standoffs connecting decks + white structural feet
          [[-0.78, -0.78], [0.78, -0.78], [-0.78, 0.78], [0.78, 0.78]].forEach(function (pt) {
            var post = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 1.14, 6), standoffMat);
            post.position.set(pt[0], 0.21, pt[1]);
            solarFrameGroup.add(post);

            var whiteLeg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.12), whiteFrameMat);
            whiteLeg.position.set(pt[0], -0.6, pt[1]);
            addCrispEdges(whiteLeg, 0x94A3B8, 0.4);
            var foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.1, 0.24), whiteFrameMat);
            foot.position.set(pt[0] * 1.06, -0.82, pt[1] * 1.06);
            addCrispEdges(foot, 0x94A3B8, 0.4);
            solarFrameGroup.add(whiteLeg, foot);
          });

          var whiteBasePlate = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.06, 1.72), whiteFrameMat);
          whiteBasePlate.position.y = -0.78;
          addCrispEdges(whiteBasePlate, 0x94A3B8, 0.4);
          solarFrameGroup.add(whiteBasePlate);
          enableShadows(solarFrameGroup);

          // --- LAYER 5: SIDE-MOUNTED CAMERA MODULE (+Z Open Face) ---
          var cameraGroup = new THREE.Group();
          var camBoard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.05), darkICMat);
          addCrispEdges(camBoard, 0x64748B, 0.45);
          var camBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.12, 48), standoffMat);
          camBarrel.rotation.x = Math.PI / 2;
          camBarrel.position.z = 0.07;
          var camRing = new THREE.Mesh(new THREE.CylinderGeometry(0.128, 0.128, 0.132, 48), silverMat);
          camRing.rotation.x = Math.PI / 2;
          camRing.position.z = 0.075;
          var camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.138, 48), glassLensMat);
          camLens.rotation.x = Math.PI / 2;
          camLens.position.z = 0.08;
          cameraGroup.add(camBoard, camBarrel, camRing, camLens);
          cameraGroup.position.set(0, 0.22, 0.94);
          enableShadows(cameraGroup);

          root.add(topDeckGroup, sensorDeckGroup, computeDeckGroup, solarFrameGroup, cameraGroup);
          compMeshes = {
            telemetry: topDeckGroup,
            sensors: sensorDeckGroup,
            compute: computeDeckGroup,
            solar: solarFrameGroup,
            camera: cameraGroup
          };

          var lastW = 0, lastH = 0, lastDpr = 0;
          function resize() {
            var parent = canvas.parentElement;
            var w = (parent && parent.clientWidth) || canvas.clientWidth || 640;
            var h = (parent && parent.clientHeight) || canvas.clientHeight || 460;
            var dpr = targetPixelRatio();
            if (w === lastW && h === lastH && dpr === lastDpr) return;
            lastW = w; lastH = h; lastDpr = dpr;
            renderer.setPixelRatio(dpr);
            renderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
          }
          resize();
          window.addEventListener('resize', resize);
          if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
            new ResizeObserver(resize).observe(canvas.parentElement);
          }

          var explodeFactor = 0;
          var targetExplode = 0;
          var isDragging = false;
          var prevX = 0, prevY = 0;

          canvas.style.cursor = 'grab';
          canvas.addEventListener('pointerdown', function (e) { isDragging = true; prevX = e.clientX; prevY = e.clientY; canvas.style.cursor = 'grabbing'; });
          window.addEventListener('pointerup', function () { isDragging = false; canvas.style.cursor = 'grab'; });
          window.addEventListener('pointermove', function (e) {
            if (!isDragging) return;
            root.rotation.y += (e.clientX - prevX) * 0.008;
            root.rotation.x = Math.max(-0.85, Math.min(0.85, root.rotation.x + (e.clientY - prevY) * 0.005));
            prevX = e.clientX; prevY = e.clientY;
          });
          canvas.addEventListener('wheel', function (e) {
            e.preventDefault();
            camDist = Math.max(3.6, Math.min(7.8, camDist + e.deltaY * 0.003));
            var dir = camera.position.clone().normalize();
            camera.position.copy(dir.multiplyScalar(camDist));
          }, { passive: false });

          function setStage(idx) {
            currentStage = idx;
            targetExplode = idx === 1 ? 1 : 0;
            if (stageBadge) stageBadge.textContent = stageLabels[idx] || stageLabels[0];
            stageBtns.forEach(function (b, i) {
              b.className = i === idx
                ? 'stage-btn px-3 py-1.5 rounded-full bg-primary text-on-primary font-mono text-label-md'
                : 'stage-btn px-3 py-1.5 rounded-full bg-surface-high text-on-surface-variant font-mono text-label-md';
            });
          }
          stageBtns.forEach(function (b) {
            b.addEventListener('click', function () { setStage(parseInt(b.getAttribute('data-stage'), 10)); });
          });

          // Render only while the canvas is on screen and the tab is visible.
          // Phones/tablets are capped near 30 fps; motion is time-based so the
          // rotation speed and explode timing stay the same.
          var rafId = 0;
          var lastTime = 0;
          var lastRenderTime = 0;
          var minFrameMs = isCoarsePointer ? 33 : 0;
          var isCanvasVisible = true;
          var isPageVisible = !document.hidden;

          function requestFrame() {
            if (!rafId && isCanvasVisible && isPageVisible) {
              lastTime = 0;
              rafId = requestAnimationFrame(step);
            }
          }
          function cancelFrames() {
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = 0;
            }
          }
          function step(now) {
            rafId = 0;
            if (!isCanvasVisible || !isPageVisible) return;
            if (minFrameMs && lastRenderTime && now - lastRenderTime < minFrameMs) {
              rafId = requestAnimationFrame(step);
              return;
            }
            if (!lastTime) lastTime = now;
            var dt = Math.min((now - lastTime) / 1000, 0.1);
            lastTime = now;
            lastRenderTime = now;
            var factor = 1 - Math.pow(0.92, dt * 60);
            explodeFactor += (targetExplode - explodeFactor) * factor;
            topDeckGroup.position.y = 0.78 + explodeFactor * 0.72;
            sensorDeckGroup.position.y = 0.2 + explodeFactor * 0.16;
            computeDeckGroup.position.y = -0.36 - explodeFactor * 0.34;
            leftSolarGroup.position.x = -0.94 - explodeFactor * 0.75;
            rightSolarGroup.position.x = 0.94 + explodeFactor * 0.75;
            cameraGroup.position.z = 0.94 + explodeFactor * 0.75;
            if (!isDragging) root.rotation.y += 0.21 * dt;
            renderer.render(scene, camera);
            rafId = requestAnimationFrame(step);
          }
          if (typeof IntersectionObserver !== 'undefined') {
            new IntersectionObserver(function (entries) {
              isCanvasVisible = entries[0].isIntersecting;
              if (isCanvasVisible) requestFrame(); else cancelFrames();
            }, { threshold: 0.01 }).observe(canvas);
          }
          document.addEventListener('visibilitychange', function () {
            isPageVisible = !document.hidden;
            if (isPageVisible) requestFrame(); else cancelFrames();
          });
          requestFrame();
        } catch (err) {
          if (fallback) fallback.hidden = false;
        }
      } else if (fallback) {
        fallback.hidden = false;
      }

      // 3. Project Detail Switcher
      var projectsDoc = {
        genesis: {
          domain: 'AEROSPACE · ENVIRONMENTAL MONITORING · EMBEDDED SYSTEMS',
          status: 'Under Development',
          title: 'GENESIS 1.0 / GENESIS HAPS',
          intro: 'Genesis is an experimental high-altitude monitoring initiative focused on atmospheric observation, environmental data collection and exploration of disaster-monitoring support technologies.',
          objectives: 'Experimental atmospheric monitoring, environmental sensing, remote data collection, and subsystem integration.',
          arch: 'Embedded computing, environmental sensors, communication systems, data acquisition, and remote telemetry.',
          milestones: ['Multi-layer PCB bench assembly completed with solar panels and standoffs.', 'RF telemetry and GPS telemetry module integration under validation.', 'Ongoing sensor calibration and high-altitude environmental test planning.']
        },
        'falcon-x': {
          domain: 'AEROSPACE ENGINEERING',
          status: 'Successful',
          title: 'FALCON X',
          intro: 'FALCON X explores aeromodelling and aerospace engineering principles through an experimental fixed-wing aircraft developed by founder Subhajit Pal.',
          objectives: 'Airframe design, propulsion integration, flight-control electronics, systems integration, and design refinement.',
          arch: 'Fixed-wing composite airframe with onboard atmospheric sensor payload for weather and climate observation.',
          milestones: ['Airframe design and propulsion integration completed.', 'Flight-control electronics verified in flight trials.', 'Documented concept for prolonged atmospheric climate observation.']
        },
        panda: {
          domain: 'ARTIFICIAL INTELLIGENCE · SECURITY',
          status: 'Concept',
          title: 'PANDA',
          intro: 'Personal Assistance & Navigation for Danger Awareness is a conceptual intelligent personal safety application intended to improve everyday security for women and children.',
          objectives: 'Explore location awareness, emergency alerts, and context-sensitive assistance responsibly.',
          arch: 'Conceptual mobile and AI-assisted context-awareness architecture.',
          milestones: ['Problem framing and user safety workflow defined.', 'Currently in concept stage — no unverified safety claims made.']
        },
        avride: {
          domain: 'ROBOTICS · AUTOMATION · IOT',
          status: 'Concept',
          title: 'KIVO',
          intro: 'KIVO is an experimental last-mile delivery robotics initiative exploring an intelligent autonomous mobile platform for goods transportation.',
          objectives: 'Explore robotics, embedded systems, and smart navigation for autonomous last-mile logistics.',
          arch: 'Autonomous mobile chassis concept with embedded navigation and IoT telemetry.',
          milestones: ['System requirements and mobility domain defined.', 'Currently in concept exploration phase.']
        }
      };

      function loadProjectDoc(key) {
        var p = projectsDoc[key] || projectsDoc.genesis;
        document.getElementById('doc-domain').textContent = p.domain;
        document.getElementById('doc-status').textContent = p.status;
        document.getElementById('doc-title').textContent = p.title;
        document.getElementById('doc-intro').textContent = p.intro;
        document.getElementById('doc-objectives').textContent = p.objectives;
        document.getElementById('doc-arch').textContent = p.arch;
        var ul = document.getElementById('doc-milestones');
        ul.innerHTML = p.milestones.map(function (m) {
          return '<li class="pb-gutter-sm border-b border-outline-variant">' + m + '</li>';
        }).join('');
        document.querySelectorAll('.proj-tab').forEach(function (t) {
          var active = t.getAttribute('data-project-tab') === key;
          t.className = active
            ? 'proj-tab px-4 py-1.5 rounded-full bg-surface-high text-on-surface font-label text-label-md'
            : 'proj-tab px-4 py-1.5 rounded-full text-on-surface-variant hover:text-on-surface font-label text-label-md';
        });
      }

      document.querySelectorAll('.proj-tab').forEach(function (t) {
        t.addEventListener('click', function () { loadProjectDoc(t.getAttribute('data-project-tab')); });
      });
      var params = new URLSearchParams(window.location.search);
      if (params.get('project')) loadProjectDoc(params.get('project'));
    })();
  
