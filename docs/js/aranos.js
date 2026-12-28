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
          "ajuda": "Comença amb preposició. «Al», «del» i «pel» també en porten una.",
          "ves": "A1"
        },
        {
          "text": "No",
          "ajuda": "Comença sense preposició. «En» i «na» davant d'un nom de persona són articles: «En Pau canta». Si és un pronom feble, canvia'l primer pel sintagma sencer: «Li regala un llibre» → «Regala un llibre al seu germà».",
          "ves": "B0"
        }
      ]
    },
    "A1": {
      "pregunta": "Què complementa el sintagma que analitzes?",
      "opcions": [
        {
          "text": "Un nom",
          "ajuda": "Si substitueixes el nom per un pronom, el sintagma desapareix amb ell: «He llegit el llibre de la Marta» → «L'he llegit».",
          "resultat": "complement-del-nom"
        },
        {
          "text": "Un adjectiu",
          "ajuda": "Si substitueixes l'adjectiu, el sintagma desapareix amb ell: «Estic content de la feina» → «Ho estic».",
          "resultat": "complement-de-l-adjectiu"
        },
        {
          "text": "El verb",
          "ajuda": "No desapareix en cap dels dos casos. Pot anar davant o darrere del verb: «De nit estudio», «Estudio de nit». En una oració passiva («va ser escrita»), el participi forma part del verb.",
          "ves": "A2"
        }
      ]
    },
    "A2": {
      "pregunta": "El verb principal de l'oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "A3"
        },
        {
          "text": "No",
          "ajuda": "En una oració passiva («va ser escrita»), el verb principal és el participi. Per tant, respon que no.",
          "ves": "A5"
        }
      ]
    },
    "A3": {
      "pregunta": "El sintagma diu com és, com està, què és o d'on és el subjecte?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Sovint es pot substituir per «ho»: «El pastís és sense sucre» → «El pastís ho és».",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "Diu on és, quan és, a qui... Exemple: «La Marta és a casa».",
          "ves": "A4"
        }
      ]
    },
    "A4": {
      "pregunta": "Es pot substituir per «li» (o per «els» en plural)?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«A la Marta li sembla bé».",
          "resultat": "complement-indirecte"
        },
        {
          "text": "No",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "A5": {
      "pregunta": "Quina preposició és?",
      "opcions": [
        {
          "text": "Preposició PER",
          "ves": "A6"
        },
        {
          "text": "Preposició A",
          "ves": "A8"
        },
        {
          "text": "Preposició DE o altres preposicions",
          "ajuda": "També «per a» i «com a».",
          "ves": "T1"
        }
      ]
    },
    "A6": {
      "pregunta": "L'oració és activa o passiva?",
      "opcions": [
        {
          "text": "L'oració és activa",
          "ves": "T1"
        },
        {
          "text": "L'oració és passiva",
          "ves": "A7"
        }
      ]
    },
    "A7": {
      "pregunta": "El sintagma que analitzes et diu QUI o QUÈ fa l'acció?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La casa va ser destruïda pel foc» → «El foc va destruir la casa».",
          "resultat": "complement-agent"
        },
        {
          "text": "No",
          "ajuda": "Et diu PER QUÈ, ON, COM... Exemple: «El carrer va ser tallat per obres».",
          "ves": "T1"
        }
      ]
    },
    "A8": {
      "pregunta": "Es pot substituir per «li» (o per «els» en plural)?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Si és plural, passa'l primer a singular. «La Marta regala un llibre al seu germà» → «La Marta li regala un llibre».",
          "resultat": "complement-indirecte"
        },
        {
          "text": "No",
          "ves": "A9"
        }
      ]
    },
    "A9": {
      "pregunta": "Si passes l'oració a passiva, el sintagma que analitzes es convertiria en el subjecte?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«M'ha vist a mi» → «Jo he estat vist».",
          "resultat": "complement-directe"
        },
        {
          "text": "No",
          "ves": "T1"
        }
      ]
    },
    "T1": {
      "pregunta": "El sintagma diu com és o què és el subjecte o el complement directe?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«En Pau treballa de cambrer»: en Pau és cambrer. «El tenen per boig»: ell és boig.",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "No",
          "ajuda": "També si diu com es fa l'acció: «Parla amb calma».",
          "ves": "T2"
        }
      ]
    },
    "T2": {
      "pregunta": "Quina mena de preposició és?",
      "opcions": [
        {
          "text": "Preposició PRÒPIA del verb",
          "ajuda": "Si pensem en altres oracions amb aquest verb, acostuma a aparèixer la mateixa preposició: acostumar-se A, adonar-se DE.",
          "resultat": "complement-de-regim-verbal"
        },
        {
          "text": "Preposició CANVIANT",
          "ajuda": "No hi ha una preposició que sembli que sempre va amb aquest verb. Tria també aquesta opció si el sintagma diu QUAN, ON, COM o PER QUÈ: «Vaig a Barcelona».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "B0": {
      "pregunta": "Quin és el nucli del sintagma que analitzes?",
      "opcions": [
        {
          "text": "Nom/pronom",
          "ajuda": "O altres categories substantivades, per exemple, amb un article al davant.",
          "ves": "B1"
        },
        {
          "text": "Adjectiu",
          "ves": "C1"
        },
        {
          "text": "Adverbi / locució adverbial",
          "ves": "D1"
        }
      ]
    },
    "B1": {
      "pregunta": "Aquest nom acompanya un altre nom?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Si substitueixes l'altre nom per un pronom, el sintagma desapareix amb ell: «En Joan, el meu germà, viu a Vic» → «Ell viu a Vic».",
          "resultat": "aposicio"
        },
        {
          "text": "No",
          "ajuda": "Encara que hi vagi al darrere: «La Marta regala al seu germà un llibre».",
          "ves": "B2"
        }
      ]
    },
    "B2": {
      "pregunta": "El verb principal de l'oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "B3"
        },
        {
          "text": "No",
          "ajuda": "En una oració passiva («va ser escrita»), el verb principal és el participi. Per tant, respon que no.",
          "ves": "B5"
        }
      ]
    },
    "B3": {
      "pregunta": "Es pot substituir per «ho»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La Marta és metgessa» → «La Marta ho és».",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ves": "B4"
        }
      ]
    },
    "B4": {
      "pregunta": "Si passes el verb de singular a plural o de plural a singular, el complement que analitzes...",
      "opcions": [
        {
          "text": "Sí que canvia",
          "ajuda": "Perquè l'oració tingui sentit, també hem de passar el complement de singular a plural o de plural a singular.",
          "resultat": "subjecte"
        },
        {
          "text": "No canvia",
          "ajuda": "Perquè l'oració tingui sentit, NO cal passar el complement de singular a plural o de plural a singular. Exemple: «La reunió és dilluns».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "B5": {
      "pregunta": "Si passes el verb de singular a plural o de plural a singular, el complement que analitzes...",
      "opcions": [
        {
          "text": "Sí que canvia",
          "ajuda": "Perquè l'oració tingui sentit, també hem de passar el complement de singular a plural o de plural a singular. Si només serveix per cridar algú («Marta, vine aquí»), és un vocatiu i queda fora de l'eina.",
          "ves": "B6"
        },
        {
          "text": "No canvia",
          "ajuda": "Perquè l'oració tingui sentit, NO cal passar el complement de singular a plural o de plural a singular.",
          "ves": "B7"
        }
      ]
    },
    "B6": {
      "pregunta": "L'oració és activa o passiva?",
      "opcions": [
        {
          "text": "L'oració és activa",
          "resultat": "subjecte"
        },
        {
          "text": "L'oració és passiva",
          "resultat": "subjecte-pacient"
        }
      ]
    },
    "B7": {
      "pregunta": "El sintagma que analitzes ens diu...",
      "opcions": [
        {
          "text": "QUAN, ON, COM o QUANTES VEGADES",
          "ajuda": "«Dinem a casa els diumenges».",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "QUÈ ÉS o QUIN CÀRREC té el subjecte o el complement directe",
          "ajuda": "«L'han nomenada directora»: ella és directora.",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "Cap de les anteriors",
          "ajuda": "«La Marta compra un llibre». També si diu QUANT: «Ha caminat tres quilòmetres».",
          "resultat": "complement-directe"
        }
      ]
    },
    "C1": {
      "pregunta": "Aquest adjectiu acompanya un nom?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Si substitueixes el nom per un pronom, l'adjectiu desapareix amb ell: «He comprat un cotxe verd» → «L'he comprat».",
          "resultat": "complement-del-nom"
        },
        {
          "text": "No",
          "ajuda": "Es manté: «Trobo l'Anna estranya» → «La trobo estranya». Pot anar davant o darrere del verb: «Cansats, els nens arriben».",
          "ves": "C2"
        }
      ]
    },
    "C2": {
      "pregunta": "El verb principal de l'oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "En una oració passiva («va ser escrita»), el verb principal és el participi. Per tant, respon que no.",
          "resultat": "complement-predicatiu"
        }
      ]
    },
    "D1": {
      "pregunta": "El verb principal de l'oració és SER/ESTAR/SEMBLAR/RESULTAR?",
      "opcions": [
        {
          "text": "Sí",
          "ves": "D2"
        },
        {
          "text": "No",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "D2": {
      "pregunta": "L'adverbi diu com és o com està el subjecte?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La Marta està bé».",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "Diu QUAN o ON: «La Marta està contenta avui», «La Marta és aquí».",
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
