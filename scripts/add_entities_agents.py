"""
Добавляет allowedEntities и agentInfo к каждой платформе на основе региона/страны.
Скрипт идемпотентный — если поля уже есть, не перезаписывает.
"""
import re
import os

FILE = "/home/z/my-project/src/lib/fund-data.ts"

with open(FILE, "r", encoding="utf-8") as f:
    content = f.read()

# Карта: регион → allowedEntities (общие правила)
region_entities = {
    "Americas": ["delaware-llc", "spv-subsidiary", "local-llc", "individual"],
    "Латинская Америка": ["panama", "delaware-llc", "spv-subsidiary", "local-llc", "individual"],
    "Океания": ["spv-subsidiary", "local-llc", "individual", "cayman"],
    "Европа ЕС": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Европа не-ЕС": ["cyprus", "spv-subsidiary", "local-llc", "individual", "bvi"],
    "СНГ / бывший СССР": ["georgia-vzp", "spv-subsidiary", "local-llc", "individual", "cyprus"],
    "Ближний Восток": ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"],
    "Азия / Ближний Восток": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual", "bvi"],
    "Южная Азия": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual", "uae-freezone"],
    "Эталон": ["local-llc", "individual"],
}

# Особые правила для конкретных стран (переопределяют регион)
country_overrides = {
    "США": ["delaware-llc", "spv-subsidiary", "local-llc", "individual", "cayman"],
    "Канада": ["spv-subsidiary", "local-llc", "individual", "delaware-llc"],
    "Пуэрто-Рико (США)": ["delaware-llc", "spv-subsidiary", "individual"],
    "Германия": ["cyprus", "spv-subsidiary", "local-llc"],
    "Испания": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Португалия": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Италия": ["cyprus", "spv-subsidiary", "local-llc"],
    "Франция": ["cyprus", "spv-subsidiary", "local-llc"],
    "Нидерланды": ["cyprus", "spv-subsidiary", "local-llc"],
    "Польша": ["cyprus", "spv-subsidiary", "local-llc"],
    "Финляндия": ["cyprus", "spv-subsidiary", "local-llc"],
    "Великобритания": ["cyprus", "bvi", "spv-subsidiary", "local-llc", "individual"],
    "Норвегия": ["cyprus", "spv-subsidiary", "local-llc"],
    "Швейцария": ["cyprus", "spv-subsidiary", "local-llc"],
    "Сербия": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Черногория": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Турция": ["cyprus", "spv-subsidiary", "local-llc", "individual"],
    "Грузия": ["georgia-vzp", "local-llc", "individual", "cyprus"],
    "Армения": ["georgia-vzp", "local-llc", "individual"],
    "Эстония": ["cyprus", "spv-subsidiary", "local-llc"],
    "Латвия": ["cyprus", "spv-subsidiary", "local-llc"],
    "Литва": ["cyprus", "spv-subsidiary", "local-llc"],
    "Молдова": ["georgia-vzp", "local-llc", "individual"],
    "Казахстан": ["spv-subsidiary", "local-llc", "individual"],
    "Узбекистан": ["spv-subsidiary", "local-llc"],
    "Азербайджан": ["spv-subsidiary", "local-llc"],
    "ОАЭ": ["uae-freezone", "spv-subsidiary", "local-llc", "individual", "cayman"],
    "Саудовская Аравия": ["uae-freezone", "spv-subsidiary", "local-llc"],
    "Катар": ["uae-freezone", "spv-subsidiary", "local-llc", "individual"],
    "Бахрейн": ["uae-freezone", "spv-subsidiary", "local-llc", "individual"],
    "Израиль": ["spv-subsidiary", "local-llc", "individual", "cyprus"],
    "Оман": ["uae-freezone", "spv-subsidiary", "local-llc"],
    "Япония": ["hongkong", "spv-subsidiary", "individual"],
    "Южная Корея": ["hongkong", "spv-subsidiary", "local-llc", "individual"],
    "Сингапур": ["singapore", "spv-subsidiary", "local-llc", "individual"],
    "Китай": ["hongkong", "spv-subsidiary", "individual"],
    "Филиппины": ["hongkong", "spv-subsidiary", "local-llc", "individual"],
    "Индонезия (Бали)": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Вьетнам": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Таиланд": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Малайзия": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Гонконг": ["hongkong", "spv-subsidiary", "local-llc", "individual"],
    "Тайвань": ["hongkong", "spv-subsidiary", "local-llc"],
    "Камбоджа": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Индия": ["singapore", "hongkong", "spv-subsidiary", "local-llc", "individual"],
    "Пакистан": ["hongkong", "spv-subsidiary", "local-llc", "individual"],
    "Бангладеш": ["hongkong", "singapore", "spv-subsidiary", "local-llc", "individual"],
    "Бразилия": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Мексика": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Аргентина": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Колумбия": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Чили": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Перу": ["panama", "spv-subsidiary", "local-llc", "individual"],
    "Россия": ["local-llc", "individual"],
}

