<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de manejo integral de la producción porcina',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la apropiación de conceptos sobre manejo por etapas, nutrición, bienestar animal, sanidad y bioseguridad en la producción porcina.',
      barajarPreguntas: false,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿Por qué el periodo neonatal es crítico para el lechón?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Tiene capacidad limitada para regular su temperatura.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Ya consume alimento sólido.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'No necesita calostro.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Tolera bien el frío.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué aporta el calostro al lechón?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo agua.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Energía y componentes inmunológicos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Fibra para la digestión.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Minerales para los huesos únicamente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto: '¿Cuál es la primera acción después del nacimiento?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Castrar al lechón.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Registrar el peso al destete.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Verificar la respiración y la vitalidad.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Cambiarlo de corral.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto: '¿Cuándo debe realizarse el descole?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'En todos los lechones por rutina.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Nunca se evalúa su necesidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Antes del nacimiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Solo con justificación y priorizando prevenir la caudofagia.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto: '¿Qué riesgo aumenta en el periodo posterior al destete?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Trastornos digestivos y reducción del consumo.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Exceso de calostro.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aumento de la condición corporal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Mayor producción de leche.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto:
            '¿Qué indica una disminución repentina del consumo de alimento?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que el animal está sano.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Posible enfermedad, estrés o problema ambiental.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Que la ración es excesiva siempre.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Que debe aumentarse la ración.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            'Un lote de 25 cerdos recibe 2,2 kg por animal al día. ¿Cuánto alimento requiere al día?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '22 kg.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '50 kg.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '55 kg.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '27,5 kg.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto: '¿Qué alimento debe utilizarse primero en el almacenamiento?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El de ingreso más reciente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'El que tenga mejor empaque.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'El más costoso.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'El de vencimiento más próximo en buen estado.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto: '¿Cuándo debe utilizarse una materia prima alternativa?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Cuando es segura, nutricionalmente apropiada y técnicamente viable.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Siempre que sea barata.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cuando está disponible, sin análisis.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para reemplazar el agua.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿Cuál de las siguientes es una de las cinco libertades?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Libre de vacunas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Libre de miedo y angustia.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Libre de registros.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Libre de instalaciones.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué tipo de indicador es la condición corporal?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Basado en la gestión.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Basado en los recursos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Basado en el animal.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Basado en el transporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto: '¿Qué recomienda la OMSA para reducir conflictos sociales?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mezclar grupos con frecuencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Añadir un animal a un grupo grande.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Aumentar la densidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Mantener grupos estables.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Qué práctica corresponde al manejo humanitario?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mantener una actitud tranquila y evitar gritos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Usar tablas para golpear.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Forzar animales lesionados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Sobrecargar los pasillos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Qué debe hacerse con un animal no ambulatorio?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Arrastrarlo al corral.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Brindarle atención inmediata y evitar aumentar su dolor.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Transportarlo de inmediato.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Dejarlo sin valoración.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué requisito debe cumplir un elemento de enriquecimiento ambiental?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ser cortante.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ser tóxico para repeler plagas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Ser seguro, resistente y fácil de limpiar.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Reemplazar el alimento.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: '¿Qué animal no debe someterse a transporte?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Un animal sano y apto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un lechón destetado sano.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un cerdo de engorde normal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Un animal no ambulatorio o extremadamente débil.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto: '¿Cuál es el principio básico de limpieza y desinfección?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Primero se limpia y luego se desinfecta.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Primero se desinfecta y luego se limpia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo se desinfecta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Solo se lava con agua.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué medida de bioseguridad impide el ingreso de agentes desde el exterior?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Biocontención.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Bioexclusión.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Vacunación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Desparasitación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto: '¿Qué es el tiempo de retiro de un medicamento?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El tiempo de almacenamiento del producto.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La duración del tratamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El periodo entre la última aplicación y el aprovechamiento para consumo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'El tiempo de reacción del animal.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto: '¿Qué puede favorecer la subdosificación de un vermífugo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mayor eficacia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Menos residuos.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Mejor crecimiento.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Tratamientos ineficaces y resistencia antiparasitaria.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
