// DaniLedger — Message Data
// Realistic, personal messages reflecting Danilo's life in Thunder Bay

export const messages = {
  danilo: [
    {
      id: 'd1',
      sender: '📌 Reminder',
      preview: 'Pay rent by the 15th',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'me', text: '🏠 Rent due on the 15th — e-transfer to landlord. Do NOT forget this month again.', time: '8:00 AM' },
        { from: 'me', text: 'Also: groceries run this Saturday, laundry Sunday. Plan ahead.', time: '8:01 AM' },
      ],
    },
    {
      id: 'd2',
      sender: '🎓 Lakehead To-Do',
      preview: 'COMP5450 Exercise 3 — React Native due soon',
      time: 'Yesterday',
      unread: true,
      thread: [
        { from: 'me', text: 'Exercise 3: React Native Messages Directory — 30 pts. Build DaniLedger app. Start TODAY.', time: '10:00 AM' },
        { from: 'me', text: 'Also need to prepare for Algorithms quiz next week. Review dynamic programming.', time: '10:05 AM' },
        { from: 'me', text: 'Check if Dr. Bajwa posted feedback on the churn prediction survey.', time: '10:10 AM' },
      ],
    },
    {
      id: 'd3',
      sender: '💼 Career',
      preview: 'Applied to 2 data science internships this week',
      time: 'Mon',
      unread: false,
      thread: [
        { from: 'me', text: 'Applied: TD Bank — Junior Data Analyst. Applied: RBC — ML Engineering Co-op. Follow up in 2 weeks.', time: '3:00 PM' },
        { from: 'me', text: 'Update LinkedIn with the churn prediction paper and the fake news detection project.', time: '3:15 PM' },
        { from: 'me', text: 'Research PhD programs: Waterloo (CS), UBC (ML), Michigan Tech (DS). Deadline tracking needed.', time: '3:20 PM' },
      ],
    },
    {
      id: 'd4',
      sender: '🏕️ Summer Plans',
      preview: 'Hiking Sleeping Giant after last exam!',
      time: 'Sun',
      unread: false,
      thread: [
        { from: 'me', text: 'PLAN: Sleeping Giant Provincial Park hike the weekend after my last exam. Solo if needed.', time: '11:00 AM' },
        { from: 'me', text: 'Also look into: Terry Fox Monument trail, Mount McKay viewpoint, Kakabeka Falls day trip.', time: '11:05 AM' },
        { from: 'me', text: 'Thunder Bay summer festivals — check volunteer opportunities. Great for PR points + experience.', time: '11:10 AM' },
        { from: 'me', text: '⚽ WORLD CUP 2026: Try to get to Toronto for at least one match. Save $300 for that trip.', time: '11:15 AM' },
      ],
    },
    {
      id: 'd5',
      sender: '🏋️ Weekly Routine',
      preview: 'Gym day — don\'t skip',
      time: 'Sat',
      unread: false,
      thread: [
        { from: 'me', text: 'Gym at Lakehead Athletics — Wednesday mornings. No excuses, even during finals prep.', time: '7:00 AM' },
        { from: 'me', text: 'Grocery run: Superstore bi-weekly. Rice, eggs, chicken, vegetables. Budget: $80 max.', time: '7:05 AM' },
        { from: 'me', text: 'Basement cleaning: first Sunday of each month. Mop, vacuum, wipe counters.', time: '7:08 AM' },
      ],
    },
  ],

  hometown: [
    {
      id: 'h1',
      sender: '🌎 Group — Los de Quito',
      preview: 'Bro, ¿cómo vas con el frío allá?',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'them', name: 'Sebastián', text: 'Bro, ¿cómo vas con el frío allá? Aquí en Quito 18 grados y soleado jajaja', time: '9:00 AM' },
        { from: 'me', text: 'Jajaja aquí -5 y con viento. Pero ya me acostumbré. Thunder Bay es diferente pero bien.', time: '9:05 AM' },
        { from: 'them', name: 'Mateo', text: '¿Y ya tienes plan para el Mundial? Argentina va a ganar de nuevo 🏆', time: '9:10 AM' },
        { from: 'me', text: 'Estoy pensando ir a Toronto si logro conseguir entradas. Sería una experiencia increíble vivir el Mundial desde acá.', time: '9:15 AM' },
        { from: 'them', name: 'Sebastián', text: 'Qué celoso, ojalá se pueda! Cuídate mucho allá hermano 🤝', time: '9:20 AM' },
      ],
    },
    {
      id: 'h2',
      sender: '📰 Politics Chat',
      preview: 'Situación en Ecuador está pesada',
      time: 'Yesterday',
      unread: false,
      thread: [
        { from: 'them', name: 'Andrés', text: 'Bro viste las noticias? Situación política en Ecuador está cada vez más difícil.', time: '7:00 PM' },
        { from: 'me', text: 'Sí, lo sigo desde acá. La verdad es que eso me refuerza más el querer quedarme en Canadá un tiempo.', time: '7:10 PM' },
        { from: 'them', name: 'Andrés', text: 'Tiene sentido. Canadá es estable. Ya cuéntame cómo va el proceso de residencia.', time: '7:15 PM' },
        { from: 'me', text: 'Investigando opciones. El tema del PR es complicado pero hay caminos. Hablando con la oficina de estudiantes internacionales.', time: '7:20 PM' },
      ],
    },
    {
      id: 'h3',
      sender: '⚽ Sports — Liga Pro',
      preview: 'Barcelona SC ganó el clásico!',
      time: 'Mon',
      unread: false,
      thread: [
        { from: 'them', name: 'Diego', text: '¡¡BARCELONA SC GANÓ EL CLÁSICO!! ⚽🔴🔵 Qué partidazo hermano', time: '10:00 PM' },
        { from: 'me', text: 'Lo vi en streaming aquí! A las 9 PM con mi comida preparada jajaja. El gol del segundo tiempo fue brutal.', time: '10:05 PM' },
        { from: 'them', name: 'Diego', text: 'Jajaja fiel hasta desde Canada 🙌 Extrañamos verte en el estadio bro', time: '10:10 PM' },
        { from: 'me', text: 'Algún día vuelvo y vamos todos. Guarden mi entrada.', time: '10:12 PM' },
      ],
    },
  ],

  family: [
    {
      id: 'f1',
      sender: '📞 Mom',
      preview: '¿Ya comiste bien hoy mi amor?',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'them', name: 'Mom', text: '¿Ya comiste bien hoy mi amor? Acuérdate de no saltarte el desayuno con ese frío.', time: '8:30 AM' },
        { from: 'me', text: 'Sí mami, ya comí. Hice arroz con atún jaja, no es tu comida pero me alimenta.', time: '9:00 AM' },
        { from: 'them', name: 'Mom', text: 'Ay Dios mío 😂 Cuando vuelvas te hago seco de pollo y arroz con leche. Te queremos mucho hijo.', time: '9:05 AM' },
        { from: 'me', text: 'Yo también los quiero mucho mami. Todo va bien acá, no se preocupen. 💙', time: '9:10 AM' },
      ],
    },
    {
      id: 'f2',
      sender: '👨‍👩‍👦 Monthly Family Call',
      preview: 'Next call scheduled — Sunday',
      time: 'Wed',
      unread: false,
      thread: [
        { from: 'them', name: 'Dad', text: 'Danilo, ¿cuándo podemos hacer la videollamada de este mes? Tu mamá quiere verte.', time: '6:00 PM' },
        { from: 'me', text: 'Este domingo a las 5 PM hora Ecuador (6 PM aquí en Thunder Bay). Les confirmo.', time: '6:30 PM' },
        { from: 'them', name: 'Dad', text: 'Perfecto. Estaremos todos. Cuéntanos cómo va la universidad y los planes. Estamos orgullosos de ti.', time: '6:35 PM' },
        { from: 'me', text: '💙 Gracias papá. Va muy bien. Tengo mucho que contarles.', time: '6:40 PM' },
      ],
    },
    {
      id: 'f3',
      sender: '🧑 Brother — Carlos',
      preview: '¿Ya tienes plan para el Mundial en Toronto?',
      time: 'Tue',
      unread: false,
      thread: [
        { from: 'them', name: 'Carlos', text: 'Hermano! ¿Ya tienes plan para el Mundial? Yo voy a intentar viajar a Toronto también!', time: '3:00 PM' },
        { from: 'me', text: 'Seriooo?? Eso sería increíble! Termino el semestre en diciembre, para el verano tengo tiempo.', time: '3:15 PM' },
        { from: 'them', name: 'Carlos', text: 'Hay partidos en junio. Si consigo visa canadiense podría ir. Sería la primera vez que nos vemos en casi 2 años.', time: '3:20 PM' },
        { from: 'me', text: 'Hermano yo haría todo para que eso pase. Sería histórico. Vamos a planificarlo 🙌⚽', time: '3:25 PM' },
      ],
    },
    {
      id: 'f4',
      sender: '👨‍👩‍👧‍👦 Cousins Group',
      preview: 'Primo, ¿cómo va Canada?',
      time: 'Sun',
      unread: false,
      thread: [
        { from: 'them', name: 'Valeria', text: 'Primo! ¿Cómo va Canada? ¿Ya aprendiste a sobrevivir el invierno? ❄️😂', time: '1:00 PM' },
        { from: 'me', text: 'Jajaja ya sí! El secreto son las capas de ropa. Aquí en Thunder Bay fue de -30 en enero. TREINTA BAJO CERO.', time: '1:10 PM' },
        { from: 'them', name: 'Rodrigo', text: 'Dios mío 😱 Eso es imposible para un Quiteño jajaja. Fuerte tú primo!', time: '1:15 PM' },
        { from: 'me', text: 'El frío te hace duro jaja. Pero la universidad va muy bien, eso es lo importante. Los extraño mucho.', time: '1:20 PM' },
      ],
    },
  ],

  friends: [
    {
      id: 'fr1',
      sender: '🎮 Pablo',
      preview: 'Bro, ¿jugamos FIFA online el sábado?',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'them', name: 'Pablo', text: 'Bro, ¿jugamos FIFA online el sábado? Igual que antes pero desde distintos continentes jaja', time: '10:00 PM' },
        { from: 'me', text: 'Sí! El sábado en la noche. Acá serían como las 8 PM. Ya me avisas.', time: '10:05 PM' },
        { from: 'them', name: 'Pablo', text: 'Hecho! Oye y cuéntame, ¿cómo te va con lo de la residencia en Canada?', time: '10:08 PM' },
        { from: 'me', text: 'Complicado pero buscando opciones. Hay un programa express entry y otras vías. Estoy bien, no te preocupes.', time: '10:15 PM' },
        { from: 'them', name: 'Pablo', text: 'Tú puedes con eso y con todo. Siempre has sido el más pilas del grupo 💪', time: '10:16 PM' },
      ],
    },
    {
      id: 'fr2',
      sender: '🗣️ Lunch Crew — Quito',
      preview: 'Reunión virtual del grupo este viernes',
      time: 'Thu',
      unread: false,
      thread: [
        { from: 'them', name: 'Miguel', text: 'Oigan, hagamos una llamada grupal este viernes. Ya tenemos meses sin hablar todos juntos.', time: '5:00 PM' },
        { from: 'them', name: 'Felipe', text: 'Dale! Yo me apunto. Danilo, ¿puedes conectarte desde Canada?', time: '5:05 PM' },
        { from: 'me', text: 'Claro! Viernes a las 7 PM hora Ecuador me funciona perfecto. Los extraño a todos.', time: '5:30 PM' },
        { from: 'them', name: 'Miguel', text: 'Excelente! Va a ser como antes. Preparate para los chismes jajaja', time: '5:35 PM' },
      ],
    },
    {
      id: 'fr3',
      sender: '🏃 Juan — Running buddy',
      preview: 'Estoy entrenando para maratón, ¿y tú?',
      time: 'Mon',
      unread: false,
      thread: [
        { from: 'them', name: 'Juan', text: 'Bro empecé a entrenar para el maratón de Quito. ¿Tú sigues yendo al gym?', time: '9:00 AM' },
        { from: 'me', text: 'Sí! Voy al gym de la universidad una vez a la semana. Aquí no puedo correr afuera en invierno, demasiado frío.', time: '9:10 AM' },
        { from: 'them', name: 'Juan', text: 'Jajaja imagínate. Oye pero en verano ahí debes aprovechar para hacer trails ¿no?', time: '9:15 AM' },
        { from: 'me', text: 'Exacto! Tengo plan de hacer el trail de Sleeping Giant en julio. Ya te mando fotos cuando vaya.', time: '9:20 AM' },
      ],
    },
  ],

  lakehead: [
    {
      id: 'l1',
      sender: '🏛️ International Student Office',
      preview: 'Re: PR pathway options for graduating students',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'me', text: 'Hello, I am a Master\'s student graduating in December 2026. I already used my PGWP. Could you advise on available PR pathways for international CS graduates in Ontario?', time: '10:00 AM' },
        { from: 'them', name: 'Int\'l Student Advisor', text: 'Hi Danilo, thank you for reaching out. We recommend looking into Ontario Immigrant Nominee Program (OINP) streams and Express Entry. Let\'s schedule a meeting — are you available Friday at 2 PM?', time: '11:30 AM' },
        { from: 'me', text: 'Yes, Friday at 2 PM works perfectly. Thank you so much. I\'ll prepare my questions in advance.', time: '11:35 AM' },
      ],
    },
    {
      id: 'l2',
      sender: '📚 COMP5450 Study Group',
      preview: 'Meeting tonight to review React Native navigation',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'them', name: 'Priya', text: 'Hey everyone, meeting tonight at 7 in the library to go over React Navigation and the exercise requirements?', time: '2:00 PM' },
        { from: 'them', name: 'James', text: 'I\'ll be there. I\'m confused about stack vs tab navigation.', time: '2:05 PM' },
        { from: 'me', text: 'I can make it at 7:30. I\'ll bring my laptop with the project started.', time: '2:10 PM' },
        { from: 'them', name: 'Priya', text: 'Perfect. See you then 👍', time: '2:12 PM' },
      ],
    },
    {
      id: 'l3',
      sender: '🎓 PhD Opportunities',
      preview: 'Waterloo CS — application window opens Sept',
      time: 'Wed',
      unread: false,
      thread: [
        { from: 'me', text: 'Saved: University of Waterloo CS PhD — application opens September. Focus: ML/NLP. Strong fit with my background.', time: '4:00 PM' },
        { from: 'me', text: 'Also noted: UBC, Michigan Tech (strong econ+CS hybrid angle), SUNY Buffalo. Start contacting potential supervisors in August.', time: '4:05 PM' },
        { from: 'them', name: 'Dr. Bajwa (Supervisor)', text: 'Danilo, I reviewed your systematic review on churn prediction. Very solid work, especially the behavioral embeddings concept. I would be happy to write you a strong reference letter for PhD applications.', time: '5:30 PM' },
        { from: 'me', text: 'Thank you so much Dr. Bajwa, that means a lot. I will reach out again in August when I start the formal applications.', time: '5:45 PM' },
      ],
    },
    {
      id: 'l4',
      sender: '🤝 Food Bank Volunteer Coord.',
      preview: 'Volunteer shift confirmed — Saturday 9AM',
      time: 'Tue',
      unread: false,
      thread: [
        { from: 'them', name: 'Volunteer Coordinator', text: 'Hi Danilo! Your shift at the Thunder Bay Food Bank is confirmed for Saturday 9 AM–12 PM. Thank you for signing up!', time: '3:00 PM' },
        { from: 'me', text: 'Thank you! Looking forward to it. Is there anything specific I should bring or prepare?', time: '3:15 PM' },
        { from: 'them', name: 'Volunteer Coordinator', text: 'Just wear comfortable clothes and closed-toe shoes. We\'ll handle the rest. See you Saturday! 🙌', time: '3:20 PM' },
      ],
    },
  ],

  love: [
    {
      id: 'lv1',
      sender: '💜 Sarah (Hinge)',
      preview: 'Haha yes I\'ve been to Kakabeka Falls!',
      time: 'Today',
      unread: true,
      thread: [
        { from: 'me', text: 'Hey! Your profile says you\'re into hiking — have you done any trails around Thunder Bay?', time: '6:00 PM' },
        { from: 'them', name: 'Sarah', text: 'Yes! I love Kakabeka Falls, it\'s so underrated. Are you from here originally?', time: '6:15 PM' },
        { from: 'me', text: 'No, I\'m from Ecuador actually — doing my Master\'s at Lakehead. Thunder Bay has been a surprising adventure.', time: '6:20 PM' },
        { from: 'them', name: 'Sarah', text: 'That\'s so cool! Ecuador to Thunder Bay is quite a journey 😄 What are you studying?', time: '6:25 PM' },
        { from: 'me', text: 'Computer Science — focus on ML and NLP. What about you, what do you do?', time: '6:30 PM' },
      ],
    },
    {
      id: 'lv2',
      sender: '💬 Bumble Match',
      preview: 'New match! She likes soccer too ⚽',
      time: 'Yesterday',
      unread: false,
      thread: [
        { from: 'them', name: 'Ana', text: 'Hi! I saw you\'re into soccer — do you follow the World Cup?', time: '8:00 PM' },
        { from: 'me', text: 'Yes! Huge fan. I\'m actually planning to go to Toronto to catch a match in 2026. Ecuador qualified and I\'m hoping to see them play.', time: '8:10 PM' },
        { from: 'them', name: 'Ana', text: 'That\'s amazing! I\'m more of a casual fan but 2026 being in Canada makes it special. Toronto must be incredible for it.', time: '8:15 PM' },
        { from: 'me', text: 'Exactly, once-in-a-lifetime chance. Maybe we could watch a match together if things go well 😊', time: '8:20 PM' },
      ],
    },
    {
      id: 'lv3',
      sender: '🙃 Note to self',
      preview: 'Don\'t forget: be present, not just productive',
      time: 'Mon',
      unread: false,
      thread: [
        { from: 'me', text: 'Reminder: it\'s okay to meet someone. You don\'t have to have everything figured out first.', time: '11:00 PM' },
        { from: 'me', text: 'You\'re in a new country, building something real. That\'s attractive. Be yourself — the rest follows.', time: '11:02 PM' },
        { from: 'me', text: 'And stop ghosting the Hinge app because you\'re "too busy with assignments" 😅 Balance matters.', time: '11:05 PM' },
      ],
    },
  ],
};
