"""Mock data for the Influencer Verified demo — caso Camila Serrano."""

CASE_ID = "IVL-2026-0847"

AGENCY = {
    "name": "Talent House Colombia",
    "representative": "Valentina Ríos",
    "role": "Operations Manager",
    "email": "valentina@talenthouse.co",
    "city": "Bogotá, Colombia",
}

INFLUENCER = {
    "full_name": "Camila Serrano",
    "age": 28,
    "city": "Medellín, Colombia",
    "niche": "Lifestyle · Bienestar · Moda sostenible",
    "email": "camila.serrano@gmail.com",
    "document": "CC 1.026.487.392",
    "social_media": {
        "instagram": {
            "handle": "@camilaserrano.co",
            "url": "https://instagram.com/camilaserrano.co",
            "followers": 487_000,
        },
        "tiktok": {
            "handle": "@camilaserrano",
            "url": "https://tiktok.com/@camilaserrano",
            "followers": 312_000,
        },
        "youtube": {
            "handle": "Camila Serrano",
            "url": "https://youtube.com/@camilaserrano",
            "subscribers": 45_200,
        },
    },
    "brands": [
        {
            "name": "Natura Colombia",
            "campaign": "Campaña skincare Q3 2024",
            "year": 2024,
            "contact_email": "marketing@natura.com.co",
        },
        {
            "name": "Totto",
            "campaign": "Colección mochilas sostenibles 2024",
            "year": 2024,
            "contact_email": "influencers@totto.com",
        },
        {
            "name": "Grupo Éxito / Carulla",
            "campaign": "Línea productos orgánicos 2023",
            "year": 2023,
            "contact_email": "trade.marketing@grupoexito.com",
        },
    ],
}


BACKGROUND_RESULT = {
    "antecedentes_judiciales": {
        "estado": "LIMPIO",
        "fuente": "Rama Judicial Colombia · Policía Nacional",
        "detalle": "Sin procesos judiciales activos ni históricos",
    },
    "controversias_digitales": {
        "estado": "SIN ALERTAS GRAVES",
        "menciones_negativas": 3,
        "contexto": "Comentarios críticos menores sobre un patrocinio en 2023, resuelto públicamente",
        "cancelaciones": 0,
        "denuncias_publicas": 0,
    },
    "historial_medios": {
        "menciones_positivas": 47,
        "menciones_neutras": 12,
        "menciones_negativas": 3,
        "tono_general": "POSITIVO",
    },
    "score_reputacional": 91,
    "badges": [
        {"label": "Antecedentes judiciales", "status": "ok", "detail": "Rama Judicial · limpio"},
        {"label": "Sin escándalos relevantes", "status": "ok", "detail": "0 cancelaciones"},
        {"label": "Historial en medios positivo", "status": "ok", "detail": "47 menciones positivas"},
        {"label": "1 controversia menor resuelta", "status": "warn", "detail": "Patrocinio 2023"},
    ],
    "nota_agente": (
        "Se detectó una controversia menor en mayo 2023 relacionada con transparencia "
        "en un patrocinio. La influencer respondió públicamente y resolvió el caso. "
        "No representa riesgo material."
    ),
    "decision": "APROBADO — Sin alertas críticas",
}


SOCIAL_RESULT = {
    "platforms": {
        "instagram": {
            "handle": "@camilaserrano.co",
            "followers": 487_000,
            "engagement_rate": 4.8,
            "benchmark_engagement": 2.1,
            "avg_likes": 8_200,
            "avg_comments": 340,
            "authentic_comments_pct": 87,
            "generic_bot_pct": 13,
            "audience_female_pct": 73,
            "audience_male_pct": 27,
            "audience_colombia_pct": 61,
            "audience_main_age": "22–34 años",
            "growth_90d": 4_200,
            "authenticity_score": 88,
        },
        "tiktok": {
            "handle": "@camilaserrano",
            "followers": 312_000,
            "avg_views": 45_000,
            "completion_rate": 67,
            "avg_shares": 1_200,
            "audience_18_35_pct": 79,
            "authenticity_score": 92,
        },
        "youtube": {
            "handle": "Camila Serrano",
            "subscribers": 45_200,
            "avg_views": 18_000,
            "retention_pct": 58,
            "avg_comments": 290,
            "authenticity_score": 85,
        },
    },
    "audience_gender": [
        {"label": "Femenina", "value": 73},
        {"label": "Masculina", "value": 27},
    ],
    "comments_breakdown": [
        {"label": "Auténticos", "value": 87},
        {"label": "Genéricos", "value": 10},
        {"label": "Spam/Bot", "value": 3},
    ],
    "growth_series": [
        {"month": "Nov 2025", "followers": 470_000},
        {"month": "Dic 2025", "followers": 474_500},
        {"month": "Ene 2026", "followers": 478_900},
        {"month": "Feb 2026", "followers": 481_700},
        {"month": "Mar 2026", "followers": 484_200},
        {"month": "Abr 2026", "followers": 487_000},
    ],
    "radar": [
        {"axis": "Autenticidad", "value": 88},
        {"axis": "Engagement", "value": 96},
        {"axis": "Crecimiento", "value": 84},
        {"axis": "Calidad", "value": 90},
        {"axis": "Alcance", "value": 83},
        {"axis": "Relevancia", "value": 92},
    ],
    "consolidated_score": 89,
    "diagnostico": (
        "Camila Serrano presenta métricas sólidas y consistentes con crecimiento orgánico. "
        "Su engagement rate del 4.8% en Instagram supera más del doble el promedio del "
        "nicho lifestyle (2.1%), lo cual es indicativo de una audiencia genuinamente "
        "comprometida. El 13% de interacciones genéricas está dentro del rango aceptable "
        "para perfiles de su tamaño. No se detectaron picos anómalos de crecimiento que "
        "sugieran compra de seguidores. Su audiencia en Colombia (61%) es relevante para "
        "marcas locales y regionales. TikTok muestra el mayor potencial de crecimiento."
    ),
}


