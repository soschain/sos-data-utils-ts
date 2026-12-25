// Selected LOINC panel items and translated labels for emergency support.
export const emergencySupportCatalog = {
  "panels": [
    {
      "code": "93186-5",
      "label": {
        "en": "Preferred language and interpreter need",
        "es": "Idioma preferido y necesidad de intérprete"
      },
      "items": [
        {
          "code": "54899-0",
          "label": {
            "en": "What is your preferred language?",
            "es": "¿Cuál es tu idioma preferido?"
          },
          "answerList": "bcp47",
          "widget": "select",
          "id": "54899-0"
        },
        {
          "code": "54588-9",
          "label": {
            "en": "Do you need or want an interpreter with healthcare staff?",
            "es": "¿Necesitas o quieres un intérprete para comunicarte con el personal sanitario?"
          },
          "answerList": "LL1502-5",
          "widget": "radio",
          "id": "54588-9"
        }
      ],
      "id": "ef5b53c6-6185-4a39-abe3-601a0aa2562b"
    },
    {
      "code": "45993-3",
      "label": {
        "en": "Modes of expression",
        "es": "Formas de expresarse"
      },
      "items": [
        {
          "code": "45503-0",
          "label": {
            "en": "Do you use speech to communicate?",
            "es": "¿Te comunicas hablando?"
          },
          "answerList": "LL50-6",
          "widget": "radio",
          "id": "45503-0"
        },
        {
          "code": "45504-8",
          "label": {
            "en": "Use written messages to express your needs?",
            "es": "¿Utilizas mensajes escritos para expresar tus necesidades?"
          },
          "answerList": "LL50-6",
          "widget": "radio",
          "id": "45504-8"
        },
        {
          "code": "45506-3",
          "label": {
            "en": "Use signs, gestures or sounds?",
            "es": "¿Utilizas señas, gestos o sonidos?"
          },
          "answerList": "LL50-6",
          "widget": "radio",
          "id": "45506-3"
        },
        {
          "code": "45507-1",
          "label": {
            "en": "Use a communication board?",
            "es": "¿Utilizas un tablero de comunicación?"
          },
          "answerList": "LL50-6",
          "widget": "radio",
          "id": "45507-1"
        },
        {
          "id": "45508-9",
          "code": "45508-9",
          "label": {
            "en": "Do you use another way to express yourself?",
            "es": "¿Utilizas otras formas de expresarte?"
          },
          "answerList": "LL50-6",
          "widget": "radio"
        }
      ],
      "id": "0458a30e-9421-4938-9807-149ed5027eef"
    },
    {
      "code": "75256-8",
      "label": {
        "en": "Disability information and assistance needed",
        "es": "Información sobre discapacidad y ayuda necesaria"
      },
      "items": [
        {
          "id": "hearing",
          "code": "75250-1",
          "label": {
            "en": "Are you deaf or do you have difficulty hearing?",
            "es": "¿Tienes sordera o dificultad para oír?"
          },
          "answerList": "LL361-7",
          "widget": "radio"
        },
        {
          "id": "vision",
          "code": "75251-9",
          "label": {
            "en": "Are you blind or do you have difficulty seeing?",
            "es": "¿Tienes ceguera o dificultad para ver?"
          },
          "answerList": "LL361-7",
          "widget": "radio"
        },
        {
          "id": "memory",
          "code": "69858-9",
          "label": {
            "en": "Because of a physical, mental or emotional condition, do you have serious difficulty concentrating, remembering or making decisions?",
            "es": "Por una condición física, mental o emocional, ¿tienes mucha dificultad para concentrarte, recordar o tomar decisiones?"
          },
          "answerList": "LL361-7",
          "widget": "radio"
        },
        {
          "id": "self-care",
          "code": "69860-5",
          "label": {
            "en": "Do you have difficulty dressing or bathing?",
            "es": "¿Tienes dificultad para vestirte o bañarte?"
          },
          "answerList": "LL361-7",
          "widget": "radio"
        },
        {
          "id": "errands",
          "code": "75253-5",
          "label": {
            "en": "Because of a physical, mental or emotional condition, do you have difficulty doing errands?",
            "es": "Por una condición física, mental o emocional, ¿tienes dificultad para hacer recados?"
          },
          "answerList": "LL361-7",
          "widget": "radio"
        }
      ],
      "id": "a9e97385-fdc2-4d37-bf2b-89c703312fcf"
    },
    {
      "code": "93165-9",
      "label": {
        "en": "Hearing, speech and vision",
        "es": "Audición, habla y visión"
      },
      "items": [
        {
          "id": "95744-9",
          "code": "95744-9",
          "label": {
            "en": "How well do you hear with your usual hearing aids, if you use any?",
            "es": "¿Cómo oyes con tu ayuda auditiva habitual, si la usas?"
          },
          "answerList": "LL638-8",
          "widget": "select"
        }
      ],
      "id": "052a0e3d-664a-40da-81d0-bd14f0afe767"
    },
    {
      "code": "85923-1",
      "label": {
        "en": "ADL and IADLs — OASIS C2",
        "es": "Actividades de la vida diaria e instrumentales — OASIS C2"
      },
      "items": [
        {
          "id": "toilet-transfer",
          "code": "57244-6",
          "label": {
            "en": "Can you get to the toilet or commode and get on and off it?",
            "es": "¿Puedes llegar al inodoro o silla-inodoro, sentarte y levantarte?"
          },
          "answerList": "LL806-1",
          "widget": "select"
        },
        {
          "id": "transfer",
          "code": "57246-1",
          "label": {
            "en": "How do you transfer from a bed to a chair, or reposition in bed if you stay in bed?",
            "es": "¿Cómo pasas de la cama a una silla o te recolocas si permaneces en cama?"
          },
          "answerList": "LL808-7",
          "widget": "select"
        },
        {
          "id": "locomotion",
          "code": "57247-9",
          "label": {
            "en": "How do you usually get around on different surfaces?",
            "es": "¿Cómo te desplazas habitualmente por distintas superficies?"
          },
          "answerList": "LL809-5",
          "widget": "select"
        },
        {
          "id": "phone",
          "code": "46569-0",
          "label": {
            "en": "Can you make and answer calls and communicate by phone?",
            "es": "¿Puedes llamar, contestar y comunicarte por teléfono?"
          },
          "answerList": "LL313-8",
          "widget": "select"
        }
      ],
      "id": "7a69caa2-a780-45fd-b53b-8d8f00ae27e7"
    },
    {
      "code": "96099-7",
      "label": {
        "en": "Mobility — Admission Performance",
        "es": "Movilidad — desempeño al ingreso"
      },
      "items": [
        {
          "id": "stand",
          "code": "95008-9",
          "label": {
            "en": "Can you stand up from a chair?",
            "es": "¿Puedes ponerte de pie desde una silla?"
          },
          "answerList": "LL4681-4",
          "widget": "select"
        },
        {
          "id": "car-transfer",
          "code": "95005-5",
          "label": {
            "en": "Can you get into and out of a vehicle?",
            "es": "¿Puedes entrar y salir de un vehículo?"
          },
          "answerList": "LL4681-4",
          "widget": "select"
        },
        {
          "id": "uneven",
          "code": "95001-4",
          "label": {
            "en": "Can you walk 10 feet (about 3 m) on uneven ground?",
            "es": "¿Puedes caminar unos 3 metros por terreno irregular?"
          },
          "answerList": "LL4681-4",
          "widget": "select"
        },
        {
          "id": "stairs",
          "code": "94999-0",
          "label": {
            "en": "Can you go up and down four steps?",
            "es": "¿Puedes subir y bajar cuatro escalones?"
          },
          "answerList": "LL4681-4",
          "widget": "select"
        },
        {
          "id": "wheelchair",
          "code": "95738-1",
          "label": {
            "en": "Do you use a wheelchair or mobility scooter?",
            "es": "¿Usas silla de ruedas o scooter de movilidad?"
          },
          "answerList": "LL251-0",
          "widget": "radio"
        },
        {
          "id": "wheel-short",
          "code": "94992-5",
          "label": {
            "en": "Can you wheel 50 feet (about 15 m) and make two turns?",
            "es": "¿Puedes recorrer unos 15 metros en la silla o scooter y hacer dos giros?"
          },
          "answerList": "LL4681-4",
          "widget": "select",
          "when": {
            "item": "wheelchair",
            "value": "http://loinc.org|LA33-6"
          }
        },
        {
          "id": "wheelchair-type",
          "code": "95739-9",
          "label": {
            "en": "What type of wheelchair or scooter do you use?",
            "es": "¿Qué tipo de silla de ruedas o scooter utilizas?"
          },
          "answerList": "LL4186-4",
          "widget": "radio",
          "when": {
            "item": "wheelchair",
            "value": "http://loinc.org|LA33-6"
          }
        }
      ],
      "id": "f1e53317-2758-479c-bb28-bc9951b8ca14"
    }
  ],
  "answerLists": {
    "LL1502-5": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA33-6",
          "label": {
            "en": "Yes",
            "es": "Sí"
          }
        },
        {
          "code": "LA32-8",
          "label": {
            "en": "No",
            "es": "No"
          }
        },
        {
          "code": "LA11137-9",
          "label": {
            "en": "Unable to determine",
            "es": "No se puede determinar"
          }
        }
      ]
    },
    "LL50-6": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA33-6",
          "label": {
            "en": "Yes",
            "es": "Sí"
          }
        },
        {
          "code": "LA32-8",
          "label": {
            "en": "No",
            "es": "No"
          }
        },
        {
          "code": "LA1-0",
          "label": {
            "en": "Unable to determine",
            "es": "No se puede determinar"
          }
        }
      ]
    },
    "bcp47": {
      "system": "urn:ietf:bcp:47",
      "options": [
        {
          "code": "en",
          "label": {
            "en": "English",
            "es": "Inglés"
          }
        },
        {
          "code": "es",
          "label": {
            "en": "Spanish",
            "es": "Español"
          }
        },
        {
          "code": "ca",
          "label": {
            "en": "Catalan",
            "es": "Catalán"
          }
        },
        {
          "code": "fr",
          "label": {
            "en": "French",
            "es": "Francés"
          }
        },
        {
          "code": "zh",
          "label": {
            "en": "Chinese",
            "es": "Chino"
          }
        },
        {
          "code": "vi",
          "label": {
            "en": "Vietnamese",
            "es": "Vietnamita"
          }
        },
        {
          "code": "tl",
          "label": {
            "en": "Tagalog",
            "es": "Tagalo"
          }
        },
        {
          "code": "ssp",
          "label": {
            "en": "Spanish Sign Language",
            "es": "Lengua de signos española"
          }
        },
        {
          "code": "csc",
          "label": {
            "en": "Catalan Sign Language",
            "es": "Lengua de signos catalana"
          }
        },
        {
          "code": "ase",
          "label": {
            "en": "American Sign Language",
            "es": "Lengua de signos estadounidense"
          }
        }
      ]
    },
    "LL361-7": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA33-6",
          "label": {
            "en": "Yes",
            "es": "Sí"
          }
        },
        {
          "code": "LA32-8",
          "label": {
            "en": "No",
            "es": "No"
          }
        }
      ]
    },
    "LL251-0": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA33-6",
          "label": {
            "en": "Yes",
            "es": "Sí"
          }
        },
        {
          "code": "LA32-8",
          "label": {
            "en": "No",
            "es": "No"
          }
        }
      ]
    },
    "LL4186-4": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA19016-7",
          "label": {
            "en": "Manual",
            "es": "Manual"
          }
        },
        {
          "code": "LA26847-6",
          "label": {
            "en": "Powered",
            "es": "Motorizada"
          }
        }
      ]
    },
    "LL809-5": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA12286-3",
          "label": {
            "en": "Walks independently without an aid",
            "es": "Caminar sin ayuda ni dispositivo"
          }
        },
        {
          "code": "LA12287-1",
          "label": {
            "en": "Walks independently with a one-handed aid, such as a cane",
            "es": "Caminar con bastón u otra ayuda de una mano"
          }
        },
        {
          "code": "LA12288-9",
          "label": {
            "en": "Uses a two-handed aid or needs help on some surfaces or stairs",
            "es": "Usar andador o necesitar ayuda en algunos recorridos"
          }
        },
        {
          "code": "LA6147-8",
          "label": {
            "en": "Needs another person whenever walking",
            "es": "Necesitar ayuda de otra persona siempre que camina"
          }
        },
        {
          "code": "LA6171-8",
          "label": {
            "en": "Cannot walk and can move independently in a wheelchair",
            "es": "Desplazarse en silla de ruedas sin ayuda"
          }
        },
        {
          "code": "LA6170-0",
          "label": {
            "en": "Cannot walk and needs help to move in a wheelchair",
            "es": "Necesitar ayuda para desplazarse en silla de ruedas"
          }
        },
        {
          "code": "LA6159-3",
          "label": {
            "en": "Stays in bed and cannot sit up in a chair",
            "es": "Permanecer en cama sin poder sentarse en una silla"
          }
        }
      ]
    },
    "LL808-7": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA6136-1",
          "label": {
            "en": "Transfers independently",
            "es": "Pasar sin ayuda"
          }
        },
        {
          "code": "LA12281-4",
          "label": {
            "en": "Transfers with minimal help or a device",
            "es": "Pasar con ayuda mínima o un dispositivo"
          }
        },
        {
          "code": "LA12282-2",
          "label": {
            "en": "Can bear weight and turn, but needs help to transfer",
            "es": "Poder apoyar el peso y girar, con ayuda para pasar"
          }
        },
        {
          "code": "LA6426-6",
          "label": {
            "en": "Needs help and cannot bear weight or turn",
            "es": "Necesitar ayuda y no poder apoyar el peso ni girar"
          }
        },
        {
          "code": "LA6161-9",
          "label": {
            "en": "Cannot transfer but can reposition in bed",
            "es": "Cambiar de posición en cama sin poder pasar a la silla"
          }
        },
        {
          "code": "LA6160-1",
          "label": {
            "en": "Cannot transfer or reposition independently",
            "es": "Necesitar ayuda para pasar a la silla y recolocarse en cama"
          }
        }
      ]
    },
    "LL4681-4": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA9983-3",
          "label": {
            "en": "Independent",
            "es": "Sin ayuda"
          }
        },
        {
          "code": "LA10073-7",
          "label": {
            "en": "Setup or clean-up assistance",
            "es": "Ayuda para preparar o recoger"
          }
        },
        {
          "code": "LA28225-3",
          "label": {
            "en": "Supervision or light physical support",
            "es": "Supervisión o apoyo físico leve"
          }
        },
        {
          "code": "LA10055-4",
          "label": {
            "en": "Partial assistance",
            "es": "Ayuda parcial"
          }
        },
        {
          "code": "LA11759-0",
          "label": {
            "en": "Substantial assistance",
            "es": "Ayuda considerable"
          }
        },
        {
          "code": "LA27665-1",
          "label": {
            "en": "Dependent",
            "es": "Dependencia total"
          }
        },
        {
          "code": "LA10058-8",
          "label": {
            "en": "Declined the activity",
            "es": "Rechazar la actividad"
          }
        },
        {
          "code": "LA28226-1",
          "label": {
            "en": "Not applicable",
            "es": "No procede"
          }
        },
        {
          "code": "LA28227-9",
          "label": {
            "en": "Not attempted because of environmental limits",
            "es": "No se intentó por limitaciones del entorno"
          }
        },
        {
          "code": "LA26735-3",
          "label": {
            "en": "Not attempted for health or safety reasons",
            "es": "No se intentó por salud o seguridad"
          }
        }
      ]
    },
    "LL806-1": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA12271-5",
          "label": {
            "en": "Uses the toilet independently",
            "es": "Usar el inodoro sin ayuda"
          }
        },
        {
          "code": "LA12272-3",
          "label": {
            "en": "Uses it with reminders, supervision or help",
            "es": "Usar el inodoro con recordatorios, supervisión o ayuda"
          }
        },
        {
          "code": "LA6415-9",
          "label": {
            "en": "Uses a bedside commode",
            "es": "Usar una silla-inodoro"
          }
        },
        {
          "code": "LA6416-7",
          "label": {
            "en": "Uses a bedpan or urinal independently",
            "es": "Usar una cuña u orinal sin ayuda"
          }
        },
        {
          "code": "LA6245-0",
          "label": {
            "en": "Completely dependent",
            "es": "Dependencia total"
          }
        }
      ]
    },
    "LL313-8": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA6124-7",
          "label": {
            "en": "Makes and answers calls independently",
            "es": "Llamar y contestar sin ayuda"
          }
        },
        {
          "code": "LA6146-0",
          "label": {
            "en": "Uses an adapted phone",
            "es": "Usar un teléfono adaptado"
          }
        },
        {
          "code": "LA6121-3",
          "label": {
            "en": "Answers calls but has difficulty making them",
            "es": "Contestar con dificultad para llamar"
          }
        },
        {
          "code": "LA6122-1",
          "label": {
            "en": "Sometimes answers or has limited conversation",
            "es": "Contestar a veces o conversar de forma limitada"
          }
        },
        {
          "code": "LA6409-2",
          "label": {
            "en": "Cannot answer but can listen with a device",
            "es": "Escuchar con ayuda técnica sin poder contestar"
          }
        },
        {
          "code": "LA6400-1",
          "label": {
            "en": "Cannot use the phone",
            "es": "No puede usar el teléfono"
          }
        },
        {
          "code": "LA6327-6",
          "label": {
            "en": "Does not have a phone",
            "es": "No tiene teléfono"
          }
        }
      ]
    },
    "LL638-8": {
      "system": "http://loinc.org",
      "options": [
        {
          "code": "LA10941-5",
          "label": {
            "en": "Adequate hearing in everyday situations",
            "es": "Audición adecuada en situaciones cotidianas"
          }
        },
        {
          "code": "LA10942-3",
          "label": {
            "en": "Mild difficulty in some environments",
            "es": "Dificultad leve en algunos entornos"
          }
        },
        {
          "code": "LA10943-1",
          "label": {
            "en": "Moderate difficulty, needs a louder, clearer voice",
            "es": "Dificultad moderada, necesita que le hablen más alto y con claridad"
          }
        },
        {
          "code": "LA10944-9",
          "label": {
            "en": "Severely impaired hearing, no useful hearing",
            "es": "Dificultad auditiva grave, sin audición funcional"
          }
        }
      ]
    }
  }
} as const
