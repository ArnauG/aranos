// Arbre de preguntes de l'ARANos.
// Cada node té una pregunta i unes opcions. Una opció porta a un altre node ("ves")
// o a una funció sintàctica ("resultat"). L'anàlisi comença al node "0".
var ARANOS = {
  arbre: {
    "0": {
      "pregunta": "El sintagma comença amb una preposició?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«A», «de», «amb», «per», «en», «sense»... També «al», «del» i «pel».",
          "ves": "prep-nucli"
        },
        {
          "text": "No",
          "ajuda": "«Un llibre», «cansats», «avui», «en Pau».\nSi és «li» o «hi», canvia'l per les paraules que substitueix: «li» → «al seu germà».",
          "ves": "nucli"
        }
      ]
    },
    "nucli": {
      "pregunta": "Quin és el nucli (la paraula més important)?",
      "opcions": [
        {
          "text": "Un nom o un pronom",
          "ajuda": "«Un llibre»: el nucli és «llibre».",
          "ves": "nom-igual"
        },
        {
          "text": "Un adjectiu",
          "ajuda": "«Molt cansats»: el nucli és «cansats».",
          "ves": "adj-nom"
        },
        {
          "text": "Un adverbi",
          "ajuda": "«Molt lluny»: el nucli és «lluny». També «avui», «aquí», «bé».",
          "ves": "adv-verb"
        }
      ]
    },
    "prep-nucli": {
      "pregunta": "Quin nucli acompanya?",
      "opcions": [
        {
          "text": "Un nom",
          "ajuda": "«El llibre de la Marta és nou»: acompanya «llibre».",
          "resultat": "complement-del-nom"
        },
        {
          "text": "Un adjectiu",
          "ajuda": "«Estic content de la feina»: acompanya «content».",
          "resultat": "complement-de-l-adjectiu"
        },
        {
          "text": "El verb",
          "ajuda": "«He tret el llibre de la caixa»: acompanya «he tret» (treure de la caixa).\n«La carta va ser escrita per en Pau»: acompanya «va ser escrita».",
          "ves": "prep-verb"
        }
      ]
    },
    "prep-verb": {
      "pregunta": "Quin és el verb?",
      "opcions": [
        {
          "text": "És, està, sembla o resulta",
          "ajuda": "També «era», «estava», «serà»...",
          "ves": "prep-ser"
        },
        {
          "text": "Un altre verb",
          "ajuda": "«Menja», «regala», «arriba»... També «va ser escrita»: el verb és «escriure».",
          "ves": "prep-pregunta"
        }
      ]
    },
    "prep-ser": {
      "pregunta": "A quina pregunta respon?",
      "opcions": [
        {
          "text": "Com és? D'on és?",
          "ajuda": "«El pastís és sense sucre»: com és? Sense sucre.",
          "resultat": "atribut"
        },
        {
          "text": "On? Quan? Per què?",
          "ajuda": "«La Marta és a casa»: on és? A casa.",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "A qui?",
          "ajuda": "«A la Marta li sembla bé»: a qui li sembla bé? A la Marta.",
          "resultat": "complement-indirecte"
        }
      ]
    },
    "prep-pregunta": {
      "pregunta": "A quina pregunta respon?",
      "opcions": [
        {
          "text": "A qui?",
          "ajuda": "«Regala un llibre al seu germà»: a qui? Al seu germà.",
          "ves": "li"
        },
        {
          "text": "On? Quan? Com? Per què?",
          "ajuda": "«Estudio de nit»: quan? De nit. «Vaig a Barcelona»: on? A Barcelona.",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "Qui ho ha fet?",
          "ajuda": "«La carta va ser escrita per en Pau»: qui l'ha escrita? En Pau.",
          "resultat": "complement-agent"
        },
        {
          "text": "Què és?",
          "ajuda": "«En Pau treballa de cambrer»: què és en Pau? Cambrer.",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "Una altra: de què? en què? amb qui?",
          "ajuda": "«Es va adonar de l'error»: de què? De l'error.",
          "ves": "canvia-prep"
        }
      ]
    },
    "li": {
      "pregunta": "Canvia el sintagma per «li». Sona bé?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«Regala un llibre al seu germà» → «Li regala un llibre».\nSi són més d'un, fes servir «els»: «Els regala un llibre».",
          "resultat": "complement-indirecte"
        },
        {
          "text": "No",
          "ajuda": "«M'ha vist a mi» → «Li ha vist» no es diu.",
          "resultat": "complement-directe"
        }
      ]
    },
    "canvia-prep": {
      "pregunta": "Canvia la preposició per una altra. Sona bé?",
      "opcions": [
        {
          "text": "No",
          "ajuda": "«Es va adonar de l'error» → «Es va adonar amb l'error» no es diu.",
          "resultat": "complement-de-regim-verbal"
        },
        {
          "text": "Sí",
          "ajuda": "«Viu amb la Marta» → «Viu sense la Marta».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "nom-igual": {
      "pregunta": "Just al davant hi ha un altre nom que és el mateix?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«En Joan, el meu germà, viu a Vic»: en Joan = el meu germà.",
          "resultat": "aposicio"
        },
        {
          "text": "No",
          "ajuda": "«Regala al seu germà un llibre»: el germà no és un llibre.\nSi al davant hi ha el verb o no hi ha res, també és que no.",
          "ves": "nom-verb"
        }
      ]
    },
    "nom-verb": {
      "pregunta": "Quin és el verb?",
      "opcions": [
        {
          "text": "És, està, sembla o resulta",
          "ajuda": "També «era», «estava», «serà»...",
          "ves": "ho"
        },
        {
          "text": "Un altre verb",
          "ajuda": "«Menja», «regala», «arriba»... També «va ser escrita»: el verb és «escriure».",
          "ves": "plural"
        }
      ]
    },
    "ho": {
      "pregunta": "Canvia el sintagma per «ho». Sona bé?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «metgessa»: «La Marta és metgessa» → «La Marta ho és».",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "Analitzes «la Marta»: «Ho és metgessa» no es diu.\nAnalitzes «dilluns»: «La reunió és dilluns» → «La reunió ho és» no es diu.",
          "ves": "ser-plural"
        }
      ]
    },
    "ser-plural": {
      "pregunta": "Canvia el verb de singular a plural, o al revés. Has de canviar també el sintagma?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «la Marta»: «La Marta és metgessa» → «Les noies són metgesses».",
          "resultat": "subjecte"
        },
        {
          "text": "No",
          "ajuda": "Analitzes «dilluns»: «La reunió és dilluns» → «Les reunions són dilluns».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "plural": {
      "pregunta": "Canvia el verb de singular a plural, o al revés. Has de canviar també el sintagma?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «la Marta»: «La Marta compra un llibre» → «Les noies compren un llibre».\nSi només serveix per cridar algú («Marta, vine!»), l'ARANos no el pot analitzar.",
          "ves": "ser-davant"
        },
        {
          "text": "No",
          "ajuda": "Analitzes «un llibre»: «La Marta compra un llibre» → «Les noies compren un llibre».",
          "ves": "nom-pregunta"
        }
      ]
    },
    "ser-davant": {
      "pregunta": "Com és el verb?",
      "opcions": [
        {
          "text": "Com «escriu» o «ha escrit»",
          "ajuda": "«En Pau escriu la carta».",
          "resultat": "subjecte"
        },
        {
          "text": "Com «va ser escrita» o «és escrita»",
          "ajuda": "«La carta va ser escrita».",
          "resultat": "subjecte-pacient"
        }
      ]
    },
    "nom-pregunta": {
      "pregunta": "A quina pregunta respon?",
      "opcions": [
        {
          "text": "Què? A qui? Quant?",
          "ajuda": "«La Marta compra un llibre»: què compra? Un llibre.",
          "resultat": "complement-directe"
        },
        {
          "text": "Quan? On? Com? Quantes vegades?",
          "ajuda": "«Dinem a casa els diumenges»: quan? Els diumenges.",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "Què és ell? Què és ella?",
          "ajuda": "«L'han nomenada directora»: què és ella? Directora.",
          "resultat": "complement-predicatiu"
        }
      ]
    },
    "adj-nom": {
      "pregunta": "Canvia el nom per «el», «la» o «ell». L'adjectiu també desapareix?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«He comprat un cotxe verd» → «L'he comprat».",
          "resultat": "complement-del-nom"
        },
        {
          "text": "No",
          "ajuda": "«Els nens arriben cansats» → «Ells arriben cansats».",
          "ves": "adj-verb"
        }
      ]
    },
    "adj-verb": {
      "pregunta": "Quin és el verb?",
      "opcions": [
        {
          "text": "És, està, sembla o resulta",
          "ajuda": "També «era», «estava», «serà»...",
          "resultat": "atribut"
        },
        {
          "text": "Un altre verb",
          "ajuda": "«Menja», «regala», «arriba»... També «va ser escrita»: el verb és «escriure».",
          "resultat": "complement-predicatiu"
        }
      ]
    },
    "adv-verb": {
      "pregunta": "Quin és el verb?",
      "opcions": [
        {
          "text": "És, està, sembla o resulta",
          "ajuda": "També «era», «estava», «serà»...",
          "ves": "adv-pregunta"
        },
        {
          "text": "Un altre verb",
          "ajuda": "«Menja», «regala», «arriba»... També «va ser escrita»: el verb és «escriure».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "adv-pregunta": {
      "pregunta": "A quina pregunta respon?",
      "opcions": [
        {
          "text": "Com és? Com està?",
          "ajuda": "«La Marta està bé»: com està? Bé.",
          "resultat": "atribut"
        },
        {
          "text": "On? Quan?",
          "ajuda": "«La Marta és aquí»: on és? Aquí.",
          "resultat": "complement-circumstancial"
        }
      ]
    }
  },
  funcions: {
    "subjecte": {
      "nom": "Subjecte",
      "abreviatura": "Subj.",
      "definicio": "El subjecte és el sintagma que concorda amb el verb en persona i nombre. En una oració activa sol ser qui fa l’acció."
    },
    "subjecte-pacient": {
      "nom": "Subjecte pacient",
      "abreviatura": "Subj. pacient",
      "definicio": "El subjecte pacient és el subjecte d’una oració passiva. Concorda amb el verb, però no fa l’acció: la rep."
    },
    "complement-directe": {
      "nom": "Complement directe",
      "abreviatura": "CD",
      "definicio": "El complement directe completa el significat d’un verb transitiu. Normalment no porta preposició, però en alguns casos va introduït per «a», com davant dels pronoms personals forts («m’ha vist a mi»)."
    },
    "complement-indirecte": {
      "nom": "Complement indirecte",
      "abreviatura": "CI",
      "definicio": "El complement indirecte indica el destinatari de l’acció. Va introduït per la preposició «a»."
    },
    "complement-de-regim-verbal": {
      "nom": "Complement de règim verbal",
      "abreviatura": "CRV",
      "definicio": "El complement de règim verbal va introduït per una preposició que el verb exigeix, com «adonar-se de», «acostumar-se a» o «pensar en»."
    },
    "complement-circumstancial": {
      "nom": "Complement circumstancial",
      "abreviatura": "CC",
      "definicio": "El complement circumstancial expressa una circumstància de l’acció: quan, on, com, amb què, per què... Pot ser un adverbi, un sintagma nominal o un sintagma amb preposició."
    },
    "atribut": {
      "nom": "Atribut",
      "abreviatura": "Atr.",
      "definicio": "L’atribut diu com és o què és el subjecte a través d’un verb copulatiu: «ser», «estar» o «semblar». L’ARANos també hi inclou «resultar»."
    },
    "complement-predicatiu": {
      "nom": "Complement predicatiu",
      "abreviatura": "C. pred.",
      "definicio": "El complement predicatiu diu com és o com està el subjecte o el complement directe, però amb un verb que no és copulatiu."
    },
    "complement-agent": {
      "nom": "Complement agent",
      "abreviatura": "C. agent",
      "definicio": "El complement agent indica qui fa l’acció en una oració passiva. Va introduït per la preposició «per»."
    },
    "complement-del-nom": {
      "nom": "Complement del nom",
      "abreviatura": "CN",
      "definicio": "El complement del nom acompanya un nom i en concreta el significat. Pot ser un adjectiu («un cotxe verd») o un sintagma amb preposició."
    },
    "complement-de-l-adjectiu": {
      "nom": "Complement de l’adjectiu",
      "abreviatura": "C. adj.",
      "definicio": "El complement de l’adjectiu completa el significat d’un adjectiu. Va introduït per una preposició."
    },
    "aposicio": {
      "nom": "Aposició",
      "abreviatura": "Ap.",
      "definicio": "L’aposició és un nom o un sintagma nominal que acompanya un altre nom sense cap preposició i l’explica o l’especifica."
    }
  }
};
