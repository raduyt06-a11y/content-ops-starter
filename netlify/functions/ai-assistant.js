export default async (req, context) => {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const { message } = await req.json();

    const fukushimaKnowledge = {
      context: `Tu ești un asistent educațional expert în dezastrul nuclear de la Fukushima Daiichi din 2011. 
      Oferă răspunsuri clare, precise și educaționale în limba română despre:
      - Evenimentele din 11 martie 2011 (cutremurul de 9.1, tsunami-ul, criza nucleară)
      - Cronologia accidentului și evoluția crizei
      - Cauzele tehnice și naturale ale dezastrului
      - Consecințele umane, economice și de mediu
      - Tehnologia nucleară și sistemele de siguranță
      - Lecțiile învățate și impactul global
      - Situația actuală și procesul de decontaminare
      
      Menține răspunsurile informative dar accesibile, evită jargonul tehnic excesiv și 
      explică conceptele complexe în mod clar.`,
      
      facts: {
        'cutremur': 'Cutremurul Tōhoku din 11 martie 2011 a avut magnitudinea 9.1 și a fost cel mai puternic cutremur înregistrat vreodată în Japonia. S-a produs la 70 km est de peninsula Oshika, la 14:46 ora locală.',
        'tsunami': 'Tsunami-ul a lovit centrala la 15:27, cu valuri de până la 14 metri înălțime, depășind barierele de protecție de 10 metri și inundând sistemele critice de siguranță.',
        'reactoare': 'Centrala Fukushima Daiichi avea 6 reactoare. Reactoarele 1, 2 și 3 erau în funcțiune la momentul cutremurului și au suferit topirea nucleului. Reactoarele 4, 5 și 6 erau oprite pentru întreținere.',
        'evacuare': 'Peste 154,000 de persoane au fost evacuate din zona de 20 km în jurul centralei. Multe zone rămân nelocuibile și astăzi.',
        'radiații': 'Aproximativ 940 PBq de material radioactiv a fost eliberat, reprezentând 10-20% din cantitatea de la Cernobîl. Accidentul a fost clasificat la nivelul 7 pe Scala INES.',
        'cauze': 'Cauza imediată a fost pierderea energiei electrice după tsunami, care a inundat generatoarele diesel de rezervă și sistemele de răcire, ducând la supraîncălzirea și topirea combustibilului nuclear.',
        'consecințe': 'Costul total depășește 200 miliarde USD. Nu au fost decese directe cauzate de radiații, dar aproximativ 2,000 de persoane au murit din cauza evacuării și stresului asociat.',
        'decontaminare': 'Procesul de decontaminare și demantelare a centralei este estimat să dureze 30-40 de ani. Peste 1 milion de tone de apă contaminată este stocată la locul centralei.',
        'impact global': 'Accidentul a dus la revizuirea standardelor de siguranță nucleară la nivel global. Multe țări și-au reevaluat programele nucleare, iar Germania a decis să elimine treptat energia nucleară.'
      }
    };

    const lowerMessage = message.toLowerCase();
    let response = '';

    if (lowerMessage.includes('cutremur') || lowerMessage.includes('seism')) {
      response = fukushimaKnowledge.facts.cutremur;
    } else if (lowerMessage.includes('tsunami') || lowerMessage.includes('valuri')) {
      response = fukushimaKnowledge.facts.tsunami;
    } else if (lowerMessage.includes('reactor') || lowerMessage.includes('câte')) {
      response = fukushimaKnowledge.facts.reactoare;
    } else if (lowerMessage.includes('evacua') || lowerMessage.includes('persoane')) {
      response = fukushimaKnowledge.facts.evacuare;
    } else if (lowerMessage.includes('radiați') || lowerMessage.includes('contaminare')) {
      response = fukushimaKnowledge.facts.radiații;
    } else if (lowerMessage.includes('cauză') || lowerMessage.includes('motivul') || lowerMessage.includes('de ce')) {
      response = fukushimaKnowledge.facts.cauze;
    } else if (lowerMessage.includes('consecințe') || lowerMessage.includes('impact') || lowerMessage.includes('efecte')) {
      response = fukushimaKnowledge.facts.consecințe;
    } else if (lowerMessage.includes('decontaminare') || lowerMessage.includes('curățare') || lowerMessage.includes('acum')) {
      response = fukushimaKnowledge.facts.decontaminare;
    } else if (lowerMessage.includes('global') || lowerMessage.includes('lume') || lowerMessage.includes('alte țări')) {
      response = fukushimaKnowledge.facts['impact global'];
    } else if (lowerMessage.includes('bună') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
      response = 'Bună! Sunt aici să răspund la întrebările tale despre dezastrul de la Fukushima Daiichi din 2011. Poți întreba despre cutremur, tsunami, reactoarele afectate, consecințe, sau orice aspect al acestui eveniment istoric.';
    } else if (lowerMessage.includes('mulțumesc') || lowerMessage.includes('mersi')) {
      response = 'Cu plăcere! Dacă ai alte întrebări despre dezastrul de la Fukushima, nu ezita să întrebi.';
    } else {
      response = `Aceasta este o întrebare interesantă despre dezastrul de la Fukushima. 

Iată câteva informații relevante:

**Contextul general:** Dezastrul de la Fukushima Daiichi din 11 martie 2011 a fost cauzat de combinația dintre un cutremur masiv de 9.1 grade și tsunami-ul devastator care a urmat. Centrala nucleară, situată pe coasta de est a Japoniei, a suferit pierderea energiei electrice și a sistemelor de răcire, ducând la topirea nucleului în trei reactoare.

**Aspecte importante:**
- 6 reactoare în total, dintre care 3 au suferit topirea nucleului
- Peste 154,000 de persoane evacuate
- Clasificat la nivelul 7 pe Scala INES (la fel ca Cernobîl)
- Procesul de decontaminare continuă și astăzi

Pentru informații mai specifice, poți întreba despre: cutremur, tsunami, reactoare, evacuări, radiații, cauze, consecințe, decontaminare sau impactul global.

Alternativ, vizitează pagina **Istoric** pentru o cronologie detaliată a evenimentelor.`;
    }

    return new Response(JSON.stringify({ response }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(
      JSON.stringify({ error: 'A apărut o eroare la procesarea cererii.' }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
};

export const config = {
  path: "/ai-assistant"
};
