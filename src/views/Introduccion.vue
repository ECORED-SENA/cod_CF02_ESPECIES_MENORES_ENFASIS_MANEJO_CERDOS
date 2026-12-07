<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido(data-aos="flip-up")
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p La producción porcina requiere coordinar el manejo de los animales con la alimentación, la sanidad, la bioseguridad y el bienestar animal. Este componente desarrolla procedimientos para las distintas etapas productivas, desde el nacimiento hasta el engorde y la reproducción. El propósito es que el aprendiz fundamente sus decisiones en las necesidades de cada grupo y compruebe los resultados mediante registros confiables.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .box___style_1(data-aos="fade-right").mb-3
            p.mb-0 Las prácticas deben ajustarse a las condiciones de la explotación, al programa sanitario y a la orientación del profesional responsable. Los ejemplos de cálculo son didácticos y no constituyen recomendaciones universales de alimentación o tratamiento. La identificación de problemas exige relacionar los hallazgos del animal con el ambiente, los recursos y los antecedentes del lote, para atender sus causas y prevenir recurrencias.
          p.mb-0 El desarrollo de contenidos relaciona el manejo de los animales con la nutrición, el bienestar y la sanidad porcina. Cada tema vincula el procedimiento con su finalidad, las condiciones que deben comprobarse y los registros necesarios, de modo que el aprendiz pase de la ejecución de tareas al análisis de resultados. Los temas de sanidad porcina, bioseguridad porcina y prácticas integrales de producción se desarrollan en un anexo del componente formativo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img1.png', alt='' style="max-width: 500px").m-auto
    
</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
