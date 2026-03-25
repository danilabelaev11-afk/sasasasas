(function() {
    const portsData = {
        "MUR": {
            id: "MUR", name: "Мурманск", rank: 1, coords: [68.975, 33.075],
            religion: {
                description: "Мурманск — крупнейший незамерзающий порт России, расположенный за полярным кругом. Благодаря тёплому течению Гольфстрим акватория порта не замерзает круглый год, что обеспечивает бесперебойную навигацию. Порт является базой атомного ледокольного флота — единственного в мире. Здесь базируются атомные ледоколы «50 лет Победы», «Ямал», «Таймыр» и другие. Грузооборот порта превышает 56 млн тонн в год. Основные грузы: уголь, руда, нефтепродукты, рыба, контейнеры. Порт имеет железнодорожное сообщение и соединён с федеральной трассой «Кола». В Мурманске находится крупнейший в России рыбный порт и терминал по перевалке сжиженного природного газа.",
                impact: "Навигация в Мурманском порту осуществляется круглогодично без ледокольной проводки в западной части Кольского залива, однако для проводки судов в восточном направлении привлекаются атомные ледоколы. Глубины у причалов достигают 17 метров, что позволяет принимать крупнотоннажные суда дедвейтом до 150 тыс. тонн. Порт оборудован современными перегрузочными комплексами: угольный терминал мощностью 18 млн тонн, контейнерный терминал на 300 тыс. TEU, нефтяной терминал."
            }
        },
        "KAN": {
            id: "KAN", name: "Кандалакша", rank: 2, coords: [67.156, 32.414],
            religion: {
                description: "Кандалакшский порт расположен на берегу Кандалакшского залива Белого моря. Это важный транспортный узел Мурманской области, специализирующийся на перевалке апатитового концентрата с комбината «Апатит», а также угля, металла и генеральных грузов. Порт был основан в 1915 году. Грузооборот составляет около 20 млн тонн в год.",
                impact: "Навигация в порту Кандалакша продолжается 9–10 месяцев в году, с перерывом на ледостав с января по март, когда требуется ледокольная проводка. Порт оснащён 8 причалами, глубины до 10 м. Краны до 40 тонн, конвейерные линии для апатита."
            }
        },
        "ARK": {
            id: "ARK", name: "Архангельск", rank: 3, coords: [64.535, 40.515],
            religion: {
                description: "Архангельский порт — старейший морской порт России, основанный в 1584 году. Расположен в устье реки Северная Двина. Сегодня порт специализируется на перевалке лесных грузов, пиломатериалов, целлюлозы, угля, контейнеров. Грузооборот составляет около 4,5 млн тонн.",
                impact: "Летняя навигация с мая по ноябрь, зимой ледоколы. Морской канал 112 км, глубины до 9 м. 65 причалов, портальные краны. Планируется дноуглубление до 11 м."
            }
        },
        "SAL": {
            id: "SAL", name: "Салехард", rank: 4, coords: [66.533, 66.601],
            religion: {
                description: "Салехардский порт расположен на реке Обь, в 280 км от Обской губы Карского моря. Ключевой пункт снабжения Ямала. Грузооборот достигает 1,5 млн тонн в год.",
                impact: "Навигация с июня по октябрь. Глубины 4–6 м. 12 причалов, плавучие краны до 100 тонн. Зимой грузы идут по зимникам."
            }
        },
        "DUD": {
            id: "DUD", name: "Дудинка", rank: 5, coords: [69.403, 86.190],
            religion: {
                description: "Дудинка — уникальный арктический порт на Енисее. Принадлежит «Норникелю», обеспечивает круглогодичную отгрузку металлов. Грузооборот ~3 млн тонн.",
                impact: "Круглогодичная навигация с атомными ледоколами. Глубины до 11 м. Мостовые краны, конвейеры для руды."
            }
        },
        "DIK": {
            id: "DIK", name: "Диксон", rank: 6, coords: [73.507, 80.529],
            religion: {
                description: "Диксон — самый северный порт России. База полярных экспедиций, пограничная застава, метеостанция.",
                impact: "Навигация 2–2,5 месяца (июль–сентябрь). Ледокольная проводка обязательна. Глубины 6–8 м. 2 причала."
            }
        },
        "TIK": {
            id: "TIK", name: "Тикси", rank: 7, coords: [71.640, 128.867],
            religion: {
                description: "Тикси — арктический порт на море Лаптевых, в устье Лены. Северный завоз для Якутии. Грузооборот ~200 тыс. тонн.",
                impact: "Навигация июль–сентябрь. Глубины до 5 м. 4 причала, краны до 32 тонн. Нефтепирс."
            }
        },
        "PEV": {
            id: "PEV", name: "Певек", rank: 8, coords: [69.701, 170.312],
            religion: {
                description: "Певек — самый северный порт России (Чукотка). Плавучая АЭС «Академик Ломоносов». Обслуживает золотодобычу.",
                impact: "Навигация 4–5 месяцев. Глубины до 12 м, принимает суда Panamax. 4 причала, краны до 40 тонн."
            }
        },
        "PRO": {
            id: "PRO", name: "Провидения", rank: 9, coords: [64.422, -173.226],
            religion: {
                description: "Провидения — порт на восточной оконечности Чукотки. Ворота СМП со стороны Тихого океана.",
                impact: "Навигация 4–5 месяцев. Глубины до 10 м. 3 причала. Пункт убежища и дозаправки."
            }
        },
        "ANA": {
            id: "ANA", name: "Анадырь", rank: 10, coords: [64.735, 177.513],
            religion: {
                description: "Анадырь — главный порт Чукотки. Северный завоз: уголь, пиломатериалы, продовольствие. Грузооборот ~300 тыс. тонн.",
                impact: "Навигация июль–октябрь. Глубины до 7 м. 5 причалов, портальные краны."
            }
        }
    };

    const map = L.map('map', { touchZoom: true, scrollWheelZoom: true, dragging: true }).setView([72, 100], 3);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap' }).addTo(map);

    let markers = {};

    function updatePortCard(portId) {
        const port = portsData[portId];
        if (!port) return;
        document.getElementById('portName').innerText = port.name;
        document.getElementById('portCoords').innerText = `${port.coords[0].toFixed(3)}° с.ш., ${port.coords[1].toFixed(3)}° в.д.`;
        document.getElementById('portDesc').innerText = port.religion.description;
        document.getElementById('portFeatures').innerText = port.religion.impact;
        document.querySelectorAll('.port-item').forEach(el => {
            el.classList.remove('active');
            if (el.dataset.port === portId) el.classList.add('active');
        });
        map.flyTo(port.coords, 5, { duration: 0.8 });
        Object.keys(markers).forEach(key => {
            if (markers[key]) markers[key].setStyle({ radius: 9, fillOpacity: 0.7, weight: 2 });
        });
        if (markers[portId]) markers[portId].setStyle({ radius: 13, fillOpacity: 0.9, weight: 3, color: '#dd6b20' });
    }

    function buildPortsList() {
        const container = document.getElementById('portsList');
        container.innerHTML = '';
        const sorted = Object.keys(portsData).sort((a,b) => portsData[a].rank - portsData[b].rank);
        sorted.forEach(code => {
            const p = portsData[code];
            const btn = document.createElement('button');
            btn.className = 'port-item';
            btn.dataset.port = code;
            btn.innerHTML = `<span class="port-rank">${p.rank}</span> ${p.name}`;
            btn.addEventListener('click', () => updatePortCard(code));
            container.appendChild(btn);
        });
    }

    Object.keys(portsData).forEach(code => {
        const p = portsData[code];
        const marker = L.circleMarker(p.coords, {
            radius: 11, fillColor: '#2c7a7b', color: '#fff', weight: 2, fillOpacity: 0.8
        }).addTo(map);
        marker.bindTooltip(p.name, { sticky: true, direction: 'top', offset: [0, -10] });
        marker.on('click', () => updatePortCard(code));
        const label = L.marker(p.coords, {
            icon: L.divIcon({ className: 'country-label', html: `<div>${p.name}</div>`, iconSize: [80,20], iconAnchor: [40,25] }),
            interactive: false
        }).addTo(map);
        markers[code] = marker;
    });

    buildPortsList();
    updatePortCard('MUR');

    map.on('zoomend', () => {
        const zoom = map.getZoom();
        let fs = zoom >= 5 ? (zoom >= 6 ? '12px' : '11px') : '10px';
        document.querySelectorAll('.country-label div').forEach(el => el.style.fontSize = fs);
    });
})();