# Карта: страна → agentInfo (типовые данные)
country_agents = {
    "США": {
        "required": "Рекомендуется",
        "agentTypes": ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"],
        "howToFind": "Copart Registered Brokers, Manheim Dealer Auctions, NAR (Realtors), LinkedIn",
        "typicalConditions": "Депозит $400–$1000, комиссия $200–$1000 за лот + 1–5% от стоимости",
        "estimatedCost": "$400–$2K за сделку",
    },
    "Германия": {
        "required": "Обязательно",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "IVD (Immobilienverband Deutschland), местный Notariat, Rechtsanwaltskammer",
        "typicalConditions": "Обязательный нотариус. Адвокат €200–€500/час. Notary Fee по Gerichtskostengesetz",
        "estimatedCost": "€2K–€8K за сделку",
    },
    "Испания": {
        "required": "Обязательно",
        "agentTypes": ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary"],
        "howToFind": "Consejo General del Notariado, Colegio de Abogados, Ilustre Colegio Notarial",
        "typicalConditions": "Notaría 0.5–2% от стоимости. Gestoría €500–€1500. Обязательный NIE номер",
        "estimatedCost": "€1.5K–€5K за сделку",
    },
    "ОАЭ": {
        "required": "Обязательно",
        "agentTypes": ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"],
        "howToFind": "Dubai Economic Department, RERA Brokers, DLD Broker Registry, Free Zone Authority",
        "typicalConditions": "Local Sponsor $5K–$30K/год. В Free Zone не нужен. RERA broker 2% комиссии",
        "estimatedCost": "$2K–$15K за сделку + sponsorship",
    },
    "Саудовская Аравия": {
        "required": "Обязательно",
        "agentTypes": ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"],
        "howToFind": "Ministry of Commerce, Saudi Chambers, Riyadh Chamber of Commerce broker list",
        "typicalConditions": "Local Sponsor обязателен (mainland). 51% доли. PoA с отказом от управления",
        "estimatedCost": "$5K–$20K/год sponsorship",
    },
    "Катар": {
        "required": "Обязательно",
        "agentTypes": ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"],
        "howToFind": "Ministry of Commerce and Industry, Qatar Chamber, Mazad-registered brokers",
        "typicalConditions": "QID обязателен. Sponsor для mainland. Mazad-аккаунт с VERIFIED статусом",
        "estimatedCost": "$2K–$10K за сделку",
    },
    "Китай": {
        "required": "Обязательно",
        "agentTypes": ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)"],
        "howToFind": "Alibaba Judicial Auction partners, местные law firms с лицензией WFOE",
        "typicalConditions": "Агент обязателен для иностранцев. Комиссия 1–3% + услуги $1K–$5K",
        "estimatedCost": "$2K–$10K за сделку",
    },
    "Япония": {
        "required": "Обязательно",
        "agentTypes": ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"],
        "howToFind": "JU Group members, TMC Export, USS-registered exporters, JUMVEA members",
        "typicalConditions": "Членский взнос $500/год. FOB fee $1000/авто. Экспортные документы $500",
        "estimatedCost": "$1K–$3K за авто",
    },
    "Грузия": {
        "required": "Не требуется",
        "agentTypes": ["Адвокат / Solicitor / Notary"],
        "howToFind": "Грузинская Ассоциация Нотариусов, адвокаты по банкротствам",
        "typicalConditions": "Прямое участие возможно. Нотариус $200–$500. Адвокат $100/час",
        "estimatedCost": "$200–$1K за сделку",
    },
    "Бразилия": {
        "required": "Обязательно",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "OAB (Ordem dos Advogados do Brasil), Cartório de Registro de Imóveis",
        "typicalConditions": "CNJP для иностранцев обязателен. CPF. Адвокат R$5K–R$20K за сделку",
        "estimatedCost": "R$5K–R$30K за сделку",
    },
    "Таиланд": {
        "required": "Рекомендуется",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "Law Society of Thailand, Thai Condominium Association, LED.go.th partners",
        "typicalConditions": "Иностранцы — только condominium. Land Department auction — Thai ID. Адвокат 50K–200K THB",
        "estimatedCost": "50K–200K THB за сделку",
    },
    "Индия": {
        "required": "Рекомендуется",
        "agentTypes": ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"],
        "howToFind": "IBBI (Insolvency and Bankruptcy Board of India), Bar Council of India, MSTC empanelled",
        "typicalConditions": "PAN, цифровой подписи (DSC) обязательно. EMD 10–25%. Адвокат ₹50K–₹5L",
        "estimatedCost": "₹50K–₹5L за сделку",
    },
    "Филиппины": {
        "required": "Обязательно",
        "agentTypes": ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"],
        "howToFind": "PRC Real Estate Service, Bureau of Customs accredited brokers, Integrated Bar of the Philippines",
        "typicalConditions": "TIN, Bid bond 20%. Customs broker лицензия обязателен для BOC",
        "estimatedCost": "₱50K–₱500K за сделку",
    },
    "Индонезия (Бали)": {
        "required": "Обязательно",
        "agentTypes": ["Лицензированный аукционный брокер", "Нотариус (Notary Public)", "Локальный партнёр (Local Sponsor)"],
        "howToFind": "AREBI (Asosiasi Real Estate Broker Indonesia), местный Notary/PPAT, Bali Property Agents",
        "typicalConditions": "Kitas/паспорт + местный номинальный владелец для земли (hak milik). Notary 1–2%",
        "estimatedCost": "IDR 50M–200M за сделку",
    },
    "Вьетнам": {
        "required": "Обязательно",
        "agentTypes": ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"],
        "howToFind": "Vietnam Association of Realtors (VARS), Ministry of Justice accredited auctioneers",
        "typicalConditions": "Decree 172/2024. Иностранцы — 30% квартир в доме. Auctioneer лицензия обязательна",
        "estimatedCost": "VND 50M–200M за сделку",
    },
}

