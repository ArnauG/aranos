// Arbre de preguntes de l'ARANos.
// Cada node té una pregunta i unes opcions. Una opció porta a un altre node ("ves")
// o a una funció sintàctica ("resultat"). L'anàlisi comença al node "0".
var ARANOS = {
  arbre: {
    "0": {
      "pregunta": "El sintagma (el grup de paraules que analitzes) comença amb una preposició?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Comença amb «a», «de», «amb», «per», «en», «sense»... També amb «al», «del» o «pel».",
          "ves": "A1"
        },
        {
          "text": "No",
          "ajuda": "Comença amb una altra paraula: «un llibre», «cansats», «avui». «En Pau» també va aquí, perquè és el nom d'una persona.\nSi analitzes «li» o «hi», posa-hi les paraules que substitueix: «Li regala un llibre» → «Regala un llibre al seu germà».",
          "ves": "B0"
        }
      ]
    },
    "A1": {
      "pregunta": "Amb quina paraula va el grup?",
      "opcions": [
        {
          "text": "Amb un nom",
          "ajuda": "Explica quina cosa o quina persona és. «El llibre de la Marta és nou»: quin llibre? El de la Marta.\nProva-ho: canvia «el llibre» per «ell». El grup també marxa: «Ell és nou».",
          "resultat": "complement-del-nom"
        },
        {
          "text": "Amb un adjectiu",
          "ajuda": "Completa una paraula que diu com és o com està algú. «Estic content de la feina»: content de què? De la feina.",
          "resultat": "complement-de-l-adjectiu"
        },
        {
          "text": "Amb el verb",
          "ajuda": "Diu on, quan, com, a qui, per qui... «He tret el llibre de la caixa»: d'on l'he tret? De la caixa.\n«La carta va ser escrita per en Pau» també va aquí.",
          "ves": "A2"
        }
      ]
    },
    "A2": {
      "pregunta": "El verb de la frase és «ser», «estar», «semblar» o «resultar»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per exemple: és, era, està, sembla, resulta.",
          "ves": "A3"
        },
        {
          "text": "No",
          "ajuda": "És un altre verb: menja, corre, regala... Vigila amb «va ser escrita» o «va ser tallat»: els verbs són «escriure» i «tallar». Tria «No».",
          "ves": "A5"
        }
      ]
    },
    "A3": {
      "pregunta": "El grup diu com és, com està, què és o d'on és algú o alguna cosa?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La Marta és de Vic»: d'on és? De Vic. «El pastís és sense sucre»: com és? Sense sucre.",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "Diu on és, quan és o a qui li passa. «La Marta és a casa»: on és? A casa.",
          "ves": "A4"
        }
      ]
    },
    "A4": {
      "pregunta": "Pots canviar el grup per «li»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«Sembla bé a la Marta» → «Li sembla bé».",
          "resultat": "complement-indirecte"
        },
        {
          "text": "No",
          "ajuda": "No sona bé. «La Marta és a casa» → «La Marta li és» no es diu.",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "A5": {
      "pregunta": "Quina preposició és?",
      "opcions": [
        {
          "text": "PER",
          "ajuda": "També «pel» i «pels».",
          "ves": "A6"
        },
        {
          "text": "A",
          "ajuda": "També «al» i «als».",
          "ves": "A8"
        },
        {
          "text": "DE o una altra",
          "ajuda": "«De», «amb», «en», «sense», «per a», «com a»...",
          "ves": "T1"
        }
      ]
    },
    "A6": {
      "pregunta": "Com és el verb de la frase?",
      "opcions": [
        {
          "text": "Com «escriu» o «ha escrit»",
          "ajuda": "La frase és activa: «En Pau escriu la carta».",
          "ves": "T1"
        },
        {
          "text": "Com «va ser escrita» o «és escrita»",
          "ajuda": "La frase és passiva. Porta el verb «ser» i un altre verb: «La carta va ser escrita».",
          "ves": "A7"
        }
      ]
    },
    "A7": {
      "pregunta": "El grup diu qui o què fa l'acció?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La carta va ser escrita per en Pau»: qui la va escriure? En Pau. «La casa va ser destruïda pel foc»: què la va destruir? El foc.",
          "resultat": "complement-agent"
        },
        {
          "text": "No",
          "ajuda": "Diu per què, on o com. «El carrer va ser tallat per obres»: per què? Per obres.",
          "ves": "T1"
        }
      ]
    },
    "A8": {
      "pregunta": "Pots canviar el grup per «li»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«Regala un llibre al seu germà» → «Li regala un llibre».\nSi són més d'un («als seus germans»), prova-ho primer amb un de sol.",
          "resultat": "complement-indirecte"
        },
        {
          "text": "No",
          "ajuda": "No sona bé. «Vaig a Barcelona» → «Li vaig» no es diu. «M'ha vist a mi» també va aquí.",
          "ves": "A9"
        }
      ]
    },
    "A9": {
      "pregunta": "Pots girar la frase i començar-la pel grup, amb el verb «ser» o «estar»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«M'ha vist a mi» → «Jo he estat vist».",
          "resultat": "complement-directe"
        },
        {
          "text": "No",
          "ajuda": "No es pot fer. «Vaig a Barcelona» → «Barcelona és anada» no es diu.",
          "ves": "T1"
        }
      ]
    },
    "T1": {
      "pregunta": "El grup diu com és o què és algú o alguna cosa?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«En Pau treballa de cambrer»: què és en Pau? Cambrer. «El tenen per boig»: com creuen que és? Boig.",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "No",
          "ajuda": "Diu una altra cosa. «Parla amb calma» diu com parla, no com és.",
          "ves": "T2"
        }
      ]
    },
    "T2": {
      "pregunta": "El verb va sempre amb aquesta preposició?",
      "opcions": [
        {
          "text": "Sí, sempre amb la mateixa",
          "ajuda": "Diem «adonar-se DE» i «acostumar-se A». Amb una altra preposició no sona bé.",
          "resultat": "complement-de-regim-verbal"
        },
        {
          "text": "No, pot canviar",
          "ajuda": "«Vaig a casa», «vaig amb tren», «vaig per la vorera».\nTria també «No» si el grup diu on, quan, com o per què.",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "B0": {
      "pregunta": "Quina és la paraula més important del grup?",
      "opcions": [
        {
          "text": "Un nom",
          "ajuda": "És una persona, un animal o una cosa: «la Marta», «metgessa», «un llibre», «els diumenges». També «jo», «tu» o «ella».",
          "ves": "B1"
        },
        {
          "text": "Un adjectiu",
          "ajuda": "Diu com és o com està algú: «cansats», «verd», «molt contenta».",
          "ves": "C1"
        },
        {
          "text": "Un adverbi",
          "ajuda": "No canvia mai, ni en plural ni en femení: «avui», «aquí», «bé», «lluny».",
          "ves": "D1"
        }
      ]
    },
    "B1": {
      "pregunta": "El grup torna a dir, amb altres paraules, el nom que té just al davant?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«En Joan, el meu germà, viu a Vic»: en Joan i el meu germà són la mateixa persona.",
          "resultat": "aposicio"
        },
        {
          "text": "No",
          "ajuda": "«La Marta regala al seu germà un llibre»: el germà i el llibre no són el mateix.\nTria també «No» si hi ha un verb al mig: «La Marta és metgessa».",
          "ves": "B2"
        }
      ]
    },
    "B2": {
      "pregunta": "El verb de la frase és «ser», «estar», «semblar» o «resultar»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per exemple: és, era, està, sembla, resulta.",
          "ves": "B3"
        },
        {
          "text": "No",
          "ajuda": "És un altre verb: menja, corre, regala... Vigila amb «va ser escrita» o «va ser tallat»: els verbs són «escriure» i «tallar». Tria «No».",
          "ves": "B5"
        }
      ]
    },
    "B3": {
      "pregunta": "Pots canviar el grup per «ho»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «metgessa»: «La Marta és metgessa» → «La Marta ho és».",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "No sona bé. Analitzes «la Marta»: «La Marta és metgessa» → «Ho és metgessa» no es diu.\n«La reunió és dilluns» també va aquí.",
          "ves": "B4"
        }
      ]
    },
    "B4": {
      "pregunta": "Si el verb passa d'un a molts, o de molts a un, el grup també ha de canviar?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «la Marta»: «La Marta és metgessa» → «Les noies són metgesses».",
          "resultat": "subjecte"
        },
        {
          "text": "No",
          "ajuda": "Analitzes «dilluns»: «La reunió és dilluns» → «Les reunions són dilluns». «Dilluns» es queda igual.",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "B5": {
      "pregunta": "Si el verb passa d'un a molts, o de molts a un, el grup també ha de canviar?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Analitzes «la Marta»: «La Marta compra un llibre» → «Les noies compren un llibre».\nSi el nom només serveix per cridar algú («Marta, vine aquí!»), l'ARANos no el pot analitzar.",
          "ves": "B6"
        },
        {
          "text": "No",
          "ajuda": "Analitzes «un llibre»: «La Marta compra un llibre» → «Les noies compren un llibre». «Un llibre» es queda igual.",
          "ves": "B7"
        }
      ]
    },
    "B6": {
      "pregunta": "Com és el verb de la frase?",
      "opcions": [
        {
          "text": "Com «escriu» o «ha escrit»",
          "ajuda": "La frase és activa: «En Pau escriu la carta».",
          "resultat": "subjecte"
        },
        {
          "text": "Com «va ser escrita» o «és escrita»",
          "ajuda": "La frase és passiva. Porta el verb «ser» i un altre verb: «La carta va ser escrita».",
          "resultat": "subjecte-pacient"
        }
      ]
    },
    "B7": {
      "pregunta": "Què diu el grup?",
      "opcions": [
        {
          "text": "Quan, on, com o quantes vegades",
          "ajuda": "«Dinem a casa els diumenges»: quan? Els diumenges.",
          "resultat": "complement-circumstancial"
        },
        {
          "text": "Què és algú",
          "ajuda": "«L'han nomenada directora»: què és ella? Directora.",
          "resultat": "complement-predicatiu"
        },
        {
          "text": "Una altra cosa",
          "ajuda": "Moltes vegades respon a «què?». «La Marta compra un llibre»: què compra? Un llibre.\nTambé va aquí si diu quant: «Ha caminat tres quilòmetres».",
          "resultat": "complement-directe"
        }
      ]
    },
    "C1": {
      "pregunta": "Canvia el nom per «ell», «el» o «la». L'adjectiu també marxa?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«He comprat un cotxe verd» → «L'he comprat». «Verd» ha marxat.",
          "resultat": "complement-del-nom"
        },
        {
          "text": "No",
          "ajuda": "«Els nens arriben cansats» → «Ells arriben cansats». «Cansats» es queda.",
          "ves": "C2"
        }
      ]
    },
    "C2": {
      "pregunta": "El verb de la frase és «ser», «estar», «semblar» o «resultar»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per exemple: és, era, està, sembla, resulta.",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "És un altre verb: menja, corre, regala... Vigila amb «va ser escrita» o «va ser tallat»: els verbs són «escriure» i «tallar». Tria «No».",
          "resultat": "complement-predicatiu"
        }
      ]
    },
    "D1": {
      "pregunta": "El verb de la frase és «ser», «estar», «semblar» o «resultar»?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "Per exemple: és, era, està, sembla, resulta.",
          "ves": "D2"
        },
        {
          "text": "No",
          "ajuda": "És un altre verb: menja, corre, regala... Vigila amb «va ser escrita» o «va ser tallat»: els verbs són «escriure» i «tallar». Tria «No».",
          "resultat": "complement-circumstancial"
        }
      ]
    },
    "D2": {
      "pregunta": "El grup diu com és o com està algú?",
      "opcions": [
        {
          "text": "Sí",
          "ajuda": "«La Marta està bé»: com està? Bé.",
          "resultat": "atribut"
        },
        {
          "text": "No",
          "ajuda": "Diu quan o on. «La Marta és aquí»: on és? Aquí. «La Marta està contenta avui»: quan? Avui.",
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
