// Starter notes, shown topic by topic. Key: curriculum|level|subject
(() => {
  const NOTES = {
"Kenya CBC|Junior School (Grade 7–9)|English": {"Grammar": ["Preposition: shows position or time, such as under or after", "Active voice: the subject does the action", "Passive voice: the subject receives the action"], "Literature": ["Simile: a comparison using like or as", "Metaphor: says one thing is another", "Theme: the main idea of a story"]}, "Kenya CBC|Junior School (Grade 7–9)|Kiswahili / KSL": {"Fasihi": ["Methali: msemo mfupi wenye funzo", "Kitendawili: fumbo linalohitaji jibu", "Hadithi: masimulizi ya matukio"]}, "Kenya CBC|Junior School (Grade 7–9)|Mathematics": {"Numbers and algebra": ["Prime number: has exactly two factors", "Integer: a whole number, negative, zero or positive", "Solving x + 5 = 12: x = 7"], "Geometry and data": ["Angles in a triangle: add up to 180 degrees", "Mean: the total divided by the number of values", "Mode: the most frequent value"]}, "Kenya CBC|Junior School (Grade 7–9)|Integrated Science": {"Biology": ["Cell: the basic unit of life", "Respiration: releasing energy from food"], "Chemistry": ["Element: a substance made of one kind of atom", "Acid: turns blue litmus red", "Base: turns red litmus blue"], "Physics": ["Speed: distance divided by time", "Density: mass divided by volume"]}, "Kenya CBC|Junior School (Grade 7–9)|Social Studies": {"Geography": ["Latitude: distance north or south of the Equator", "Longitude: distance east or west of the Prime Meridian"], "Government": ["Arms of government: Executive, Legislature and Judiciary", "Democracy: citizens choose their leaders"]}, "Kenya CBC|Junior School (Grade 7–9)|Agriculture and Nutrition": {"Soil and crops": ["Soil erosion: the carrying away of topsoil", "Mulching: covering soil to keep in moisture"], "Nutrition": ["Balanced diet: the right amounts of all food groups"]}, "Kenya CBC|Junior School (Grade 7–9)|Creative Arts and Sports": {"Arts and sports": ["Perspective: showing depth on a flat surface", "Warm-up: light exercise that prepares the body"]}, "Kenya CBC|Junior School (Grade 7–9)|Religious Education": {"Values": ["Justice: treating people fairly", "Stewardship: taking care of what is entrusted to you"]},
"Kenya CBC|Upper Primary (Grade 4–6)|English": {"Grammar": ["Pronoun: a word used in place of a noun", "Adverb: describes a verb, such as quickly", "Conjunction: a joining word, such as and or but"], "Tenses": ["Past of go: went", "Present continuous: is or are plus a verb ending in -ing"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Kiswahili / KSL": {"Sarufi": ["Nomino: jina la mtu, kitu au mahali", "Kitenzi: neno linaloonyesha tendo", "Kivumishi: neno linalotoa sifa ya nomino"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Mathematics": {"Fractions and decimals": ["Numerator: the top number of a fraction", "Denominator: the bottom number of a fraction", "One half as a decimal: 0.5"], "Measurement": ["Perimeter: the distance around a shape", "Area of a rectangle: length x width", "1 kilometre: 1000 metres"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Science and Technology": {"Living things": ["Photosynthesis: how green plants make food using light", "Vertebrate: an animal with a backbone"], "Matter and energy": ["States of matter: solid, liquid and gas", "Evaporation: liquid changing to gas", "Force: a push or a pull"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Agriculture and Nutrition": {"Farming": ["Compost: rotted plant and animal matter that feeds soil", "Weed: a plant growing where it is not wanted"], "Food": ["Carbohydrates: give energy, such as maize", "Proteins: build the body, such as beans", "Vitamins: protect the body, found in fruits"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Social Studies": {"Geography": ["Compass points: North, East, South and West", "Map key: explains the symbols on a map"], "Citizenship": ["Counties in Kenya: 47", "Constitution: the highest law of a country"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Creative Arts": {"Art and music": ["Secondary colours: orange, green and purple", "Tempo: the speed of music"]}, "Kenya CBC|Upper Primary (Grade 4–6)|Religious Education": {"Values": ["Integrity: doing right even when no one is watching", "Compassion: caring about others who are suffering"]},
"Kenya CBC|Pre-primary (PP1–PP2)|Language Activities": {"Greetings": ["Good morning: what we say early in the day", "Thank you: what we say when someone helps us", "Please: what we say when asking"], "Sounds": ["a: the first sound in ant", "b: the first sound in ball", "m: the first sound in mango"]}, "Kenya CBC|Pre-primary (PP1–PP2)|Mathematical Activities": {"Counting": ["1: one nose", "2: two eyes", "5: five fingers on one hand"], "Shapes": ["Circle: round with no corners", "Square: four equal sides", "Triangle: three sides"]}, "Kenya CBC|Pre-primary (PP1–PP2)|Environmental Activities": {"My body": ["Eyes: we use them to see", "Ears: we use them to hear", "Nose: we use it to smell"], "Keeping clean": ["Handwashing: use soap and water before eating", "Teeth: brush them every day"]}, "Kenya CBC|Pre-primary (PP1–PP2)|Creative Activities": {"Colours": ["Primary colours: red, yellow and blue"], "Music and movement": ["Clap: hit your hands together", "Jump: push off the ground with your feet"]}, "Kenya CBC|Pre-primary (PP1–PP2)|Religious Education": {"Good values": ["Sharing: letting others use what we have", "Kindness: being gentle and helpful", "Honesty: telling the truth"]}, "Kenya CBC|Lower Primary (Grade 1–3)|English": {"Word types": ["Noun: a naming word, such as girl or school", "Verb: a doing word, such as run or eat", "Adjective: a describing word, such as big or red"], "Sentences": ["Capital letter: starts a sentence", "Full stop: ends a telling sentence", "Question mark: ends a question"], "Plurals and opposites": ["Plural of child: children", "Plural of book: books", "Opposite of hot: cold"]}, "Kenya CBC|Lower Primary (Grade 1–3)|Kiswahili / KSL": {"Salamu": ["Hujambo: salamu kwa mtu mmoja, jibu ni Sijambo", "Shikamoo: salamu kwa mtu mzima, jibu ni Marahaba"], "Umoja na wingi": ["Wingi wa mtoto: watoto", "Wingi wa kitabu: vitabu", "Wingi wa mti: miti"]}, "Kenya CBC|Lower Primary (Grade 1–3)|Mathematics": {"Numbers": ["Even number: ends in 0, 2, 4, 6 or 8", "Odd number: ends in 1, 3, 5, 7 or 9", "Place value of 4 in 45: tens"], "Operations": ["Addition: putting together, 3 + 4 = 7", "Subtraction: taking away, 9 - 5 = 4", "Multiplication: equal groups, 3 x 2 = 6", "Division: equal sharing, 8 / 2 = 4"], "Measurement and shapes": ["1 metre: 100 centimetres", "1 hour: 60 minutes", "Rectangle: four sides with opposite sides equal"]}, "Kenya CBC|Lower Primary (Grade 1–3)|Environmental Activities": {"Living things": ["Living things: they grow, feed and reproduce", "Plant parts: roots, stem, leaves, flowers"], "Our environment": ["Weather: how it is outside, such as sunny or rainy", "Water sources: rivers, lakes, rain and boreholes", "Litter: rubbish that belongs in a bin"]}, "Kenya CBC|Lower Primary (Grade 1–3)|Creative Activities": {"Art": ["Primary colours: red, yellow and blue", "Red and yellow: make orange"], "Music and games": ["Rhythm: a repeated pattern of beats", "Teamwork: playing and helping together"]}, "Kenya CBC|Lower Primary (Grade 1–3)|Religious Education": {"Good values": ["Respect: treating others politely", "Forgiveness: letting go of anger at someone", "Responsibility: doing your duties"]},
    'Kenya CBC|Junior School (Grade 7–9)|Pre-Technical Studies': {
      'Safety': [
        'Hazard: anything that can cause harm, such as a wet floor or a bare wire',
        'PPE: items worn for protection, such as gloves, goggles and overalls',
        'First aid: the first help given to an injured person before medical care',
        'Fire safety: a fire needs heat, fuel and oxygen, so removing one puts it out'],
      'Computers': [
        'Hardware: the parts of a computer you can touch, such as the keyboard',
        'Software: the programs that tell the computer what to do',
        'Input device: sends data into the computer, such as a mouse',
        'Output device: shows results, such as a monitor or printer'],
      'Materials': [
        'Metals: usually strong and shiny, and conduct heat and electricity',
        'Wood: comes from trees and is used for furniture and building',
        'Plastics: light, water resistant and easy to shape',
        'Ceramics: made by heating clay; hard but break easily'],
      'Drawing': [
        'Freehand sketching: drawing without instruments',
        'Dimensioning: showing the sizes of an object on a drawing',
        'Plane figure: a flat shape, such as a triangle or circle'],
      'Tools': [
        'Measuring tools: find sizes, such as a ruler or tape measure',
        'Cutting tools: separate material, such as a saw or scissors',
        'Tool care: clean tools after use and store them safely'],
      'Entrepreneurship': [
        'Entrepreneur: a person who starts and runs a business and takes its risks',
        'Capital: money and other resources used to run a business',
        'Profit: what is left when costs are lower than sales',
        'Saving: keeping some money to use later']
    },
    'Kenya CBC|Lower Primary (Grade 1–3)|Indigenous Language': {
      'Speaking and listening': [
        'Greeting: a respectful way to begin a conversation',
        'Introduction: sharing your name and basic information',
        'Listening: giving attention to a speaker before responding'],
      'Oral literature': [
        'Proverb: a short saying that shares advice or wisdom',
        'Riddle: a question with a hidden answer',
        'Storytelling: sharing events and ideas through spoken language']
    },
    'Kenya CBC|Senior School (Grade 10–12)|English': {
      'Language and communication': [
        'Audience: the people a speaker or writer is communicating with',
        'Register: language choices suited to a situation and audience',
        'Thesis statement: a sentence that presents the main claim of an essay'],
      'Literature and writing': [
        'Characterisation: how a writer reveals a character',
        'Imagery: descriptive language that appeals to the senses',
        'Evidence: facts or examples used to support an argument']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Kiswahili / KSL': {
      'Sarufi na mawasiliano': [
        'Nomino: neno linalotaja mtu, mahali, kitu au hali',
        'Kitenzi: neno linaloonyesha tendo au hali',
        'Muktadha: mazingira yanayoathiri matumizi ya lugha'],
      'Fasihi': [
        'Dhamira: wazo kuu linalojadiliwa katika kazi ya fasihi',
        'Mhusika: mtu au kiumbe anayeshiriki katika hadithi',
        'Tamathali ya semi: matumizi ya lugha kwa njia ya kisanaa']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Core Mathematics': {
      'Algebra and functions': [
        'Function: a rule that assigns each input exactly one output',
        'Quadratic equation: an equation whose highest variable power is two',
        'Gradient: the change in y divided by the change in x'],
      'Geometry and statistics': [
        'Sine rule: relates a side to the sine of its opposite angle in a triangle',
        'Probability: a measure of how likely an event is to happen',
        'Standard deviation: a measure of how spread out data values are']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Essential Mathematics': {
      'Number and finance': [
        'Percentage: a quantity expressed as a number out of one hundred',
        'Simple interest: interest calculated on the original amount only',
        'Exchange rate: the value of one currency expressed in another'],
      'Measurement and data': [
        'Scale drawing: a drawing whose lengths keep a fixed ratio to real lengths',
        'Average speed: total distance divided by total time',
        'Range: the largest data value minus the smallest']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Community Service Learning': {
      'Community inquiry': [
        'Community need: an issue affecting the wellbeing of people in a community',
        'Stakeholder: a person or group affected by or involved in a project',
        'Evidence: information gathered to understand a community issue'],
      'Action and reflection': [
        'Action plan: steps, roles and time needed to carry out a project',
        'Service learning: learning through useful service and reflection',
        'Reflection: thinking about what happened and what can be improved']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Biology': {
      'Cells and inheritance': [
        'DNA: molecule that carries inherited instructions in living things',
        'Gene: a section of DNA associated with an inherited characteristic',
        'Mitosis: cell division that produces two genetically similar cells'],
      'Ecology': [
        'Ecosystem: organisms interacting with each other and their environment',
        'Food web: connected food chains in an ecosystem',
        'Biodiversity: variety of living organisms in an area']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Chemistry': {
      'Particles and bonding': [
        'Atom: the smallest unit of an element that retains its properties',
        'Ion: a charged particle formed when electrons are gained or lost',
        'Covalent bond: a bond formed when atoms share electron pairs'],
      'Reactions and quantities': [
        'Reactant: a starting substance in a chemical reaction',
        'Product: a substance formed in a chemical reaction',
        'Concentration: amount of dissolved substance in a given volume']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Physics': {
      'Motion and forces': [
        'Velocity: speed in a specified direction',
        'Acceleration: change in velocity per unit time',
        'Resultant force: the single force with the same effect as all forces together'],
      'Electricity and energy': [
        'Current: rate of flow of electric charge',
        'Voltage: energy transferred per unit of electric charge',
        'Power: rate at which energy is transferred or work is done']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Computer Studies': {
      'Data and algorithms': [
        'Algorithm: a finite sequence of steps for solving a problem',
        'Variable: a named place in a program where a value can be stored',
        'Binary digit: a data unit with the value zero or one'],
      'Digital responsibility': [
        'Authentication: checking that a user is who they claim to be',
        'Backup: an extra copy of data kept for recovery',
        'Phishing: a deceptive attempt to obtain private information']
    },
    'Kenya CBC|Senior School (Grade 10–12)|History and Citizenship': {
      'History skills': [
        'Primary source: evidence created during the period being studied',
        'Secondary source: an account based on research or other sources',
        'Chronology: arranging events in the order they happened'],
      'Citizenship and governance': [
        'Constitution: the foundational law that sets out how a state is governed',
        'Devolution: transfer of some powers and resources to local governments',
        'Rule of law: the principle that everyone is subject to the law']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Geography': {
      'Physical geography': [
        'Weather: condition of the atmosphere at a particular time and place',
        'Climate: long-term pattern of weather in a place',
        'River basin: land area drained by a river and its tributaries'],
      'People and environment': [
        'Population density: number of people living per unit of area',
        'Urbanisation: growth in the share of people living in towns and cities',
        'Sustainable resource use: meeting needs while allowing resources to recover']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Business Studies': {
      'Enterprise and markets': [
        'Entrepreneurship: organising a venture and accepting its risks',
        'Demand: quantity of a good buyers are willing and able to purchase',
        'Supply: quantity of a good sellers are willing and able to offer'],
      'Business finance': [
        'Revenue: money earned from selling goods or services',
        'Fixed cost: a cost that does not change with output in the short term',
        'Profit: revenue remaining after costs are subtracted']
    },
    'Kenya CBC|Senior School (Grade 10–12)|Literature in English': {
      'Reading literature': [
        'Plot: the sequence of events in a story',
        'Setting: the time and place in which a text happens',
        'Theme: an important idea explored in a literary work'],
      'Poetry and drama': [
        'Speaker: the voice that speaks in a poem',
        'Stage direction: an instruction in a play about action or delivery',
        'Irony: a contrast between what is expected and what happens or is meant']
    }
  };
  const $ = id => document.getElementById(id);
  const box = document.createElement('div');
  $('subjectTitle').closest('section').querySelector('.section-head').after(box);

  function show() {
    const subject = $('subjectTitle').textContent.replace(/ notes$/, '');
    const topics = NOTES[`${$('curriculum').value}|${$('level').value}|${subject}`];
    if (!topics) {
      box.innerHTML = '<p class="muted-small">Ready-made notes for this subject are coming. You can type your own below.</p>';
      return;
    }
    box.replaceChildren(...Object.entries(topics).map(([name, lines]) => {
      const d = document.createElement('details');
      d.innerHTML = `<summary><strong>${name}</strong></summary><ul>${lines.map(l => `<li>${l}</li>`).join('')}</ul>`;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn-soft';
      b.textContent = 'Study as flashcards';
      b.onclick = () => {
        const old = $('notesInput').value.split('\n').filter(Boolean);
        $('notesInput').value = [...new Set([...lines, ...old])].join('\n');
        $('notesInput').dispatchEvent(new Event('input', { bubbles: true }));
        $('createQuizBtn').click();
        $('quizPanel').scrollIntoView({ behavior: 'smooth' });
      };
      d.append(b);
      return d;
    }));
  }
  new MutationObserver(show).observe($('subjectTitle'), { childList: true });
  show();
})();
