// Spanish overrides for shared disease-page data (trend-data.js, peer-countries.js,
// disease-world-data.js). Loaded on /es/ disease pages before disease-page.js;
// dxLocalize() merges these over the English data objects.
window.MI_DX_ES = {

  world: {
    heart_disease: {
      label: "Tasa de mortalidad cardiovascular estandarizada por edad (por cada 100 mil)"
    },
    cancer: {
      label: "Tasa de mortalidad por cáncer (todos los tipos) estandarizada por edad (por cada 100 mil)"
    },
    stroke: {
      label: "Tasa de mortalidad por accidente cerebrovascular estandarizada por edad (por cada 100 mil)"
    },
    alzheimers: {
      label: "Tasa de mortalidad por alzhéimer y demencia estandarizada por edad (por cada 100 mil)"
    },
    diabetes: {
      label: "Tasa de mortalidad por diabetes estandarizada por edad (por cada 100 mil)"
    },
    copd: {
      label: "Tasa de mortalidad por enfermedad respiratoria crónica estandarizada por edad (por cada 100 mil)"
    },
    drug_overdose: {
      label: "Tasa de mortalidad por trastornos por consumo de drogas estandarizada por edad (por cada 100 mil)",
      note: "Indicador global aproximado. El IHME define esta categoría como muertes por trastornos de consumo de drogas (sobredosis más secuelas crónicas). Las cifras estatales de EE. UU. usan la definición más amplia de envenenamiento por drogas de CDC WONDER, así que las cifras mundiales y las de EE. UU. no son directamente comparables."
    },
    suicide: {
      label: "Tasa de mortalidad por suicidio (autolesión) estandarizada por edad (por cada 100 mil)"
    },
    firearm: {
      label: "Tasa de mortalidad por violencia interpersonal estandarizada por edad (por cada 100 mil)",
      note: "Indicador global aproximado. El IHME no separa los homicidios con arma de fuego de los cometidos por otros medios a nivel país; esta cifra es la mortalidad por violencia interpersonal (homicidio por cualquier método). Las cifras estatales de EE. UU. siguen siendo específicas de armas de fuego, según CDC WONDER."
    },
    motor_vehicle: {
      label: "Tasa de mortalidad por accidentes de tránsito estandarizada por edad (por cada 100 mil)"
    },
    homicide: {
      label: "Tasa de homicidio (por cada 100 000)"
    },
    incarceration: {
      label: "Tasa de población carcelaria (por cada 100 000)",
      note: "Incluye a las personas condenadas más las que están en prisión preventiva. EE. UU. aparece con 542 en el mapa mundial frente a 360 en el mapa estatal porque las tasas estatales del BJS excluyen las cárceles locales; el WPB sí las incluye. El WPB es la fuente canónica para comparar entre países."
    }
  },

  trend: {
    heart: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por enfermedad cardíaca en EE. UU. cayeron durante una década gracias al efecto acumulado de las estatinas, los stents y el abandono del tabaco, y luego repuntaron alrededor de 2015 y con fuerza durante el COVID. La cifra de 2023 sigue por encima del mínimo de 2010.",
      annotations: [
        { year: 2010, label: "Mínimo de la era de las estatinas" },
        { year: 2020, label: "Repunte por el COVID" }
      ]
    },
    cancer: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes absolutas por cáncer aumentaron levemente porque la población de EE. UU. envejeció y creció; la tasa ajustada por edad viene cayendo desde los años noventa gracias al abandono del tabaco, la detección temprana y mejores tratamientos. Las dos tendencias son reales: mismos datos, distintos denominadores.",
      annotations: [
        { year: 2015, label: "La tasa ajustada por edad sigue cayendo" }
      ]
    },
    stroke: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por accidente cerebrovascular tocaron mínimo entre 2010 y 2013, a medida que se difundió la terapia trombolítica con tPA y los hospitales certificados en atención de ACV. Desde entonces la cifra ha subido, impulsada por el envejecimiento de la población y el aumento del riesgo cardiometabólico.",
      annotations: [
        { year: 2010, label: "Mínimo de la revolución en atención de ACV" }
      ]
    },
    alzheimers: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes registradas por alzhéimer casi se triplicaron desde 1999. Una parte considerable del aumento refleja una mejor codificación diagnóstica y la reclasificación de casos antes anotados como «senilidad» o demencia no especificada, pero la carga real de la enfermedad también creció con el envejecimiento de la población.",
      annotations: [
        { year: 2017, label: "Salto por el cambio de codificación" }
      ]
    },
    diabetes: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por diabetes se dispararon durante el COVID: la diabetes fue una de las señales de comorbilidad más fuertes para desenlaces graves. Fuera de eso, la tendencia sigue el aumento de la obesidad y de la diabetes tipo 2.",
      annotations: [
        { year: 2020, label: "Repunte por el COVID" }
      ]
    },
    copd: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por EPOC se estancaron entre 2015 y 2017 a medida que bajó la prevalencia del tabaquismo en distintas generaciones; desde entonces han ido descendiendo lentamente. La EPOC es la cuarta causa de muerte en EE. UU. y, en relación con su impacto, la enfermedad menos cubierta por los medios.",
      annotations: [
        { year: 2015, label: "Estancamiento por la caída del tabaquismo" }
      ]
    },
    suicide: {
      unit: "Muertes en EE. UU. / año",
      blurb: "El suicidio en EE. UU. subió de forma constante durante la década de 2010, alcanzó su pico en 2018, bajó brevemente en el primer año del COVID y luego volvió a subir. Las muertes se concentran en hombres de mediana edad y mayores, de forma desproporcionada en la región Mountain West.",
      annotations: [
        { year: 2018, label: "Pico previo al COVID" }
      ]
    },
    firearm: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por arma de fuego agrupan suicidio (~55%), homicidio (~42%) y accidentes (~3%). El repunte de 2020-2021 lo impulsó el homicidio; el ascenso sostenido desde mediados de la década de 2010 también es, en buena parte, una historia de suicidio. La caída de 2023 es la primera en ocho años.",
      annotations: [
        { year: 2020, label: "Repunte por la pandemia" }
      ]
    },
    homicide: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "El homicidio en EE. UU. se redujo casi a la mitad desde el pico de la era del crack en 1991 hasta el mínimo de 2014, y luego se disparó en 2020-2021: el mayor incremento en un solo año en más de un siglo. Desde entonces la tasa ha bajado durante dos años consecutivos.",
      annotations: [
        { year: 1991, label: "Pico de la era del crack" },
        { year: 2014, label: "Mínimo previo a la pandemia" },
        { year: 2020, label: "Repunte por la pandemia" }
      ]
    },
    robbery: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "El robo con violencia ha caído más que cualquier otro delito violento, cerca de un 78% desde el pico de 1991. A diferencia del homicidio, no repuntó durante la pandemia; la caída continuó, posiblemente porque había menos gente en espacios públicos.",
      annotations: [
        { year: 1991, label: "Pico" }
      ]
    },
    rape: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "El FBI revisó su definición de violación en 2013 para incluir a todos los géneros y más formas de agresión, por lo que los datos previos a 2013 no son comparables. Las tasas reportadas subieron hasta 2019 —en parte por el cambio de definición, en parte por una mayor disposición a denunciar tras el movimiento #MeToo— y luego cayeron durante la pandemia.",
      annotations: [
        { year: 2013, label: "El FBI revisó la definición" }
      ]
    },
    burglary: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "La mayor caída delictiva en EE. UU. de los últimos 40 años, cerca de un 84% desde el pico de 1980. Contribuyeron la tecnología de seguridad, el envejecimiento demográfico y la desaparición de los hogares que manejaban mucho efectivo. Ningún factor por sí solo explica la magnitud total.",
      annotations: [
        { year: 1980, label: "Pico" },
        { year: 2020, label: "Mínimo durante el COVID" }
      ]
    },
    incarceration: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "El encarcelamiento en EE. UU. se cuadruplicó entre 1980 y su pico de 2008, impulsado por reformas de sentencia (en sentido contrario) y por la guerra contra las drogas. Desde entonces la tasa ha bajado cerca de un 30%, en parte por cambios en las condenas y en parte por la descarcelación durante el COVID. EE. UU. sigue siendo la democracia importante con más personas presas.",
      annotations: [
        { year: 2008, label: "Pico" },
        { year: 2020, label: "Liberaciones por el COVID" }
      ]
    },
    drug_overdose: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Tres olas: opioides recetados (década de 2000), heroína (2010-2015) y opioides sintéticos/fentanilo (2015 en adelante). El pico de 2021 refleja la saturación del fentanilo en el mercado de drogas callejeras. Las muertes se han estabilizado un poco, pero siguen en máximos históricos.",
      annotations: [
        { year: 2013, label: "Ola de heroína" },
        { year: 2017, label: "Comienza la era del fentanilo" },
        { year: 2021, label: "Pico" }
      ]
    },
    motor_vehicle: {
      unit: "Muertes en EE. UU. / año",
      blurb: "Las muertes por vehículos de motor tocaron fondo entre 2011 y 2014, cuando las bolsas de aire, el control de estabilidad (ESC) y las leyes de cinturón se generalizaron en el parque automotor; luego volvieron a subir después de 2015 pese a los autos más seguros, impulsadas por el exceso de velocidad y la distracción del celular. La pandemia revirtió décadas de progreso.",
      annotations: [
        { year: 2014, label: "Mínimo por tecnología de seguridad" },
        { year: 2020, label: "Repunte de la pandemia" }
      ]
    },
    aggravated_assault: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "La agresión con agravantes —ataques con arma o con lesiones graves— siguió la misma caída de los años noventa a 2010 que el resto del crimen violento, y luego subió de forma moderada después de 2019. Menos pronunciada que el repunte de los homicidios, pero en la misma dirección.",
      annotations: [
        { year: 1993, label: "Pico" },
        { year: 2014, label: "Mínimo de la larga caída" }
      ]
    },
    motor_vehicle_theft: {
      unit: "Tasa en EE. UU. / 100 mil",
      blurb: "El único delito contra la propiedad en EE. UU. que se revirtió. El robo de autos cayó durante 25 años a medida que los inmovilizadores de motor se generalizaron en el parque automotor; luego subió un 29 % entre 2019 y 2022, impulsado casi por completo por los modelos Hyundai-Kia vendidos sin inmovilizador y por los tutoriales virales de robo en TikTok.",
      annotations: [
        { year: 2014, label: "Mínimo de la era del inmovilizador" },
        { year: 2021, label: "Comienza el repunte de TikTok" }
      ]
    }
  },

  peer: {
    firearm: {
      label: "Muertes por arma de fuego",
      unit: "por cada 100 mil",
      note: "Incluye todas las intenciones combinadas (homicidio, suicidio y accidente). Estandarizado por edad."
    },
    suicide: {
      label: "Suicidio",
      unit: "por cada 100 mil",
      note: "Tasa de mortalidad por suicidio estandarizada por edad, todos los métodos."
    },
    homicide: {
      label: "Homicidio intencional",
      unit: "por cada 100 mil",
      note: "Víctimas de homicidio intencional, por cualquier medio. El año varía entre 2021 y 2023 según el país."
    },
    incarceration: {
      label: "Tasa de encarcelamiento",
      unit: "por cada 100 mil",
      note: "Población penitenciaria por cada 100 mil habitantes. Cifra más reciente (2022-2024)."
    },
    motor_vehicle: {
      label: "Muertes por accidentes de tránsito",
      unit: "por cada 100 mil",
      note: "Muertes por accidentes de tránsito por cada 100 000, datos de 2021."
    }
  }

};
