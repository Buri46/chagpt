document.addEventListener("DOMContentLoaded", () => {
    const modules = [
        {
            title: "Fırsat Keşfi",
            description:
                "Scrapy, Selenium ve Celery işleyicileriyle portallardan veri topluyor, robot kurallarına uyarak ilanları gerçek zamanlı izliyoruz.",
            bullets: [
                "Dinamik proxy havuzu ve user-agent rotasyonu",
                "MongoDB ham veri deposu + S3 medya arşivi",
                "Benzer ilanları bulan fuzzy duplicate denetleyici",
            ],
        },
        {
            title: "Coğrafi Zeka",
            description:
                "MEGSİS, TAPU ve belediye WMS/WFS katmanlarından gelen verileri PostGIS üzerinde normalize ederek adres-parsel eşleşmesini sağlıyoruz.",
            bullets: [
                "Türkçe adres ayrıştırma kütüphanesi",
                "Topolojik doğruluk kontrolleri ve uyumsuzluk raporu",
                "Parsel ve bina konturlarını önbelleğe alma",
            ],
        },
        {
            title: "İmar Motoru",
            description:
                "Business-rules tabanlı yapı izin denetimi; KAKS, TAKS, çekme mesafesi, plan notları ve koruma kararlarını hesaplar.",
            bullets: [
                "Senaryo üretici (iyimser / nötr / ihtiyatlı)",
                "Sürüm takipli imar yönetmelikleri",
                "CBS analizleri için Shapely & GeoPandas",
            ],
        },
        {
            title: "Değerleme & ROI",
            description:
                "Karşılaştırma, gelir ve artık değer yöntemlerini tek panelde birleştirerek yatırım kararlarını hızlandırıyoruz.",
            bullets: [
                "Endeksa, REIDIN ve TCMB entegrasyonları",
                "Monte Carlo varyans analizi",
                "Dinamik nakit akışı modeli",
            ],
        },
        {
            title: "Eşleştirme Motoru",
            description:
                "Yatırımcı profilleri, risk iştahı ve hedef getirileriyle ilan skorlarını eşleştirerek otomatik öneriler üretir.",
            bullets: [
                "Ağırlıklı skor & collaborative filtering",
                "Gerçek zamanlı bildirimler ve CRM iş akışı",
                "Müşteri notları ve doküman paylaşımı",
            ],
        },
        {
            title: "Raporlama Paketi",
            description:
                "Deal teaser, yatırımcı notu ve yatırım komitesi sunumlarını markanıza uygun şekilde tek tıkla üretir.",
            bullets: [
                "Jinja2 + WeasyPrint PDF üretimi",
                "Marka renkleri ve görsel kütüphanesi",
                "Interaktif analizler için Plotly ve Superset",
            ],
        },
    ];

    const features = [
        {
            title: "Veri bütünlüğü",
            description:
                "İlan, parsel ve yatırımcı verileri tekil kimliklerle ilişkilendirilir; anlık veri doğrulama ve audit log tutulur.",
        },
        {
            title: "Operasyon otomasyonu",
            description:
                "Celery task zincirleri, crawler'dan raporlamaya kadar tüm süreçleri izler; SLA ihlallerinde uyarı üretir.",
        },
        {
            title: "Uyum ve güvenlik",
            description:
                "JWT tabanlı erişim, RBAC, alan seviyesinde şifreleme ve KVKK uyumlu veri saklama standarttır.",
        },
        {
            title: "Genişleyebilir mimari",
            description:
                "Docker ve Kubernetes temelli mikro servis mimarisi, yeni bölgelere açılırken yatay olarak ölçeklenir.",
        },
    ];

    const timeline = [
        {
            title: "Aşama 1 · Temel Altyapı",
            detail: "Crawler, veri modeli ve admin paneli devrede. Günde 100+ ilan işleniyor.",
            status: "Tamamlandı",
        },
        {
            title: "Aşama 2 · Zeka Katmanı",
            detail: "İmar motoru, değerleme modelleri ve ROI API'leri aktif. %92 doğruluk.",
            status: "Canlı",
        },
        {
            title: "Aşama 3 · Kullanıcı Arayüzü",
            detail: "React tabanlı yönetim paneli, Mapbox entegrasyonu ve rapor modülü beta aşamasında.",
            status: "Beta",
        },
        {
            title: "Aşama 4 · Lansman",
            detail: "Yatırımcı eşleştirme, bildirimler ve çoklu ekip desteği için entegrasyonlar hazırlanıyor.",
            status: "Planlandı",
        },
    ];

    const statusSummary = [
        {
            label: "Crawler kuyruğu",
            value: "12 dk önce senkron",
            tone: "success",
        },
        {
            label: "İmar API yanıt süresi",
            value: "210 ms (p95)",
            tone: "info",
        },
        {
            label: "Veri kalitesi",
            value: "%91 doğruluk",
            tone: "success",
        },
        {
            label: "Uyarılar",
            value: "0 kritik, 2 düşük öncelik",
            tone: "warning",
        },
    ];

    const listings = [
        {
            id: "IST-2403",
            title: "Kadıköy Kozyatağı Karma Proje Arsası",
            region: "İstanbul",
            district: "Kadıköy",
            propertyType: "Arsa",
            zoning: "Ticari + Konut",
            priceMillion: 72,
            areaSqm: 2400,
            kaks: 2.1,
            buildableAreaSqm: 5040,
            coordinates: { lat: 40.9728, lng: 29.0825 },
            parcelMatches: 3,
            interestedInvestors: 18,
            matchScore: 94,
            updatedAt: "2024-03-18T10:24:00+03:00",
            highlights: ["Kentsel dönüşüm avantajlı", "Metroya 400 m", "İmar planı onaylı"],
            scenarios: {
                optimistic: { irr: 0.27, npv: 48, coc: 0.31, payback: 2.6 },
                base: { irr: 0.22, npv: 36, coc: 0.27, payback: 3.1 },
                pessimistic: { irr: 0.17, npv: 21, coc: 0.2, payback: 3.9 },
            },
            residual: {
                salePricePerSqm: 145000,
                constructionCostPerSqm: 23500,
                softCostPercent: 0.08,
            },
            cashflow: [
                { year: 0, amount: -58, description: "Arsa alımı, harçlar ve izinler" },
                { year: 1, amount: -18, description: "İnşaat başlangıcı ve proje maliyetleri" },
                { year: 2, amount: 22, description: "Ön satış gelirleri" },
                { year: 3, amount: 58, description: "Teslimatlar ve kalan satışlar" },
                { year: 4, amount: 14, description: "Bakiyeler ve kira gelirleri" },
            ],
        },
        {
            id: "IZM-2401",
            title: "İzmir Karşıyaka Deniz Manzaralı Konut Arsası",
            region: "İzmir",
            district: "Karşıyaka",
            propertyType: "Arsa",
            zoning: "Konut",
            priceMillion: 38,
            areaSqm: 1800,
            kaks: 1.8,
            buildableAreaSqm: 3240,
            coordinates: { lat: 38.4625, lng: 27.1045 },
            parcelMatches: 2,
            interestedInvestors: 11,
            matchScore: 88,
            updatedAt: "2024-03-17T15:42:00+03:00",
            highlights: ["Sahil hattına 3. sıra", "İskan hazır", "Aidat gelir potansiyeli"],
            scenarios: {
                optimistic: { irr: 0.24, npv: 29, coc: 0.26, payback: 3.2 },
                base: { irr: 0.19, npv: 22, coc: 0.23, payback: 3.6 },
                pessimistic: { irr: 0.14, npv: 12, coc: 0.17, payback: 4.4 },
            },
            residual: {
                salePricePerSqm: 102000,
                constructionCostPerSqm: 21500,
                softCostPercent: 0.09,
            },
            cashflow: [
                { year: 0, amount: -31, description: "Arsa alımı ve vergi" },
                { year: 1, amount: -12, description: "İnşaat + danışmanlık" },
                { year: 2, amount: 18, description: "Ön satışlar" },
                { year: 3, amount: 32, description: "Teslimatlar" },
            ],
        },
        {
            id: "ANK-2402",
            title: "Ankara Çankaya Ofis Dönüşüm Projesi",
            region: "Ankara",
            district: "Çankaya",
            propertyType: "Bina",
            zoning: "Ticari",
            priceMillion: 54,
            areaSqm: 5200,
            kaks: 2.4,
            buildableAreaSqm: 7800,
            coordinates: { lat: 39.9037, lng: 32.8605 },
            parcelMatches: 1,
            interestedInvestors: 9,
            matchScore: 90,
            updatedAt: "2024-03-16T11:05:00+03:00",
            highlights: ["Merkezi yönetmelik uyumlu", "Hazır kiracı talepleri", "Otopark ruhsatlı"],
            scenarios: {
                optimistic: { irr: 0.21, npv: 32, coc: 0.24, payback: 3.4 },
                base: { irr: 0.18, npv: 24, coc: 0.21, payback: 3.8 },
                pessimistic: { irr: 0.12, npv: 9, coc: 0.15, payback: 4.6 },
            },
            residual: {
                salePricePerSqm: 86500,
                constructionCostPerSqm: 19500,
                softCostPercent: 0.07,
            },
            cashflow: [
                { year: 0, amount: -46, description: "Satın alma ve güçlendirme" },
                { year: 1, amount: -9, description: "Fit-out ve danışmanlık" },
                { year: 2, amount: 21, description: "Kira sözleşmeleri" },
                { year: 3, amount: 28, description: "Satış ve kira devri" },
            ],
        },
        {
            id: "ANT-2404",
            title: "Antalya Serik Turizm Gelişim Arsası",
            region: "Antalya",
            district: "Serik",
            propertyType: "Arsa",
            zoning: "Turizm",
            priceMillion: 65,
            areaSqm: 3600,
            kaks: 2.5,
            buildableAreaSqm: 9000,
            coordinates: { lat: 36.9084, lng: 31.1012 },
            parcelMatches: 2,
            interestedInvestors: 14,
            matchScore: 86,
            updatedAt: "2024-03-18T08:12:00+03:00",
            highlights: ["Golf sahalarına komşu", "Turizm teşviklerinden yararlanıyor", "Kıyı yönetmeliği uyumlu"],
            scenarios: {
                optimistic: { irr: 0.25, npv: 44, coc: 0.29, payback: 3.0 },
                base: { irr: 0.2, npv: 31, coc: 0.24, payback: 3.5 },
                pessimistic: { irr: 0.15, npv: 18, coc: 0.18, payback: 4.2 },
            },
            residual: {
                salePricePerSqm: 132000,
                constructionCostPerSqm: 25500,
                softCostPercent: 0.1,
            },
            cashflow: [
                { year: 0, amount: -59, description: "Arsa + izinler" },
                { year: 1, amount: -16, description: "Otel inşaatı" },
                { year: 2, amount: 27, description: "Erken dönem turizm gelirleri" },
                { year: 3, amount: 52, description: "Satış ve işletme devri" },
            ],
        },
        {
            id: "BUR-2402",
            title: "Bursa Nilüfer Lojistik Kampüsü",
            region: "Bursa",
            district: "Nilüfer",
            propertyType: "Arsa",
            zoning: "Sanayi",
            priceMillion: 41,
            areaSqm: 4200,
            kaks: 1.6,
            buildableAreaSqm: 6720,
            coordinates: { lat: 40.2181, lng: 28.9764 },
            parcelMatches: 2,
            interestedInvestors: 7,
            matchScore: 82,
            updatedAt: "2024-03-15T09:45:00+03:00",
            highlights: ["Organize sanayiye 1 km", "Enerji altyapısı hazır", "Tedarik zinciri teşviki"],
            scenarios: {
                optimistic: { irr: 0.19, npv: 22, coc: 0.21, payback: 3.7 },
                base: { irr: 0.16, npv: 17, coc: 0.19, payback: 4.0 },
                pessimistic: { irr: 0.11, npv: 8, coc: 0.13, payback: 4.8 },
            },
            residual: {
                salePricePerSqm: 78500,
                constructionCostPerSqm: 17800,
                softCostPercent: 0.06,
            },
            cashflow: [
                { year: 0, amount: -34, description: "Satın alma ve proje" },
                { year: 1, amount: -11, description: "Depo inşaatı" },
                { year: 2, amount: 16, description: "Kira sözleşmeleri" },
                { year: 3, amount: 24, description: "Satış ve kira devri" },
            ],
        },
    ];

    // Helper utilities
    const formatMillions = (value) => `${value.toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} M₺`;
    const formatNumber = (value, fraction = 0) => value.toLocaleString("tr-TR", { minimumFractionDigits: fraction, maximumFractionDigits: fraction });
    const formatPercentage = (value) => `${(value * 100).toFixed(0)}%`;

    const container = document;

    const renderModules = () => {
        const moduleGrid = container.getElementById("module-grid");
        if (!moduleGrid) return;
        moduleGrid.innerHTML = "";
        modules.forEach((module) => {
            const article = document.createElement("article");
            article.innerHTML = `
                <h3>${module.title}</h3>
                <p>${module.description}</p>
                <ul>${module.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>
            `;
            moduleGrid.appendChild(article);
        });
    };

    const renderFeatures = () => {
        const featureGrid = container.getElementById("feature-grid");
        if (!featureGrid) return;
        featureGrid.innerHTML = "";
        features.forEach((feature) => {
            const article = document.createElement("article");
            article.innerHTML = `
                <h3>${feature.title}</h3>
                <p>${feature.description}</p>
            `;
            featureGrid.appendChild(article);
        });
    };

    const renderTimeline = () => {
        const timelineContainer = container.getElementById("timeline");
        if (!timelineContainer) return;
        timelineContainer.innerHTML = "";
        timeline.forEach((phase) => {
            const article = document.createElement("article");
            article.innerHTML = `
                <h3>${phase.title}</h3>
                <p>${phase.detail}</p>
                <span class="badge">${phase.status}</span>
            `;
            timelineContainer.appendChild(article);
        });
    };

    const renderStatusPanel = () => {
        const statusPanel = container.getElementById("status-panel");
        if (!statusPanel) return;
        statusPanel.innerHTML = statusSummary
            .map(
                (item) => `
                <div class="status-chip status-${item.tone}">
                    <span>${item.label}</span>
                    <strong>${item.value}</strong>
                </div>
            `
            )
            .join("");
    };

    const highlightListing = (listing) => {
        const highlightCard = container.getElementById("highlight-card");
        if (!highlightCard) return;
        highlightCard.innerHTML = `
            <h2>${listing.region}, ${listing.district}</h2>
            <p>${formatNumber(listing.areaSqm)} m² · ${listing.propertyType} · KAKS ${listing.kaks}</p>
            <ul>
                ${listing.highlights.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <footer>
                <span class="price">${formatMillions(listing.priceMillion)}</span>
                <span class="score">Skor ${listing.matchScore}</span>
            </footer>
        `;
    };

    const populateFilters = () => {
        const regionSelect = container.getElementById("region-select");
        const typeSelect = container.getElementById("type-select");
        const zoningSelect = container.getElementById("zoning-select");
        if (!regionSelect || !typeSelect || !zoningSelect) return;

        const regions = Array.from(new Set(listings.map((item) => item.region))).sort();
        const propertyTypes = Array.from(new Set(listings.map((item) => item.propertyType))).sort();
        const zonings = Array.from(new Set(listings.map((item) => item.zoning))).sort();

        regionSelect.insertAdjacentHTML(
            "beforeend",
            regions.map((region) => `<option value="${region}">${region}</option>`).join("")
        );
        typeSelect.insertAdjacentHTML(
            "beforeend",
            propertyTypes.map((type) => `<option value="${type}">${type}</option>`).join("")
        );
        zoningSelect.insertAdjacentHTML(
            "beforeend",
            zonings.map((zoning) => `<option value="${zoning}">${zoning}</option>`).join("")
        );
    };

    let mapInstance;
    let mapMarkers = [];

    const initMap = () => {
        const mapElement = container.getElementById("map");
        if (!mapElement) return;

        mapInstance = L.map(mapElement, {
            scrollWheelZoom: false,
            zoomSnap: 0.1,
        }).setView([39.0, 35.0], 6);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "&copy; <a href='https://www.openstreetmap.org/'>OpenStreetMap</a> katkıcıları",
            maxZoom: 18,
        }).addTo(mapInstance);
    };

    const clearMarkers = () => {
        mapMarkers.forEach((marker) => marker.remove());
        mapMarkers = [];
    };

    const updateMap = (data) => {
        const mapSummary = container.getElementById("map-summary");
        if (!mapInstance || !mapSummary) return;
        clearMarkers();

        if (!data.length) {
            mapSummary.innerHTML = "<p>Filtreleri genişletin, eşleşen ilan bulunamadı.</p>";
            mapInstance.setView([39.0, 35.0], 6);
            return;
        }

        const bounds = [];
        data.forEach((listing) => {
            const marker = L.marker([listing.coordinates.lat, listing.coordinates.lng])
                .addTo(mapInstance)
                .bindPopup(
                    `<strong>${listing.title}</strong><br />${listing.region} · ${formatMillions(listing.priceMillion)} · Skor ${listing.matchScore}`
                );
            marker.on("click", () => {
                selectListing(listing.id, false);
            });
            mapMarkers.push(marker);
            bounds.push([listing.coordinates.lat, listing.coordinates.lng]);
        });

        const latLngBounds = L.latLngBounds(bounds);
        mapInstance.fitBounds(latLngBounds, { padding: [40, 40] });

        const totalArea = data.reduce((acc, item) => acc + item.areaSqm, 0);
        const avgKaks = data.reduce((acc, item) => acc + item.kaks, 0) / data.length;
        const avgScore = data.reduce((acc, item) => acc + item.matchScore, 0) / data.length;

        mapSummary.innerHTML = `
            <div>
                <span class="label">Toplam arsa alanı</span>
                <strong>${formatNumber(totalArea)} m²</strong>
            </div>
            <div>
                <span class="label">Ortalama KAKS</span>
                <strong>${avgKaks.toFixed(2)}</strong>
            </div>
            <div>
                <span class="label">Ortalama skor</span>
                <strong>${avgScore.toFixed(0)}</strong>
            </div>
        `;
    };

    const createListingItem = (listing) => {
        const li = document.createElement("li");
        li.className = "listing-item";
        li.innerHTML = `
            <button type="button" data-id="${listing.id}">
                <header>
                    <h4>${listing.title}</h4>
                    <span class="badge">Skor ${listing.matchScore}</span>
                </header>
                <p class="meta">${listing.region} · ${listing.district} · ${listing.propertyType}</p>
                <div class="quick-stats">
                    <div>
                        <span>Fiyat</span>
                        <strong>${formatMillions(listing.priceMillion)}</strong>
                    </div>
                    <div>
                        <span>Alan</span>
                        <strong>${formatNumber(listing.areaSqm)} m²</strong>
                    </div>
                    <div>
                        <span>KAKS</span>
                        <strong>${listing.kaks}</strong>
                    </div>
                    <div>
                        <span>Yatırımcı</span>
                        <strong>${listing.interestedInvestors}</strong>
                    </div>
                </div>
                <footer>
                    <span>${new Date(listing.updatedAt).toLocaleDateString("tr-TR")}</span>
                    <span>${listing.zoning}</span>
                </footer>
            </button>
        `;
        return li;
    };

    const renderListingList = (data) => {
        const listElement = container.getElementById("listing-list");
        const listingCount = container.getElementById("listing-count");
        if (!listElement || !listingCount) return;
        listElement.innerHTML = "";
        listingCount.textContent = `${data.length} ilan bulundu`;
        data.forEach((listing) => {
            const item = createListingItem(listing);
            listElement.appendChild(item);
        });
    };

    const updateMetrics = () => {
        const metricListings = container.getElementById("metric-listings");
        const metricParcels = container.getElementById("metric-parcels");
        const metricInvestors = container.getElementById("metric-investors");
        if (!metricListings || !metricParcels || !metricInvestors) return;
        metricListings.textContent = listings.length.toString();
        metricParcels.textContent = listings.reduce((acc, item) => acc + item.parcelMatches, 0).toString();
        metricInvestors.textContent = listings.reduce((acc, item) => acc + item.interestedInvestors, 0).toString();
    };

    const renderROISelect = () => {
        const select = container.getElementById("roi-listing-select");
        if (!select) return;
        select.innerHTML = listings
            .map((listing) => `<option value="${listing.id}">${listing.id} · ${listing.region} · ${listing.propertyType}</option>`)
            .join("");
    };

    const renderInterestCheckboxes = () => {
        const checkboxGroup = container.getElementById("interest-group");
        if (!checkboxGroup) return;
        checkboxGroup.innerHTML = modules
            .map(
                (module, index) => `
                <label>
                    <input type="checkbox" name="interests" value="${module.title}" ${index < 2 ? "checked" : ""} />
                    ${module.title}
                </label>
            `
            )
            .join("");
    };

    const renderROICards = (listing) => {
        const roiCards = container.getElementById("roi-cards");
        if (!roiCards) return;
        roiCards.innerHTML = "";
        const order = [
            { key: "optimistic", label: "İyimser" },
            { key: "base", label: "Nötr" },
            { key: "pessimistic", label: "İhtiyatlı" },
        ];
        order.forEach(({ key, label }) => {
            const scenario = listing.scenarios[key];
            const card = document.createElement("article");
            card.className = "roi-card";
            card.innerHTML = `
                <header>
                    <h4>${label} Senaryo</h4>
                    <span>${formatPercentage(scenario.irr)} IRR</span>
                </header>
                <ul>
                    <li><span>NPV</span><strong>${formatMillions(scenario.npv)}</strong></li>
                    <li><span>Cash-on-Cash</span><strong>${formatPercentage(scenario.coc)}</strong></li>
                    <li><span>Geri ödeme</span><strong>${scenario.payback.toFixed(1)} yıl</strong></li>
                </ul>
            `;
            roiCards.appendChild(card);
        });
    };

    const renderROISummary = (listing) => {
        const summary = container.getElementById("roi-summary");
        if (!summary) return;
        const residual = listing.residual;
        const totalResidual = listing.buildableAreaSqm * residual.salePricePerSqm;
        const totalCost = listing.buildableAreaSqm * residual.constructionCostPerSqm * (1 + residual.softCostPercent);
        summary.innerHTML = `
            <h3>${listing.title}</h3>
            <div class="summary-grid">
                <div>
                    <span>Fiyat</span>
                    <strong>${formatMillions(listing.priceMillion)}</strong>
                </div>
                <div>
                    <span>Brüt alan</span>
                    <strong>${formatNumber(listing.buildableAreaSqm)} m²</strong>
                </div>
                <div>
                    <span>Potansiyel satış geliri</span>
                    <strong>${formatNumber(totalResidual)} ₺</strong>
                </div>
                <div>
                    <span>Toplam maliyet</span>
                    <strong>${formatNumber(totalCost)} ₺</strong>
                </div>
                <div>
                    <span>İmar durumu</span>
                    <strong>${listing.zoning}</strong>
                </div>
                <div>
                    <span>Parsel eşleşmesi</span>
                    <strong>${listing.parcelMatches} kayıt</strong>
                </div>
            </div>
        `;
    };

    const renderCashflow = (listing) => {
        const tbody = container.getElementById("cashflow-table");
        if (!tbody) return;
        tbody.innerHTML = listing.cashflow
            .map(
                (row) => `
                <tr>
                    <td>${row.year}</td>
                    <td class="${row.amount < 0 ? "negative" : "positive"}">${formatMillions(row.amount)}</td>
                    <td>${row.description}</td>
                </tr>
            `
            )
            .join("");
    };

    const selectListing = (id, scrollToSection = true) => {
        const listing = listings.find((item) => item.id === id) || listings[0];
        if (!listing) return;
        const roiSelect = container.getElementById("roi-listing-select");
        if (roiSelect) {
            roiSelect.value = listing.id;
        }
        container.querySelectorAll(".listing-item button").forEach((button) => {
            button.classList.toggle("active", button.getAttribute("data-id") === listing.id);
        });
        highlightListing(listing);
        renderROISummary(listing);
        renderROICards(listing);
        renderCashflow(listing);
        if (scrollToSection) {
            document.getElementById("roi")?.scrollIntoView({ behavior: "smooth" });
        }
    };

    const applyFilters = () => {
        const region = container.getElementById("region-select")?.value || "";
        const propertyType = container.getElementById("type-select")?.value || "";
        const zoning = container.getElementById("zoning-select")?.value || "";
        const minPrice = parseFloat(container.getElementById("min-price")?.value ?? "");
        const maxPrice = parseFloat(container.getElementById("max-price")?.value ?? "");

        const filtered = listings.filter((listing) => {
            const matchesRegion = region ? listing.region === region : true;
            const matchesType = propertyType ? listing.propertyType === propertyType : true;
            const matchesZoning = zoning ? listing.zoning === zoning : true;
            const matchesMin = Number.isFinite(minPrice) ? listing.priceMillion >= minPrice : true;
            const matchesMax = Number.isFinite(maxPrice) ? listing.priceMillion <= maxPrice : true;
            return matchesRegion && matchesType && matchesZoning && matchesMin && matchesMax;
        });

        renderListingList(filtered);
        updateMap(filtered);
        const firstListing = filtered[0] || listings[0];
        if (firstListing) {
            selectListing(firstListing.id, false);
        }
    };

    const setupFilterListeners = () => {
        container.getElementById("filter-form")?.addEventListener("change", () => {
            applyFilters();
        });
        container.getElementById("reset-filters")?.addEventListener("click", () => {
            ["region-select", "type-select", "zoning-select", "min-price", "max-price"].forEach((id) => {
                const element = container.getElementById(id);
                if (!element) return;
                if (element instanceof HTMLSelectElement) {
                    element.value = "";
                } else if (element instanceof HTMLInputElement) {
                    element.value = "";
                }
            });
            applyFilters();
        });

        container.getElementById("listing-list")?.addEventListener("click", (event) => {
            const target = event.target instanceof HTMLElement ? event.target.closest("button[data-id]") : null;
            if (!target) return;
            const id = target.getAttribute("data-id");
            if (id) {
                selectListing(id);
            }
        });
    };

    const setupROIListener = () => {
        container.getElementById("roi-listing-select")?.addEventListener("change", (event) => {
            const value = event.target.value;
            selectListing(value, false);
        });
    };

    const setupNavigation = () => {
        const navToggle = container.querySelector(".nav-toggle");
        const navList = container.querySelector(".main-nav ul");
        if (navToggle && navList) {
            navToggle.addEventListener("click", () => {
                const isOpen = navList.getAttribute("data-open") === "true";
                navList.setAttribute("data-open", (!isOpen).toString());
                navToggle.setAttribute("aria-expanded", (!isOpen).toString());
            });
        }

        container.querySelectorAll("a[href^='#']").forEach((anchor) => {
            anchor.addEventListener("click", (event) => {
                const targetId = anchor.getAttribute("href");
                if (!targetId || targetId === "#") {
                    return;
                }
                const target = document.querySelector(targetId);
                if (target) {
                    event.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    if (navList && navList.hasAttribute("data-open")) {
                        navList.setAttribute("data-open", "false");
                        navToggle?.setAttribute("aria-expanded", "false");
                    }
                }
            });
        });
    };

    const loadSubmissions = () => {
        const stored = localStorage.getItem("anadolu-invest-requests");
        try {
            return stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error("Talep verisi okunamadı", error);
            return [];
        }
    };

    const saveSubmissions = (submissions) => {
        localStorage.setItem("anadolu-invest-requests", JSON.stringify(submissions));
    };

    const updateSubmissionCount = (count) => {
        const element = container.getElementById("submission-count");
        if (element) {
            element.textContent = count.toString();
        }
    };

    const setupContactForm = () => {
        const form = container.getElementById("contact-form");
        if (!form) return;
        const feedback = container.getElementById("form-feedback");
        const submissions = loadSubmissions();
        updateSubmissionCount(submissions.length);

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const formData = new FormData(form);
            const selectedModules = formData.getAll("interests");
            const payload = {
                company: formData.get("company"),
                email: formData.get("email"),
                message: formData.get("message"),
                modules: selectedModules,
                createdAt: new Date().toISOString(),
            };
            submissions.push(payload);
            saveSubmissions(submissions);
            updateSubmissionCount(submissions.length);

            if (feedback) {
                feedback.textContent = "Talebiniz alındı. 1 iş günü içinde dönüş yapacağız.";
                feedback.classList.remove("error");
                feedback.classList.add("success");
            }
            form.reset();
            renderInterestCheckboxes();
        });
    };

    const setCurrentYear = () => {
        const yearElement = container.getElementById("year");
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear().toString();
        }
    };

    // Initial render
    renderModules();
    renderFeatures();
    renderTimeline();
    renderStatusPanel();
    populateFilters();
    initMap();
    updateMetrics();
    renderROISelect();
    renderInterestCheckboxes();
    setupNavigation();
    setupFilterListeners();
    setupROIListener();
    setupContactForm();
    setCurrentYear();

    highlightListing(listings[0]);
    applyFilters();
});
