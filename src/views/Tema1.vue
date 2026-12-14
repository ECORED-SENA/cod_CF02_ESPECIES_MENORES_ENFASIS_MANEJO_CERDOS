<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 1
        h1 Manejo de la producción porcícola
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_2(data-aos="fade-right")
            p.mb-0 El manejo de la producción porcina comprende las actividades realizadas para mantener a los animales en condiciones adecuadas de salud, alimentación, confort, higiene, productividad y bienestar durante las diferentes etapas de su vida. Las Buenas Prácticas Ganaderas buscan reducir riesgos biológicos, físicos y químicos en la producción primaria y fortalecer la sanidad, el bienestar animal, la inocuidad y la protección ambiental.
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img1.png', alt='').m-auto
        .col-xl-3
          p.mb-0 El manejo debe realizarse con personal capacitado, procedimientos definidos, registros y seguimiento permanente de los animales. La evaluación del bienestar porcino incorpora indicadores relacionados con el propio animal, los recursos disponibles y la gestión de la explotación.
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Manejo según etapas productivas
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Los requerimientos de los porcinos cambian durante su vida. Por esta razón, el manejo debe adaptarse a la edad, peso, estado fisiológico, finalidad productiva y condiciones ambientales de cada grupo.
          p.mb-0 Adaptar el manejo permite atender las necesidades específicas de cada etapa y prevenir problemas productivos, sanitarios y de bienestar. La comparación siguiente relaciona la tarea principal con los aspectos que deben comprobarse.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img2.png', alt='' style="max-width: 500px").m-auto
      .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
        h5 Tabla 1.
        span Manejo según la etapa productiva
      .tabla-a(data-aos="zoom-in")
        table
          thead
            tr
              th.ajuste-border-tabla.texto-left Etapa
              th.ajuste-border-tabla.texto-left Manejo principal
              th.texto-left ¿Qué debe evaluarse?
          tbody
            tr
              td.ajuste-border-tabla.texto-left.text-weight-bold Nacimiento
              td.ajuste-border-tabla.texto-left Atención inmediata, secado cuando sea necesario, calostro, temperatura y revisión del ombligo.
              td.texto-left Vitalidad, respiración, temperatura, acceso a la ubre y signos de debilidad.
            tr.ajuste-color-tabla
              td.ajuste-border-tabla.texto-left.text-weight-bold Lactancia
              td.ajuste-border-tabla.texto-left Supervisión de la camada, alimentación, agua cuando corresponda y vigilancia sanitaria.
              td.texto-left Consumo, crecimiento, diarrea, lesiones y mortalidad.
            tr
              td.ajuste-border-tabla.texto-left.text-weight-bold Destete
              td.ajuste-border-tabla.texto-left Adaptación al cambio de alimentación, ambiente y agrupamiento.
              td.texto-left Consumo de alimento y agua, comportamiento, diarrea y pérdida de peso.
            tr.ajuste-color-tabla
              td.ajuste-border-tabla.texto-left.text-weight-bold Precebo
              td.ajuste-border-tabla.texto-left Manejo nutricional, sanitario y ambiental orientado al crecimiento.
              td.texto-left Ganancia de peso, consumo, lesiones y enfermedades.
            tr
              td.ajuste-border-tabla.texto-left.text-weight-bold Levante y engorde
              td.ajuste-border-tabla.texto-left Alimentación por fases, control ambiental y manejo sanitario.
              td.texto-left Crecimiento, conversión alimenticia, salud y comportamiento.
            tr.ajuste-color-tabla
              td.ajuste-border-tabla.texto-left.text-weight-bold Gestación
              td.ajuste-border-tabla.texto-left Alimentación controlada, confort, vigilancia sanitaria y manejo tranquilo.
              td.texto-left Condición corporal, lesiones, cojeras y comportamiento.
            tr
              td.ajuste-border-tabla.texto-left.text-weight-bold Lactancia
              td.ajuste-border-tabla.texto-left Alta demanda nutricional, disponibilidad de agua y atención de la camada.
              td.texto-left Consumo, condición corporal, estado de la ubre y desempeño de los lechones.
            tr.ajuste-color-tabla
              td.ajuste-border-tabla.texto-left.text-weight-bold Reproductores
              td.ajuste-border-tabla.texto-left Manejo nutricional, sanitario y reproductivo.
              td.texto-left Condición corporal, locomoción y comportamiento reproductivo.
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Manejo del lechón durante el nacimiento, la lactancia y el destete
      p.mb-5 El período neonatal es crítico porque el lechón nace con una capacidad limitada para regular su temperatura corporal y depende de un manejo adecuado para obtener energía, protección inmunológica y acceso a la ubre.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo al nacimiento
      p.mb-5 A continuación, se presenta un video que explica las acciones prioritarias de atención del lechón recién nacido, su finalidad y los aspectos que deben comprobarse para favorecer su supervivencia durante las primeras horas de vida.
      figure(data-aos="zoom-in").mb-5
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption.fit___figcaption-video Video. Manejo del lechón al nacimiento
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo durante la lactancia
      p.mb-5 Durante la lactancia, el seguimiento debe relacionar el acceso a la leche con el crecimiento y la condición sanitaria de cada lechón. El tamaño de la camada no reemplaza la revisión individual. Las acciones principales son:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img4.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img5.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Vigilar el acceso a la ubre
                    p.mb-0.text-center Permite identificar lechones que no están consumiendo suficiente leche o que son desplazados por otros animales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img6.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Controlar el ambiente
                    p.mb-0.text-center La zona de descanso debe mantenerse seca, limpia y térmicamente confortable para los lechones.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img7.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Evaluar el crecimiento de la camada
                    p.mb-0.text-center Las diferencias marcadas de tamaño o condición pueden indicar problemas de alimentación, enfermedad o competencia.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img8.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Detectar tempranamente signos de enfermedad
                    p.mb-0.text-center Diarrea, decaimiento, tos, lesiones, dificultad respiratoria o disminución del consumo requieren evaluación.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img9.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registrar mortalidad y tratamientos
                    p.mb-0.text-center La información permite identificar tendencias y evaluar la efectividad de las medidas implementadas.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo durante el destete
      p.mb-5 El destete combina cambios sociales, alimentarios y ambientales. La preparación debe reducir la coincidencia de factores de estrés y facilitar el acceso a recursos. Para apoyar la adaptación, se recomienda:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Preparar previamente al lechón")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Preparar previamente al lechón
              p.mb-0 La adaptación progresiva al alimento y al agua facilita la transición.
        .py-3.py-md-4(titulo="Reducir el estrés del manejo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Reducir el estrés del manejo
              p.mb-0 Los animales deben movilizarse tranquilamente, evitando gritos, golpes y movimientos bruscos.
        .py-3.py-md-4(titulo="Garantizar alimento y agua")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Garantizar alimento y agua
              p.mb-0 El acceso debe ser suficiente para reducir la competencia y favorecer la adaptación.
        .py-3.py-md-4(titulo="Evaluar el comportamiento")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Evaluar el comportamiento
              p.mb-0 Cambios importantes en consumo, actividad, agresividad o interacción social pueden indicar problemas de adaptación.
        .py-3.py-md-4(titulo="Vigilar diarreas y pérdida de condición")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img14.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Vigilar diarreas y pérdida de condición
              p.mb-0 El período posterior al destete puede aumentar el riesgo de trastornos digestivos y reducción del consumo.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Prácticas de descolmillado, descole, marcación y castración
      p.mb-5 Las prácticas de manejo deben realizarse únicamente cuando exista una justificación técnica, sanitaria, productiva o de bienestar, aplicando procedimientos que reduzcan el dolor, el miedo y el estrés. La finalidad de cada práctica y sus precauciones se explican a continuación:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img15.png", alt="" style="width: 350px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Descolmillado o manejo dental").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Cuando esté técnicamente justificado, puede utilizarse para disminuir determinadas lesiones asociadas a las interacciones entre lechones o entre lechones y la cerda. Debe evitarse el manejo traumático o innecesario, utilizar equipos apropiados y minimizar el dolor, las lesiones y las infecciones.
            .row(titulo="Descole").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Históricamente se ha utilizado para disminuir las consecuencias de la caudofagia. El enfoque actual de bienestar exige priorizar la prevención de sus causas mediante manejo, ambiente, densidad y enriquecimiento. No debe considerarse una práctica rutinaria; se evalúa la necesidad y se aplican medidas preventivas frente a la caudofagia.
            .row(titulo="Identificación y marcación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permite identificar animales, lotes y movimientos, y facilita la trazabilidad de la producción. El método debe ser apropiado, higiénico y causar el menor estrés o lesión posible.
            .row(titulo="Castración").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Puede utilizarse en determinados sistemas productivos, pero es un procedimiento potencialmente doloroso. Debe realizarse bajo criterios técnicos y de bienestar, por personal capacitado y con medidas para reducir el dolor y las complicaciones.
      p.mb-0 Antes de cualquier intervención, debe justificarse la necesidad, compararse las alternativas, asignarse personal competente, definirse las medidas de control del dolor y establecerse el seguimiento y el registro posteriores. Esta revisión evita que una práctica potencialmente traumática se ejecute por costumbre.
      Separador
      #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.4 Manejo de hembras gestantes y lactantes
      p.mb-5 El manejo de las hembras debe diferenciar la gestación de la lactancia porque cambian la demanda nutricional y las necesidades de atención. La condición corporal y la salud permiten decidir ajustes oportunos y preparar la siguiente fase reproductiva.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo de la hembra gestante
      p.mb-5 Durante la gestación deben conservarse reservas corporales compatibles con la salud y la preparación para el parto. El seguimiento debe integrar alimentación, movilidad y ambiente mediante estas acciones:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img16.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Evaluar la condición corporal
                    p.mb-0.text-center Permite determinar si la hembra mantiene reservas adecuadas para la gestación y prepararse para la siguiente etapa reproductiva.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Ajustar la alimentación
                    p.mb-0.text-center La dieta debe responder al estado fisiológico y evitar tanto la pérdida excesiva como el exceso de condición corporal.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img19.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Garantizar agua de calidad y disponibilidad
                    p.mb-0.text-center El agua es indispensable para mantener las funciones fisiológicas y el bienestar.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img20.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Evaluar diariamente
                    p.mb-0.text-center La vigilancia permite detectar enfermedad, cojera, lesiones, pérdida de apetito o alteraciones del comportamiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img21.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Preparar el área de maternidad
                    p.mb-0.text-center Debe garantizar higiene, seguridad, confort y condiciones apropiadas para la cerda y los lechones.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Manejo de la hembra lactante
      p.mb-5 La lactancia exige atender simultáneamente las necesidades de la hembra y de los lechones. El consumo y la evolución de las reservas corporales ayudan a comprobar si los recursos son suficientes. Las prioridades son:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Garantizar suficiente alimento")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img22.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Garantizar suficiente alimento
              p.mb-0 La producción de leche incrementa las necesidades nutricionales de la hembra.
        .py-3.py-md-4(titulo="Garantizar agua disponible")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img23.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Garantizar agua disponible
              p.mb-0 Una adecuada disponibilidad de agua es esencial durante la lactancia.
        .py-3.py-md-4(titulo="Controlar la condición corporal")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img24.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Controlar la condición corporal
              p.mb-0 Permite identificar pérdidas excesivas de reservas corporales.
        .py-3.py-md-4(titulo="Revisar la ubre y el estado general")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img25.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Revisar la ubre y el estado general
              p.mb-0 La evaluación facilita la detección temprana de alteraciones que pueden comprometer la lactancia.
        .py-3.py-md-4(titulo="Vigilar la camada")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img26.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Vigilar la camada
              p.mb-0 El estado de los lechones también permite evaluar indirectamente el desempeño de la madre.
      Separador
      #t_1_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.5 Registros productivos y de manejo
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___1(data-aos="fade-right").mb-3
            p.mb-0 Los registros permiten conocer el comportamiento de la explotación y tomar decisiones basadas en información objetiva.
          p.mb-0 Cada registro tiene una utilidad y unos datos mínimos, que se resumen enseguida:
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t1/img27.png', alt='' style="max-width: 500px").m-auto
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img28.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img29.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro de nacimientos
                    p.mb-0.text-center Permite conocer el comportamiento reproductivo de las hembras y la mortalidad neonatal. Incluye fecha, madre, nacidos vivos, nacidos muertos, novedades y tratamientos.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img30.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro de crecimiento
                    p.mb-0.text-center Permite evaluar la evolución productiva de los animales. Incluye identificación, peso, fecha, lote y novedades.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img31.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro de alimentación
                    p.mb-0.text-center Permite controlar el consumo y relacionarlo con el desempeño productivo. Incluye lote, alimento, cantidad, fecha y responsable.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img32.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro sanitario
                    p.mb-0.text-center Permite hacer seguimiento a enfermedades, tratamientos y medidas preventivas. Incluye animal o lote, diagnóstico, medicamento, dosis, vía, fecha, responsable y periodo de retiro.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t1/img33.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registro de bienestar
                    p.mb-0.text-center Permite documentar lesiones, cojeras, condición corporal, mortalidad y otras novedades relacionadas con el bienestar.

</template>

<script>
export default {
  name: 'Tema1',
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
