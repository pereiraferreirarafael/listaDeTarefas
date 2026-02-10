import { animate, group, keyframes, query, stagger, state, style, transition, trigger } from '@angular/animations';

export const highlightedStateTrigger = trigger('highlightedState', [
  state('default', style({
    border: '2px solid #B2B6FF',
    filter: 'brightness(100%)',
    transform: 'scale(1)'
  })),
  state('highlighted', style({
    border: '4px solid #B2B6FF',
    filter: 'brightness(92%)',
    transform: 'scale(1.02)'
  })),
  transition('default => highlighted', [
    animate('200ms ease-out', style({
      transform: 'scale(1.02)',
      filter: 'brightness(92%)',
      border: '4px solid #B2B6FF'
    })),
    animate(200)
  ])
])


export const shownStateTrigger = trigger('shownState', [
  transition(':enter', [
    style({
      opacity: 0
    }),
    animate(300, style({
      opacity: 1
    }))
  ]),
  transition(':leave', [
    animate(300, style({
      opacity: 0
    }))
  ])
])

export const checkButtonTrigger = trigger('checkButton', [
  transition('* => checked', [
    animate('400ms ease-in', style({
      transform: 'scale(0.4)',
      opacity: 0
    }))
  ])
])

export const filterTrigger = trigger('filter', [
  transition(':enter', [
    style({
      opacity: 0,
      width: 0, backgroundColor: 'transparent'
    }),
    animate('1200ms ease-out', keyframes([
      style({
        offset: 0,
        opacity: 0,
        width: 0,
        backgroundColor: 'purple'
      }),
      style({
        offset: 0.5,
        opacity: 0.5,
        width: '*',
        backgroundColor: 'purple',
      }),
      style({
        offset: 1,
        opacity: 1,
        width: '*',
        backgroundColor: 'purple',
      })
  ]))
  ]),
  transition(':leave', [
    animate('1200ms ease-in', keyframes([
      style({
        opacity: 0,
        width: 0,
        backgroundColor: 'purple'
      }),
      style({
        opacity: 0.5,
        width: '*',
        backgroundColor: 'purple',
      }),
      style({
        opacity: 1,
        width: '*',
        backgroundColor: 'purple',
      })
  ]))
  ])
])

export const formButtonTrigger = trigger('formButton', [
  transition('invalid => valid', [
    query('.botao-salvar', [
      group([
        animate(600, style({
          backgroundColor: '#63B77C',
        })),
        animate(100, style({
          transform: 'scale(8)',
        })),
      ]),
      animate(200, style({
        transform: 'scale(1)',
      }))
    ])
  ]),
  transition('valid => invalid', [
    group([
      animate(600, style({
        backgroundColor: '#e90404',
      })),
      animate(100, style({
        transform: 'scale(2)',
      })),
    ]),
    animate(200, style({
      transform: 'scale(1)',
    }))
  ])
])

export const shakeTrigger = trigger('shake', [
  transition('* => *', [
    query(':self, input.ng-invalid:focus, select.ng-invalid:focus', [
      animate('1000ms', keyframes([
        style({ border: '4px solid #e90404' }),
        style({ transform: 'translateX(0)' }),
        style({ transform: 'translateX(-100px)' }),
        style({ transform: 'translateX(100px)' }),
        style({ transform: 'translateX(-100px)' }),
        style({ transform: 'translateX(100px)' }),
        style({ transform: 'translateX(0)' })
      ]))
    ])
  ])
])

export const listaStateTrigger = trigger('listState', [
  transition('* => *', [
    query(':enter', [
      style({
        opacity: 0,
        transform: 'translateX(-100%)'
      }),
      stagger(100, [
        animate('500ms ease-out', keyframes([
        style({
          opacity: 1,
          tarnsform: 'translateX(15%)',
          offset: 0.4
        }),
        style({
          opacity: 1,
          tarnsform: 'translateX(0)',
          offset: 1
        })
      ]))
    ])
    ], {optional: true})
  ])
])