# Дефолтный agentInfo по региону (если нет country-specific)
region_agents_default = {
    "Americas": {
        "required": "Рекомендуется",
        "agentTypes": ["Bidder Service / Agent Service", "Лицензированный аукционный брокер"],
        "howToFind": "Сайт аукциона (раздел Brokers), NAR для недвижимости, LinkedIn",
        "typicalConditions": "Комиссия 1–5% + ставка $200–$1000. Депозит $400–$1000",
        "estimatedCost": "$500–$3K за сделку",
    },
    "Латинская Америка": {
        "required": "Обязательно",
        "agentTypes": ["Нотариус (Notary Public)", "Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "Национальный реестр нотариусов, Colegio de Abogados, таможенные брокеры",
        "typicalConditions": "Нотариус 0.5–2%. Адвокат $1K–$5K. Депозит 10–20%",
        "estimatedCost": "$1.5K–$8K за сделку",
    },
    "Океания": {
        "required": "Рекомендуется",
        "agentTypes": ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"],
        "howToFind": "REIA (Real Estate Institute of Australia), RICS, Law Society",
        "typicalConditions": "FIRB одобрение для иностранцев. Broker 2–5%. Conveyancer $800–$2000",
        "estimatedCost": "A$2K–A$10K за сделку",
    },
    "Европа ЕС": {
        "required": "Рекомендуется",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "Council of Bars and Law Societies of Europe (CCBE), национальные нотариальные палаты",
        "typicalConditions": "Нотариус 0.5–2%. Адвокат €200–€500/час. Регистрация в Land Registry",
        "estimatedCost": "€1K–€8K за сделку",
    },
    "Европа не-ЕС": {
        "required": "Рекомендуется",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "Национальные Барные ассоциации, Law Society, Chamber of Notaries",
        "typicalConditions": "Нотариус 0.5–2%. Адвокат £100–£400/час или $200–$500",
        "estimatedCost": "$1K–$6K за сделку",
    },
    "СНГ / бывший СССР": {
        "required": "Рекомендуется",
        "agentTypes": ["Адвокат / Solicitor / Notary", "Лицензированный аукционный брокер"],
        "howToFind": "Национальные палаты адвокатов, нотариальные палаты,服务平台 самих аукционов",
        "typicalConditions": "Нотариус $100–$500. Адвокат $50–$200/час. Государственная пошлина 1%",
        "estimatedCost": "$300–$2K за сделку",
    },
    "Ближний Восток": {
        "required": "Обязательно",
        "agentTypes": ["Локальный партнёр (Local Sponsor)", "Лицензированный аукционный брокер"],
        "howToFind": "Ministry of Commerce, Chamber of Commerce, RERA/UAE brokers, Free Zone Authority",
        "typicalConditions": "Sponsor $5K–$30K/год. Broker 2%. Депозит 5–20%",
        "estimatedCost": "$2K–$15K за сделку",
    },
    "Азия / Ближний Восток": {
        "required": "Обязательно",
        "agentTypes": ["Лицензированный аукционный брокер", "Локальный партнёр (Local Sponsor)", "Адвокат / Solicitor / Notary"],
        "howToFind": "Национальные ассоциации риелторов (REIA, REIQ), Bar Council, Notary Public registry",
        "typicalConditions": "Sponsor для mainland. Broker 1–3%. Notary 1%. Иностранцы — ограничения по типу актива",
        "estimatedCost": "$1K–$8K за сделку",
    },
    "Южная Азия": {
        "required": "Рекомендуется",
        "agentTypes": ["Лицензированный аукционный брокер", "Адвокат / Solicitor / Notary"],
        "howToFind": "IBBI (Индия), Bar Council, MSTC empanelled brokers, PRC accredited brokers (PH)",
        "typicalConditions": "PAN/CNIC/TIN обязательно. EMD 10–25%. Адвокат $500–$3K",
        "estimatedCost": "$500–$3K за сделку",
    },
    "Эталон": {
        "required": "Не требуется",
        "agentTypes": [],
        "howToFind": "Только для граждан РФ",
        "typicalConditions": "Участие только через ЕСИА/Госуслуги",
        "estimatedCost": "—",
    },
}


def get_entities(country: str, region: str) -> list:
    if country in country_overrides:
        return country_overrides[country]
    return region_entities.get(region, ["spv-subsidiary", "local-llc", "individual"])


def get_agent_info(country: str, region: str) -> dict:
    if country in country_agents:
        return country_agents[country]
    return region_agents_default.get(region, region_agents_default["Эталон"])


def format_entities(entities: list) -> str:
    """Форматирует массив ID юр.лиц как TypeScript-массив."""
    inner = ", ".join(f'"{e}"' for e in entities)
    return f"[{inner}]"


def format_agent_info(agent: dict) -> str:
    """Форматирует agentInfo как TypeScript-объект."""
    types_str = ", ".join(f'"{t}"' for t in agent.get("agentTypes", []))
    return (
        "agentInfo: { "
        f'required: "{agent["required"]}", '
        f"agentTypes: [{types_str}], "
        f'howToFind: "{agent["howToFind"]}", '
        f'typicalConditions: "{agent["typicalConditions"]}", '
        f'estimatedCost: "{agent["estimatedCost"]}"'
        " }"
    )


# Регекс: находим все строки платформ вида `{ region: "...", country: "...", ... requirements: "..." },`
# Добавляем allowedEntities и agentInfo после requirements, если их ещё нет
pattern = re.compile(
    r'(requirements:\s*"[^"]*"\s*)\}(,?\s*\n)',
    re.MULTILINE,
)

count = 0

def replace(match):
    global count
    # Найдём всю строку с платформой
    start = match.start()
    line_start = content.rfind('\n', 0, start) + 1
    line = content[line_start:match.end()]
    
    # Извлечём country и region
    country_match = re.search(r'country:\s*"([^"]+)"', line)
    region_match = re.search(r'region:\s*"([^"]+)"', line)
    if not country_match or not region_match:
        return match.group(0)
    
    country = country_match.group(1)
    region = region_match.group(1)
    
    # Если уже есть allowedEntities — пропускаем
    if "allowedEntities:" in line or "agentInfo:" in line:
        return match.group(0)
    
    entities = get_entities(country, region)
    agent = get_agent_info(country, region)
    
    entities_str = format_entities(entities)
    agent_str = format_agent_info(agent)
    
    count += 1
    return f'{match.group(1)}, allowedEntities: {entities_str}, {agent_str} }}{match.group(2)}'

new_content = pattern.sub(replace, content)

with open(FILE, "w", encoding="utf-8") as f:
    f.write(new_content)

print(f"Обновлено платформ: {count}")
