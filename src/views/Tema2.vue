<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span 2
        h1 Nutrición y alimentación porcina
      p.mb-5 La alimentación porcina debe planificarse de acuerdo con la etapa productiva, edad, peso, genética, estado fisiológico, condiciones ambientales y objetivo de producción. Una alimentación adecuada contribuye al crecimiento, reproducción, salud, bienestar y eficiencia económica.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Principios de nutrición y requerimientos según etapa
      p.mb-5 Los nutrientes cumplen funciones complementarias y sus requerimientos cambian con la etapa productiva. Una ración debe evaluarse por su composición y utilización, además de su cantidad. Los componentes principales son:
      .row.align-items-center.mb-3
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img1.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Energía").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Proporciona combustible para mantenimiento, crecimiento, reproducción y producción. Las necesidades cambian según edad, peso, actividad y estado fisiológico.
            .row(titulo="Proteína y aminoácidos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Son fundamentales para la formación de tejidos y el crecimiento. La dieta debe proporcionar aminoácidos en cantidades y proporciones adecuadas.
            .row(titulo="Minerales").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Participan en la formación de huesos, metabolismo, reproducción y funcionamiento de diferentes sistemas del organismo.
      .row.align-items-center.mb-5
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Vitaminas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Intervienen en procesos metabólicos, crecimiento, reproducción y mantenimiento de la salud.
            .row(titulo="Fibra").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Contribuye al funcionamiento digestivo y debe manejarse de acuerdo con la categoría animal y el tipo de dieta.
            .row(titulo="Agua").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Es un nutriente esencial y debe estar disponible en cantidad y calidad adecuadas.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img2.png", alt="" style="width: 300px").m-auto
      p.mb-5 La prioridad nutricional cambia según la función fisiológica y productiva del grupo. Estas orientaciones organizan el manejo y no reemplazan la formulación de la dieta.
      .bg___color_1
        .px-5
          .row.justify-content-center.mb-0
            .col-xl-6
              .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
                h5 Tabla 2.
                span Prioridades nutricionales por etapa
              .tabla-a(data-aos="zoom-in")
                table
                  thead
                    tr
                      th.ajuste-border-tabla.texto-left Etapa
                      th.texto-left Prioridad nutricional
                  tbody
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Lechón
                      td.texto-left Digestibilidad, energía, proteína y adaptación
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Destetado
                      td.texto-left Adaptación digestiva y consumo
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Crecimiento
                      td.texto-left Desarrollo muscular y crecimiento
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Levante
                      td.texto-left Eficiencia productiva
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Engorde
                      td.texto-left Ganancia de peso y conversión
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Gestación
                      td.texto-left Mantenimiento, condición corporal y desarrollo fetal
                    tr
                      td.ajuste-border-tabla.texto-left.text-weight-bold Lactancia
                      td.texto-left Producción de leche y mantenimiento de la hembra
                    tr.ajuste-color-tabla
                      td.ajuste-border-tabla.texto-left.text-weight-bold Reproductores
                      td.texto-left Condición corporal y función reproductiva
          Separador
          #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
            h2 2.2 Alimentación por fases productivas
          p.mb-5 La alimentación por fases permite ajustar la oferta de nutrientes a los cambios del animal. El cambio de alimento debe planificarse y acompañarse de seguimiento del consumo y la respuesta productiva. Las orientaciones por categoría son:
          .bg___slider.mb-0
            .px-5
              .ajuste-slider(data-aos="zoom-in")
                SlyderA(tipo="b")
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación del lechón
                      p.mb-0 Debe favorecer la adaptación progresiva al alimento sólido y el desarrollo adecuado del sistema digestivo.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img3.png', alt='' style="max-width: 500px").m-auto
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación durante el destete
                      p.mb-0 Debe facilitar la transición de la leche al alimento sólido y disminuir el impacto del estrés asociado al destete.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 500px").m-auto
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación durante crecimiento y levante
                      p.mb-0 Busca proporcionar nutrientes suficientes para el desarrollo corporal, muscular y esquelético.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img5.png', alt='' style="max-width: 500px").m-auto
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación durante el engorde
                      p.mb-0 Debe favorecer una adecuada ganancia de peso y eficiencia de utilización del alimento.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img6.png', alt='' style="max-width: 500px").m-auto
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación de hembras gestantes
                      p.mb-0 Debe mantener una condición corporal apropiada y cubrir las necesidades relacionadas con la gestación.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img7.png', alt='' style="max-width: 500px").m-auto
                  .row.justify-content-center.align-items-center
                    .col-xl-6.mb-4
                      h4 Alimentación de hembras lactantes
                      p.mb-0 Debe responder a la elevada demanda de nutrientes asociada con la producción de leche y el mantenimiento de la hembra.
                    .col-xl-6
                      figure
                        img(src='@/assets/curso/temas/t2/img8.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Materias primas y alimentación alternativa
      p Las materias primas deben seleccionarse considerando su valor nutricional, inocuidad, disponibilidad, calidad, almacenamiento y costo.
      p.mb-5 Las materias primas se agrupan según su aporte principal, como se describe a continuación:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img9.png', alt='' style="max-width: 350px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img10.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Fuentes energéticas
                    p.mb-0.text-center Maíz, sorgo y otros cereales aportan principalmente energía y se incorporan según la formulación de la dieta.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img11.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Fuentes proteicas
                    p.mb-0.text-center La torta de soya y otras fuentes autorizadas proporcionan proteína y aminoácidos para el crecimiento y el mantenimiento.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img12.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Fuentes minerales
                    p.mb-0.text-center Las premezclas y las fuentes de calcio y fósforo cubren las necesidades minerales de acuerdo con la etapa.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Alimentación alternativa
      p.mb-5 La utilización de materias primas alternativas puede contribuir a disminuir costos, pero no debe basarse únicamente en que el producto sea económico o esté disponible.
      .row.justify-content-center.align-items-center.mb-3
        .col-xl.mb-4.mb-lg-0
          .box___style_2.color___2(data-aos="fade-right")
            p.mb-0 Antes de utilizar una materia prima alternativa se revisan la identificación del ingrediente, su composición, inocuidad, riesgo de contaminación, almacenamiento, digestibilidad, nivel de inclusión y costo por aporte nutricional.
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t2/img13.png', alt='').m-auto
        .col-xl-3
          p.mb-0 Una materia prima alternativa solo debe utilizarse cuando sea segura, nutricionalmente apropiada y técnicamente viable.
      p.mb-0 Sustituir un ingrediente por otro de igual peso no garantiza una dieta equivalente; la formulación debe considerar los nutrientes disponibles y los posibles factores que limiten su utilización.
      Separador
      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.4 Requerimientos y manejo del agua
      p.mb-5 El abastecimiento de agua requiere disponibilidad, calidad y funcionamiento del sistema. Un depósito lleno no garantiza acceso si los bebederos fallan o generan competencia. El control debe incluir las siguientes acciones:
      .bg___carrusel
        .px-5
          .row.align-items-center.mb-0
            .col-xl-8(data-aos="fade-right")
              SlyderF(columnas="col-lg-6 col-xl-6")(data-aos="zoom-in").mb-5
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img14.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Garantizar disponibilidad permanente
                    p.mb-0.text-center Los animales deben tener acceso al agua de acuerdo con sus necesidades fisiológicas y etapa productiva.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img15.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Verificar la calidad
                    p.mb-0.text-center El agua debe mantenerse libre de contaminantes que puedan afectar la salud animal o la inocuidad de la producción.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img16.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Mantener limpios los bebederos
                    p.mb-0.text-center La suciedad y el crecimiento de microorganismos pueden afectar la calidad del agua y reducir el consumo.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img17.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Revisar el funcionamiento
                    p.mb-0.text-center Los bebederos deben suministrar agua adecuadamente y encontrarse en condiciones apropiadas para los animales.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img18.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Controlar el sistema de suministro
                    p.mb-0.text-center Se deben revisar tuberías, depósitos, bebederos y posibles fugas.
                .tarjeta.color-acento-botones
                  .row.justify-content-center.mb-3
                    .col-12
                      img(src='@/assets/curso/temas/t2/img19.png' ).m-auto
                  .box___card_sinbordes_p
                    h4.mb-3.estilo-text Registrar controles y acciones correctivas
                    p.mb-0.text-center La documentación permite demostrar que la granja realiza seguimiento a la calidad y disponibilidad del agua.
            .col-xl-4(data-aos="fade-left")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t2/img20.png', alt='' style="max-width: 350px").m-auto
      Separador
      #t_2_5.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.5 Dosificación, preparación y suministro de raciones
      p.mb-5 La dosificación convierte la recomendación técnica en cantidades medibles para un grupo definido. Preparar y registrar el suministro permite reducir errores y relacionar la alimentación con los resultados. El procedimiento comprende:
      .bg___color_2
        .px-5
          .row.justify-content-center.mb-5
            .col-lg-10
              PasosA.color-acento-contenido(tipo="n")
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 1. Identificar la etapa productiva
                    p.mb-0 La ración depende de la edad, peso y estado fisiológico del animal.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img21.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img22.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 2. Determinar el número de animales
                    p.mb-0 Permite calcular la cantidad total de alimento requerida.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 3. Establecer la cantidad diaria
                    p.mb-0 Debe basarse en la formulación o recomendación técnica correspondiente.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img23.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img24.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 4. Pesar los ingredientes o alimento
                    p.mb-0 La medición permite evitar errores de suministro y controlar costos.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 5. Preparar correctamente la ración
                    p.mb-0 Cuando se realiza mezcla de ingredientes, debe garantizarse una distribución homogénea de los componentes.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img25.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img26.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 6. Suministrar el alimento adecuadamente
                    p.mb-0 Los comederos deben permitir el acceso de los animales y minimizar desperdicios y contaminación.
                .row.align-items-center
                  .col-lg.mb-4.mb-lg-0
                    h3 Paso 7. Evaluar el consumo
                    p.mb-0 Una disminución repentina puede ser un indicador temprano de enfermedad, estrés o problemas ambientales.
                  .col-auto(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img27.png', alt='' style="width: 300px").m-auto
                .row.align-items-center
                  .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                    figure
                      img(src='@/assets/curso/temas/t2/img28.png', alt='' style="width: 300px").m-auto
                  .col-lg.fit___pasosA-left
                    h3 Paso 8. Registrar el suministro
                    p.mb-0 Los registros permiten comparar consumo, crecimiento y eficiencia productiva.
      .titles___box_tercer_nivel.mb-5(data-aos="fade-right")
        .col-lg-auto
          figure
            img(src="@/assets/curso/temas/t1/img3.svg" style="max-width: 60px").m-auto
        .col
          h3 Ejemplo didáctico
      .row.justify-content-center.align-items-center.mb-5
        .col-xl.mb-4.mb-lg-0
          .box___style_1.color___2.fit___box_1(data-aos="fade-right")
            p La cantidad diaria de alimento de un lote se calcula con la siguiente expresión:
            .call-to-action__text
              h5.mb-0.text-center Cantidad diaria de alimento = número de animales × asignación por animal al día
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/t2/img29.png', alt='' style="max-width: 500px").m-auto
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img30.png')})` }")
        .bloque-texto-g__texto.p-4
          h5 Ejemplo resuelto
          br
          br
          p Si 25 cerdos reciben una asignación promedio de 2,2 kg de alimento por animal al día, el lote requiere 25 × 2,2 = 55 kg de alimento al día. La cantidad real debe establecerse mediante la formulación y los requerimientos de la categoría productiva.
      Separador
      #t_2_6.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.6 Almacenamiento y conservación de alimentos
      p.mb-5 La conservación del alimento depende de prevenir humedad, contaminación, plagas y pérdida de identificación. El control de inventario debe permitir separar productos no utilizables. Se deben aplicar estas medidas:
      .bg___slider.mb-0
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Mantener el alimento en un lugar seco
                  p.mb-0 La humedad favorece el deterioro y puede facilitar el crecimiento de hongos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img31.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Protegerlo de plagas
                  p.mb-0 Roedores, insectos y otras plagas pueden contaminar y deteriorar el alimento.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img32.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Evitar el contacto directo con el piso
                  p.mb-0 El almacenamiento sobre superficies adecuadas facilita la higiene y disminuye el riesgo de humedad y contaminación.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img33.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Separar los alimentos de productos químicos
                  p.mb-0 Los productos de limpieza, desinfectantes, combustibles y otros químicos deben mantenerse separados para prevenir contaminación accidental.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img34.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Controlar las fechas de recepción y vencimiento
                  p.mb-0 Facilita la rotación de inventarios y evita utilizar productos deteriorados o vencidos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img35.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Mantener los alimentos identificados
                  p.mb-0 La identificación permite conocer el tipo de alimento, lote, proveedor y demás información relevante.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img36.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Aplicar la rotación según la fecha de vencimiento
                  p.mb-0 Debe utilizarse primero el alimento con vencimiento más próximo, siempre que conserve condiciones adecuadas. Si las fechas son iguales, se prioriza el ingreso más antiguo. Los productos deteriorados deben separarse del inventario utilizable.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img37.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Revisar periódicamente las condiciones del almacenamiento
                  p.mb-0 La inspección permite detectar humedad, plagas, deterioro, contaminación o pérdidas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img38.png', alt='' style="max-width: 500px").m-auto
      Separador
      #t_2_7.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.7 Relación entre manejo, alimentación y evaluación
      p.mb-0 La etapa productiva determina las necesidades de manejo y nutrición. La disponibilidad de agua, el confort, la salud y el trato adecuado condicionan la respuesta a la alimentación. Los registros permiten comparar lo suministrado con el crecimiento, la condición corporal y los eventos sanitarios, para decidir si se mantienen las prácticas o se requiere un ajuste.
      
</template>

<script>
export default {
  name: 'Tema2',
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