def build_brand_email(brand: dict) -> str:
    return f"""Estimado equipo de Marketing de {brand['name']},

Mi nombre es Sistema de Verificación — Influencer Verified, plataforma de certificación profesional de creadores de contenido en Latinoamérica.

Nos encontramos en proceso de verificación profesional de la creadora Camila Serrano (Instagram: @camilaserrano.co), quien ha declarado haber colaborado con {brand['name']} en el marco de "{brand['campaign']}".

Con el fin de validar esta experiencia profesional, le agradecemos confirmar:

  1. ¿Camila Serrano colaboró con {brand['name']} en el período indicado?
  2. ¿Cumplió con los entregables acordados en tiempo y forma?
  3. ¿Recomendaría trabajar nuevamente con esta creadora?

La respuesta es completamente confidencial y se usará exclusivamente para el proceso de verificación. Puede responder directamente a este correo.

Gracias por su tiempo.

Influencer Verified · Sistema de Verificación Profesional
RealFluencers · Bogotá, Colombia"""


PORTFOLIO_RESULT = {
    "emails": [
        {
            "brand": "Natura Colombia",
            "to": "marketing@natura.com.co",
            "subject": "Verificación de colaboración — Camila Serrano (@camilaserrano.co) — Sistema Influencer Verified",
            "body": build_brand_email({"name": "Natura Colombia", "campaign": "campaña de skincare Q3 2024"}),
            "status": "enviado",
        },
        {
            "brand": "Totto",
            "to": "influencers@totto.com",
            "subject": "Verificación de colaboración — Camila Serrano (@camilaserrano.co) — Sistema Influencer Verified",
            "body": build_brand_email({"name": "Totto", "campaign": "colección mochilas sostenibles 2024"}),
            "status": "enviado",
        },
        {
            "brand": "Grupo Éxito / Carulla",
            "to": "trade.marketing@grupoexito.com",
            "subject": "Verificación de colaboración — Camila Serrano (@camilaserrano.co) — Sistema Influencer Verified",
            "body": build_brand_email({"name": "Grupo Éxito / Carulla", "campaign": "línea de productos orgánicos 2023"}),
            "status": "enviado",
        },
    ],
    "responses": [
        {
            "brand": "Natura Colombia",
            "status": "ok",
            "quote": (
                "Confirmamos colaboración con Camila Serrano en Q3 2024. Fue una experiencia "
                "profesional, entregó a tiempo y superó las expectativas de engagement. "
                "La recomendamos ampliamente."
            ),
            "recommends": True,
        },
        {
            "brand": "Totto",
            "status": "ok",
            "quote": (
                "Sí, trabajamos con Camila en nuestra colección sostenible 2024. "
                "Cumplió todos los entregables. Buena comunicación durante el proceso."
            ),
            "recommends": True,
        },
        {
            "brand": "Grupo Éxito / Carulla",
            "status": "warn",
            "quote": (
                "Confirmamos la colaboración en 2023. Hubo un retraso menor en la entrega "
                "de 2 días, resuelto sin inconvenientes. En general buena experiencia."
            ),
            "recommends": True,
        },
    ],
    "score": 86,
    "nota_agente": (
        "3 de 3 marcas confirmaron colaboraciones. 2 referencias excelentes, "
        "1 referencia buena con retraso menor sin impacto relevante."
    ),
    "decision": "PORTAFOLIO VERIFICADO",
}


