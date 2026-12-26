// Arbre de preguntes de l'ARANos.
// Cada node té una pregunta i unes opcions. Una opció porta a un altre node ("ves")
// o a una funció sintàctica ("resultat"). L'anàlisi comença al node "0".
var ARANOS = {
  arbre: {
    "0": {
      "pregunta": "El sintagma que analitzes comença amb una preposició?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Comença amb preposició.",
          "ves": "02"
        },
        {
          "text": "No",
          "ajuda": "Comença sense preposició.",
          "ves": "01"
        }
      ]
    },
    "01": {
      "pregunta": "Quin és el nucli del sintagma que analitzes?",
      "opcions": [
        {
          "text": "Nom/pronom",
          "ajuda": "O altres categories substantivades, per exemple, amb un article al davant.",
          "ves": "011"
        },
        {
          "text": "Adjectiu",
          "ves": "012"
        },
        {
          "text": "Adverbi / locució adverbial",
          "ves": "013"
        }
      ]
    },
    "011": {
      "pregunta": "Aquest nom va darrere d’un altre nom?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "0111"
        },
        {
          "text": "No",
          "ves": "0112"
        }
      ]
    },
    "0111": {
      "pregunta": "Si el nom al qual acompanya canvia de gènere i/o de nombre, també canvia la paraula que analitzes?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per tant, fa funció d’adjectiu.",
          "ves": "012"
        },
        {
          "text": "No",
          "resultat": "aposicio"
        }
      ]
    },
    "0112": {
      "pregunta": "El verb principal de l’oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "01121"
        },
        {
          "text": "No",
          "ves": "01122"
        }
      ]
    },
    "01121": {
      "pregunta": "Si passes el verb de singular a plural o de plural a singular, el complement que analitzes...",
      "opcions": [
        {
          "text": "Sí que canvia",
          "ajuda": "Perquè l’oració tingui sentit, també hem de passar el complement de singular a plural o de plural a singular.",
          "ves": "011121"
        },
        {
          "text": "No canvia",
          "ajuda": "Perquè l’oració tingui sentit, NO cal passar el complement de singular a plural o de plural a singular.",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "011121": {
      "pregunta": "Ja tenies localitzat el subjecte?",
      "opcions": [
        {
          "text": "Si ja tenies localitzat el subjecte, la funció del sintagma que analitzes és...",
          "resultat": "atribut"
        },
        {
          "text": "Si no tenies localitzat el subjecte, busca’l. Si no el trobes, la funció del sintagma que analitzes és...",
          "resultat": "subjecte"
        }
      ]
    },
    "01122": {
      "pregunta": "Si passes el verb de singular a plural o de plural a singular, el complement que analitzes...",
      "opcions": [
        {
          "text": "Sí que canvia",
          "ajuda": "Perquè l’oració tingui sentit, també hem de passar el complement de singular a plural o de plural a singular.",
          "ves": "011221"
        },
        {
          "text": "No canvia",
          "ajuda": "Perquè l’oració tingui sentit, NO cal passar el complement de singular a plural o de plural a singular.",
          "ves": "011222"
        }
      ]
    },
    "011221": {
      "pregunta": "L’oració és activa o passiva?",
      "opcions": [
        {
          "text": "L’oració és activa",
          "resultat": "subjecte"
        },
        {
          "text": "L’oració és passiva",
          "resultat": "subjecte-pacient"
        }
      ]
    },
    "011222": {
      "pregunta": "El sintagma que analitzes ens diu QUAN passa l’acció?",
      "opcions": [
        {
          "text": "SÍ ens diu QUAN",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "NO ens diu QUAN",
          "resultat": "complement-directe"
        }
      ]
    },
    "012": {
      "pregunta": "Aquesta paraula va...",
      "opcions": [
        {
          "text": "Darrere o davant de nom",
          "ves": "0121"
        },
        {
          "text": "Darrere de verb",
          "ves": "0122"
        }
      ]
    },
    "0121": {
      "pregunta": "Si eliminem aquest adjectiu, el significat del verb principal de l’oració canvia radicalment?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Exemple: \"trobo l’Anna estranya\" (em fa la impressió que no es comporta com sempre) no vol dir el mateix que \"trobo l’Anna\" (abans no sabia on era i ara l’he trobada).\nExemple: el verb \"considerar\" no expressa el mateix si dic \"el professor considera el treball boníssim\" (pensa que està molt ben fet) o si dic \"el professor considera el treball\" (el té en compte, se’l mira).",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "No",
          "ajuda": "Exemple: el significat del verb \"comprar\" no canvia si dic \"he comprat un cotxe verd\" o si dic \"he comprat un cotxe\".\nExemple: el significat del verb \"menjar\" és el mateix si dic \"menjo magdalenes bones\" o \"menjo magdalenes\".",
          "resultat": "complement-del-nom"
        }
      ]
    },
    "0122": {
      "pregunta": "El verb principal de l’oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "01221"
        },
        {
          "text": "No",
          "resultat": "complement-predicatiu"
        }
      ]
    },
    "01221": {
      "pregunta": "Si passes el verb de singular a plural o de plural a singular, el complement que analitzes...",
      "opcions": [
        {
          "text": "Sí que canvia",
          "ajuda": "Perquè l’oració tingui sentit, també hem de passar el complement de singular a plural o de plural a singular",
          "ves": "012211"
        },
        {
          "text": "No canvia",
          "ajuda": "Perquè l’oració tingui sentit, NO cal passar el complement de singular a plural o de plural a singular",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "012211": {
      "pregunta": "Ja tenies localitzat el subjecte?",
      "opcions": [
        {
          "text": "Si ja tenies localitzat el subjecte, la funció del sintagma que analitzes és...",
          "resultat": "atribut"
        },
        {
          "text": "Si no tenies localitzat el subjecte, busca’l. Si no el trobes, la funció del sintagma que analitzes és...",
          "resultat": "subjecte"
        }
      ]
    },
    "013": {
      "pregunta": "El verb principal de l’oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "02": {
      "pregunta": "Quina mena de preposició és?",
      "opcions": [
        {
          "text": "Preposició PRÒPIA del verb",
          "ajuda": "Si pensem en altres oracions amb aquest verb, acostuma a aparèixer la mateixa preposició: acostumar-se A, adonar-se DE.",
          "resultat": "complement-de-regim-verbal"
        },
        {
          "text": "Preposició CANVIANT",
          "ajuda": "No hi ha una preposició que sembli que sempre va amb aquest verb.",
          "ves": "022"
        }
      ]
    },
    "022": {
      "pregunta": "Quina preposició és?",
      "opcions": [
        {
          "text": "Preposició PER",
          "ves": "0221"
        },
        {
          "text": "Preposició A",
          "ves": "0222"
        },
        {
          "text": "Preposició DE",
          "ves": "0223"
        },
        {
          "text": "Altres preposicions",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "0221": {
      "pregunta": "L’oració és activa o passiva?",
      "opcions": [
        {
          "text": "L’oració és activa",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "L’oració és passiva",
          "ves": "02212"
        }
      ]
    },
    "02212": {
      "pregunta": "Què et diu el sintagma que analitzes?",
      "opcions": [
        {
          "text": "El sintagma que analitzes et diu COM",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "El sintagma que analitzes et diu QUI",
          "resultat": "complement-agent"
        }
      ]
    },
    "0222": {
      "pregunta": "Què et diu el sintagma que analitzes?",
      "opcions": [
        {
          "text": "El sintagma que analitzes et diu COM/QUAN/ON",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "El sintagma que analitzes et diu QUI",
          "ves": "02222"
        }
      ]
    },
    "02222": {
      "pregunta": "Si passes l’oració a passiva, el sintagma que analitzes es convertiria en el subjecte?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per tant, el verb de l’oració és transitiu.",
          "resultat": "complement-directe"
        },
        {
          "text": "No",
          "ajuda": "Per tant, el verb de l’oració és intransitiu.",
          "resultat": "complement-indirecte"
        }
      ]
    },
    "0223": {
      "pregunta": "El verb principal de l’oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ves": "02232"
        }
      ]
    },
    "02232": {
      "pregunta": "El sintagma que analitzes és...",
      "opcions": [
        {
          "text": "Darrere o davant de NOM",
          "resultat": "complement-del-nom"
        },
        {
          "text": "Darrere d’ADJECTIU",
          "resultat": "complement-de-l-adjectiu"
        },
        {
          "text": "Darrere de VERB",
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
