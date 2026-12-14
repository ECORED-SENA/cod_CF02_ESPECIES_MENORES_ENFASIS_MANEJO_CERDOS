<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 4
        h1 Sanidad porcina
      p.mb-5 La sanidad porcina comprende el conjunto de acciones preventivas, de vigilancia, diagnóstico, tratamiento y control destinadas a mantener la salud de los animales, disminuir la presentación de enfermedades y garantizar una producción segura y eficiente. Un adecuado programa sanitario debe integrarse con la nutrición, el manejo, el bienestar animal, la bioseguridad y los registros de la unidad productiva.
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Plan sanitario y prevención de enfermedades
      p.mb-5 El plan sanitario es una herramienta de planificación que establece las actividades necesarias para prevenir, detectar y controlar enfermedades de acuerdo con las características de cada explotación. Debe elaborarse considerando la edad de los animales, sistema productivo, condiciones ambientales, antecedentes sanitarios, riesgos de la zona y orientación técnica del médico veterinario. Un plan sanitario eficaz se apoya en cuatro acciones complementarias, que se describen a continuación.
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Identificación de riesgos sanitarios")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img1.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Identificación de riesgos sanitarios
              p.mb-0 Antes de establecer las medidas sanitarias, es necesario reconocer los principales riesgos presentes en la explotación. Se deben evaluar el ingreso de animales, personas y vehículos, calidad del agua y alimento, presencia de vectores, manejo de cadáveres, condiciones de las instalaciones, densidad animal y antecedentes de enfermedades.
        .py-3.py-md-4(titulo="Prevención")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img2.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Prevención
              p.mb-0 La prevención busca disminuir la probabilidad de aparición de enfermedades mediante vacunación cuando corresponda, bioseguridad, higiene, alimentación adecuada, suministro de agua segura, control de plagas, manejo apropiado de animales y vigilancia permanente.
        .py-3.py-md-4(titulo="Vigilancia sanitaria")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img3.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Vigilancia sanitaria
              p.mb-0 La evaluación diaria permite identificar oportunamente animales enfermos. Se deben revisar comportamiento, consumo de alimento y agua, temperatura cuando esté indicada, respiración, tos, secreciones, diarrea, vómito, lesiones, cojera, condición corporal y mortalidad.
        .py-3.py-md-4(titulo="Aislamiento de animales enfermos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img4.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Aislamiento de animales enfermos
              p.mb-0 Los animales que presenten signos compatibles con enfermedad deben ser identificados y manejados según las condiciones sanitarias de la explotación. Cuando sea necesario, se debe establecer aislamiento para reducir el riesgo de transmisión y facilitar la evaluación y tratamiento bajo orientación profesional.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Programa sanitario
      p.mb-5 El programa sanitario debe precisar actividades, frecuencia, responsables y registros según los riesgos del predio. La relación siguiente explica la finalidad de sus principales componentes.
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-xl-6
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 7.
                span Actividades del programa sanitario
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Actividad
                      th.texto-left Finalidad
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Vigilancia diaria
                      td.texto-left Detectar tempranamente alteraciones de salud
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Vacunación
                      td.texto-left Prevenir enfermedades específicas cuando esté indicada
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Control de parásitos
                      td.texto-left Reducir las pérdidas asociadas a parasitosis
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Limpieza y desinfección
                      td.texto-left Disminuir la carga de agentes infecciosos
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Control de plagas
                      td.texto-left Reducir la transmisión mecánica o biológica de agentes
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Manejo de enfermos
                      td.texto-left Evitar la diseminación y favorecer su recuperación
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Manejo de cadáveres
                      td.texto-left Disminuir riesgos sanitarios y ambientales
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Registros
                      td.texto-left Facilitar seguimiento, análisis y toma de decisiones
          Separador
          #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 4.2 Principales enfermedades y reconocimiento de signos clínicos
          .row.justify-content-center.align-items-center.mb-5
            .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t4/img5.png', alt='' style="max-width: 500px").m-auto
            .col-xl
              .box___style_1.color___3(data-aos="fade-left").mb-3
                p.mb-0 El reconocimiento temprano de signos clínicos es fundamental para actuar oportunamente. El productor o aprendiz debe aprender a identificar cambios respecto al comportamiento normal del animal, sin sustituir el diagnóstico realizado por el médico veterinario.
              p.mb-0 Las alteraciones de salud se reconocen con mayor facilidad cuando se agrupan según el sistema afectado, como se presenta enseguida.
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Alteraciones respiratorias
                  p.mb-0 Los problemas respiratorios pueden manifestarse mediante tos, estornudos, secreción nasal, dificultad respiratoria, respiración abdominal, fiebre, disminución del consumo y retraso en el crecimiento. Entre los agentes y enfermedades de importancia se encuentran diferentes procesos bacterianos, virales y parasitarios. La presentación depende de la edad, inmunidad, ambiente, ventilación, densidad y bioseguridad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img6.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Enfermedades digestivas
                  p.mb-0 Los trastornos digestivos pueden incluir diarrea, deshidratación, pérdida de peso, reducción del consumo, vómito, debilidad y alteraciones en las heces. En lechones, la deshidratación puede avanzar rápidamente y ocasionar pérdidas importantes. Por esta razón, deben evaluarse las características de las heces, el consumo de agua y el estado general, y solicitarse atención profesional cuando aparezcan alteraciones. La vigilancia no sustituye la identificación de la causa.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img7.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Enfermedades reproductivas
                  p.mb-0 Las alteraciones reproductivas pueden evidenciarse mediante repetición de celo, abortos, descargas vulvares anormales, aumento de nacidos débiles, infertilidad, disminución de la tasa de partos o alteraciones en la supervivencia de los lechones. La información reproductiva debe analizarse conjuntamente con los registros de monta o inseminación, diagnóstico de gestación, partos, nacidos vivos, nacidos muertos y destetados.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img8.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Enfermedades sistémicas
                  p.mb-0 Algunos procesos producen signos generales como fiebre, depresión, inapetencia, debilidad, cambios en la coloración de piel o mucosas, aumento de mortalidad o alteraciones neurológicas. La aparición simultánea de signos en varios animales debe considerarse una señal de alerta y requiere evaluación sanitaria.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img9.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Alteraciones locomotoras
                  p.mb-0 La cojera, dificultad para levantarse, inflamación articular, dolor, lesiones en las extremidades o cambios en la marcha pueden estar asociados con traumatismos, problemas articulares, infecciones, pisos inadecuados o deficiencias de manejo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img10.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Signos clínicos de alerta
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img11.png', alt='' style="width: 570px").m-auto
          .col-xl.fit___box_container
            p Se debe prestar especial atención a:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Disminución marcada del consumo de alimento.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Disminución o ausencia del consumo de agua.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Fiebre o temperatura corporal anormal.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Tos o dificultad respiratoria.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Diarrea persistente.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Vómito.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Secreciones nasales u oculares anormales.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Abortos o alteraciones reproductivas.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Cojera o incapacidad para desplazarse.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Lesiones o inflamaciones.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Depresión o aislamiento del grupo.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Mortalidad superior a la esperada.
      p.mb-0 Un signo clínico aislado no permite establecer por sí mismo un diagnóstico. La interpretación debe considerar anamnesis, edad, etapa productiva, antecedentes, evolución del cuadro y, cuando corresponda, pruebas diagnósticas.
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Vacunación según etapa productiva
      p La vacunación constituye una herramienta preventiva que debe formar parte de un programa sanitario diseñado de acuerdo con los riesgos específicos de la explotación.
      p.mb-5 No existe un único calendario de vacunación aplicable a todas las granjas. La selección de vacunas, edades, dosis, vías y frecuencia debe establecerse de acuerdo con la situación epidemiológica, antecedentes de la granja, recomendaciones del fabricante y criterio del médico veterinario.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Principios para una vacunación adecuada
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img12.png', alt='' style="width: 570px").m-auto
          .col-xl.fit___box_container
            p Antes de vacunar se debe verificar:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Identificación correcta del producto.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Especie y categoría animal autorizada.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Fecha de vencimiento.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Integridad del envase.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Condiciones de almacenamiento.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Cadena de frío cuando corresponda.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Dosis indicada por el fabricante.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Vía de administración.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Estado sanitario de los animales.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Higiene del material de aplicación.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Vacunación por etapas
      p.mb-5 Las decisiones de vacunación cambian según la categoría de animal. Cada etapa presenta las siguientes consideraciones.
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t4/img13.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Lechones
                    p.mb-0.text-center Las estrategias deben considerar la inmunidad materna, edad, riesgos presentes y programa sanitario de la explotación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Recría y crecimiento
                    p.mb-0.text-center Se pueden establecer refuerzos o nuevas intervenciones según el riesgo sanitario y el programa establecido.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Hembras de reemplazo
                    p.mb-0.text-center Deben recibir el manejo sanitario necesario para ingresar al grupo reproductivo con un adecuado estado sanitario e inmunitario.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Hembras gestantes
                    p.mb-0.text-center Algunas vacunas pueden formar parte de programas orientados a proteger a la madre y favorecer la protección de los lechones, siempre bajo recomendación profesional.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t4/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Reproductores
                    p.mb-0.text-center Deben mantenerse dentro del programa sanitario de la explotación, considerando riesgos reproductivos y sanitarios.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo de vacunas
      p.mb-0 Las vacunas deben conservarse según las condiciones establecidas en la etiqueta y ficha técnica. No deben utilizarse productos vencidos, deteriorados o que hayan perdido las condiciones de conservación requeridas. Toda vacunación debe quedar registrada.
      Separador
      #t_4_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.4 Desparasitación y uso de vermífugos
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 El control de parásitos debe formar parte del programa sanitario y no debe basarse exclusivamente en la aplicación rutinaria de medicamentos.
          p.mb-0 La decisión de utilizar un antiparasitario debe considerar el sistema de producción, antecedentes de parasitosis, edad, categoría animal, condiciones de alojamiento, resultados de vigilancia y, cuando sea posible, pruebas diagnósticas.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t4/img19.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Principales grupos de parásitos
      p.mb-5 Los parásitos de importancia en la producción porcina se agrupan según su localización y el efecto que producen.
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Parásitos gastrointestinales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img20.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Parásitos gastrointestinales
              p.mb-0 Pueden afectar la absorción de nutrientes, crecimiento y condición corporal.
        .py-3.py-md-4(titulo="Parásitos respiratorios")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img21.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Parásitos respiratorios
              p.mb-0 Algunos pueden producir alteraciones respiratorias y afectar el desempeño productivo.
        .py-3.py-md-4(titulo="Parásitos externos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Parásitos externos
              p.mb-0 Pueden generar irritación, lesiones, estrés y pérdida de condición, además de favorecer la transmisión de determinados agentes.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Criterios para utilizar vermífugos
      .box___color-text-imgright(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.fit___box_container
            p Antes de administrar un producto, se debe verificar:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Peso aproximado o peso individual del animal.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Principio activo.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Concentración del producto.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Dosis recomendada.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Vía de administración.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Intervalo entre tratamientos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Tiempo de retiro.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Contraindicaciones y precauciones.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Estado fisiológico del animal.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Compatibilidad con otros tratamientos.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img23.png', alt='' style="width: 500px").m-auto
      p.mb-5 La subdosificación puede favorecer tratamientos ineficaces y contribuir al desarrollo de resistencia antiparasitaria. La sobredosificación puede aumentar el riesgo de efectos adversos y residuos.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Prevención de parasitosis
      p.mb-0 El tratamiento debe complementarse con medidas de manejo como limpieza, manejo adecuado de estiércol, control de humedad, rotación o manejo de áreas cuando sea aplicable, higiene de equipos y reducción de condiciones que favorezcan la permanencia de agentes parasitarios.
      Separador
      #t_4_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.5 Manejo seguro de medicamentos veterinarios
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t4/img24.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___3(data-aos="fade-left").mb-3
            p.mb-0 Los medicamentos veterinarios deben utilizarse de manera responsable para proteger la salud animal, reducir riesgos para los trabajadores y evitar la presencia de residuos no permitidos en productos de origen animal.
          p.mb-0 El uso responsable de medicamentos abarca desde su almacenamiento hasta la disposición final de los residuos, según se detalla a continuación.
      .bg___slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Almacenamiento
                  p.mb-0 Los medicamentos deben mantenerse en un lugar limpio, organizado y protegido de condiciones ambientales que puedan deteriorarlos. Se deben respetar las condiciones de temperatura, luz y humedad indicadas por el fabricante. Los productos deben mantenerse identificados y separados de alimentos para animales, productos químicos incompatibles y elementos que puedan generar contaminación.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img25.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Administración
                  p.mb-0 La administración debe realizarse utilizando la dosis, vía, frecuencia y duración establecidas para el producto y bajo orientación profesional cuando corresponda. La selección del sitio y técnica de aplicación debe reducir lesiones, dolor, contaminación y riesgos para el animal y el operador.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img26.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Tiempo de retiro
                  p.mb-0 El tiempo de retiro corresponde al período que debe transcurrir entre la última administración del medicamento y el aprovechamiento de productos de origen animal destinados al consumo. Este período debe respetarse estrictamente de acuerdo con la información oficial del producto.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img27.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Eliminación de residuos
                  p.mb-0 Los envases, agujas, jeringas y otros residuos derivados del uso de medicamentos deben manejarse de acuerdo con los procedimientos de gestión de residuos de la explotación y la normativa aplicable, evitando su reutilización indebida o disposición en lugares que puedan generar riesgos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t4/img28.png', alt='' style="max-width: 500px").m-auto
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Prevención de errores
      p.mb-5 Los errores en la aplicación de medicamentos se reducen al seguir una secuencia ordenada en cada tratamiento.
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-0
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Identificar
                    p.mb-0 Se identifica el animal o lote que recibirá el tratamiento.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img29.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img30.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Verificar el producto
                    p.mb-0 Se comprueban nombre, principio activo, concentración, fecha de vencimiento y estado del envase.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Calcular la dosis
                    p.mb-0 La dosis se calcula de acuerdo con el peso del animal y la indicación del producto.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img31.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img32.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Revisar la vía
                    p.mb-0 Se confirma la vía de administración y el sitio de aplicación adecuados.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Administrar
                    p.mb-0 El producto se aplica con técnica higiénica y sujeción segura para el animal y el operador.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img33.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img34.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 6. Registrar
                    p.mb-0 Se anotan fecha, animal o lote, producto, dosis, vía y responsable.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 7. Respetar el retiro
                    p.mb-0 Se cumple el tiempo de retiro antes de enviar el animal a sacrificio o aprovechar sus productos.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img35.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t4/img36.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 8. Verificar la respuesta
                    p.mb-0 Se hace seguimiento a la evolución del animal y se reporta cualquier reacción adversa.
      Separador
      #t_4_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.6 Registros sanitarios y trazabilidad
      p.mb-5 Los registros sanitarios permiten conocer qué ocurrió con los animales, cuándo se realizó una intervención, qué producto se utilizó y cuál fue la respuesta registrada. Una adecuada trazabilidad facilita identificar problemas, evaluar resultados, demostrar el cumplimiento de procedimientos y tomar decisiones basadas en información. Un registro sanitario debe permitir reconstruir la intervención y comprobar su resultado. La información siguiente relaciona los datos necesarios con su utilidad para el seguimiento y la trazabilidad.
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-5
            .col-xl-6
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 8.
                span Información del registro sanitario
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Información
                      th.texto-left Utilidad
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Fecha
                      td.texto-left Permite establecer la secuencia de los acontecimientos
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Identificación del animal o lote
                      td.texto-left Permite localizar los animales intervenidos
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Etapa productiva
                      td.texto-left Relaciona el evento con la fase de producción
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Signos identificados
                      td.texto-left Permite documentar la condición sanitaria
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Diagnóstico o sospecha
                      td.texto-left Orienta el seguimiento
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Producto utilizado
                      td.texto-left Permite identificar el tratamiento
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Principio activo
                      td.texto-left Facilita la trazabilidad farmacológica
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Dosis y vía
                      td.texto-left Permite verificar la correcta administración
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Responsable
                      td.texto-left Identifica quién realizó la actividad
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Tiempo de retiro
                      td.texto-left Permite evitar el envío prematuro a sacrificio
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Evolución
                      td.texto-left Permite evaluar la respuesta
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Mortalidad
                      td.texto-left Permite identificar tendencias sanitarias
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Registros básicos
      .box___color-text-imgleft(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img37.png', alt='' style="width: 570px").m-auto
          .col-xl.fit___box_container
            p La explotación debe organizar registros relacionados con:
            ul.fa-ul.estilo___ul.mb-0
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Vacunaciones.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Tratamientos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Desparasitaciones.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Mortalidad.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Enfermedades y signos clínicos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Necropsias cuando se realicen.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Ingresos y salidas de animales.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Movimientos internos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Uso de medicamentos.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Tiempos de retiro.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Limpieza y desinfección.
              li.mb-0
                span.fa-li
                  i.fas.fa-check-circle
                | Control de plagas.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Análisis de los registros
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Registrar información no es suficiente. Los datos deben analizarse para identificar tendencias y tomar decisiones.
          p.mb-0 La secuencia de análisis consiste en registrar, organizar, analizar, comparar, identificar riesgos, tomar decisiones y verificar resultados.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t4/img38.png', alt='' style="max-width: 500px").m-auto
      .box___style_1.color___3(data-aos="zoom-in").mb-5
        h5 Ejemplo
        p.mb-0 Un aumento progresivo de diarreas en lechones puede indicar la necesidad de revisar higiene, manejo del calostro, alimentación, agua, ambiente, densidad, bioseguridad y posibles agentes infecciosos.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Trazabilidad sanitaria
      p.mb-0 La trazabilidad permite reconstruir el historial sanitario de un animal o grupo desde su ingreso hasta su salida de la explotación. Para ello es fundamental mantener registros legibles, completos, actualizados y protegidos contra pérdida o deterioro.
      Separador
      #t_4_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.7 Integración de la sanidad porcina
      .row.justify-content-center.align-items-center.mb-5
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/t4/img39.png', alt='' style="max-width: 500px").m-auto
        .col-xl
          .box___style_1.color___3(data-aos="fade-left").mb-3
            p.mb-0 La sanidad no debe manejarse como una actividad aislada. El resultado sanitario depende de la interacción entre #[b manejo, nutrición, agua, ambiente, bioseguridad, bienestar, reproducción y vigilancia].
          p.mb-0 La sanidad se gestiona como una secuencia de prevención, vigilancia, detección, diagnóstico, intervención, registro, evaluación y mejora.Un sistema sanitario eficiente permite reducir pérdidas productivas, mejorar el bienestar animal, disminuir el uso innecesario de medicamentos y fortalecer la inocuidad de los productos porcinos.
      .call___to_action.mb-0(data-aos="flip-up")
        .row.align-items-center
          .col-xl-auto.mb-4.mb-lg-0(data-aos="fade-right")
            figure
              img(src='@/assets/curso/temas/t4/img40.svg', alt='' style="max-width: 85px").m-auto
          .col-xl.mb-4.mb-lg-0
            h4 Bioseguridad y prácticas integrales de producción porcina
            p.mb-0 Los invitamos a consultar el anexo #[b Bioseguridad y prácticas integrales de producción porcina], en el que podrán profundizar en las medidas de prevención sanitaria, el control de ingreso de personas, animales y vehículos, la limpieza y desinfección de instalaciones y el manejo integral de los porcinos.
          .col-xl-2
            a.boton.color-acento-botones.texto-negro(:href="obtenerLink('/downloads/Anexos/Anexo_01_Bioseguridad_Practicas_Produccion_Porcina.pdf')" target="_blank" type="application/pdf")
              span Descargar
              i.fas.fa-file-download

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