SCHEDULING_RESULT = {
    "availability": [
        {"day": "Lunes 28 abr", "slots": [{"time": "09:00", "taken": True}, {"time": "11:00", "taken": True}, {"time": "15:00", "taken": True}]},
        {"day": "Martes 29 abr", "slots": [{"time": "10:00", "taken": False, "selected": True}, {"time": "14:00", "taken": True}, {"time": "16:00", "taken": False}]},
        {"day": "Miércoles 30 abr", "slots": [{"time": "09:00", "taken": True}, {"time": "14:00", "taken": False}, {"time": "16:00", "taken": True}]},
        {"day": "Jueves 1 may", "slots": [{"time": "11:00", "taken": False}, {"time": "13:00", "taken": True}, {"time": "15:00", "taken": True}]},
        {"day": "Viernes 2 may", "slots": [{"time": "09:00", "taken": True}, {"time": "11:00", "taken": True}, {"time": "14:00", "taken": False}]},
    ],
    "appointment": {
        "date": "Martes, 29 de abril de 2026",
        "time": "10:00 AM — 11:00 AM (COT)",
        "psychologist": "Dr. Andrés Molina",
        "psychologist_role": "Especialista en Psicología Organizacional",
        "meet_link": "meet.google.com/ivl-serrano-apr29",
        "invitees": [
            "camila.serrano@gmail.com",
            "valentina@talenthouse.co",
            "andres.molina@realfluencers.co",
        ],
        "preparation_topics": [
            "Profesionalismo y ética publicitaria",
            "Manejo de crisis y controversias",
            "Solidez de marca personal",
            "Relación con marcas y agencias",
        ],
    },
    "decision": "ENTREVISTA AGENDADA",
}


REPORT_RESULT = {
    "case_id": CASE_ID,
    "influencer": "Camila Serrano",
    "global_score": 89,
    "breakdown": [
        {"label": "Antecedentes", "score": 91, "status": "ok", "detail": "Sin alertas críticas"},
        {"label": "Redes sociales", "score": 89, "status": "ok", "detail": "Audiencia verificada y auténtica"},
        {"label": "Portafolio", "score": 86, "status": "ok", "detail": "3/3 marcas confirmadas"},
        {"label": "Entrevista psicológica", "score": None, "status": "pending", "detail": "Agendada 29 abril"},
    ],
    "key_findings": [
        "Engagement rate 4.8% (Instagram) — 2.3x sobre el promedio del nicho",
        "Audiencia 87% auténtica — dentro del rango excelente",
        "1 controversia menor en 2023 — resuelta satisfactoriamente",
        "1 retraso menor en entrega (Éxito/Carulla 2023) — sin impacto relevante",
        "Crecimiento orgánico sostenido — sin señales de compra de seguidores",
    ],
    "ai_recommendation": "APROBAR VERIFICACIÓN",
}


DIAGNOSTIC_STRENGTHS = [
    "Engagement rate excepcional (4.8% vs 2.1% promedio del nicho)",
    "Audiencia auténtica y comprometida (87% interacciones reales)",
    "Crecimiento orgánico sostenido y sin anomalías",
    "Fuerte presencia en TikTok con alto potencial de crecimiento",
    "3 referencias corporativas confirmadas positivamente",
    "Audiencia mayoritariamente femenina (73%) — alineada con su nicho",
]

DIAGNOSTIC_ATTENTION = [
    "13% de comentarios genéricos — dentro del rango aceptable pero monitoreable",
    "Canal de YouTube con menor tracción — oportunidad de desarrollo",
    "1 retraso menor histórico en entrega — recomendar gestión de tiempos",
]

DIAGNOSTIC_RECOMMENDATIONS = [
    "Camila es ideal para campañas de marcas de belleza, moda sostenible y bienestar dirigidas a mujeres colombianas de 22–34 años.",
    "Su mayor fortaleza es TikTok — explotar campañas de contenido nativo con marcas que quieran llegar a audiencias jóvenes.",
    "Recomendamos monitorear transparencia en patrocinios para mantener la coherencia con la exigencia del sello.",
    "Con un plan de contenido de YouTube más consistente, podría crecer 40–60% en suscriptores en 6 meses.",
]

REJECTION_DIAGNOSTIC = {
    "status": "NO APROBADO",
    "reasons": [
        "Score de autenticidad de audiencia por debajo del umbral (< 70/100)",
        "Referencias corporativas no confirmadas (0/3 respondieron)",
        "Controversia activa sin resolución pública documentada",
    ],
    "next_steps": [
        "El influencer puede apelar el proceso en 30 días",
        "Se recomienda plan de mejora en autenticidad de audiencia",
        "Puede reiniciar proceso en 90 días con nuevas referencias",
    ],
}
