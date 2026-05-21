import { trigger, transition, style, animate } from '@angular/animations';

export const taskAnimation = trigger('taskAnimation', [
  // 1. Animación de Entrada (:enter) - Cuando se crea una nueva tarjeta
  transition(':enter', [
    style({ 
      opacity: 0, 
      transform: 'translateY(-20px) scale(0.95)',
      maxHeight: 0,
      paddingTop: 0,
      paddingBottom: 0,
      marginBottom: 0,
      overflow: 'hidden'
    }),
    animate('350ms cubic-bezier(0.23, 1, 0.32, 1)', style({ 
      opacity: 1, 
      transform: 'translateY(0) scale(1)',
      maxHeight: '300px', // Altura máxima estimada de seguridad
      paddingTop: '*',   // Recupera automáticamente los valores de tus estilos CSS
      paddingBottom: '*',
      marginBottom: '*'
    }))
  ]),

  // 2. Animación de Salida (:leave) - Cuando se destruye/elimina una tarjeta
  transition(':leave', [
    style({ overflow: 'hidden' }),
    animate('250ms cubic-bezier(0.23, 1, 0.32, 1)', style({ 
      opacity: 0, 
      transform: 'translateY(-10px) scale(0.95)',
      maxHeight: 0,
      paddingTop: 0,
      paddingBottom: 0,
      marginBottom: 0
    }))
  ])
]);