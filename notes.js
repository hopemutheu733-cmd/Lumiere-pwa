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
    },
    'Kenya 8-4-4 (KCSE)|Form 4|English': {
      'Language skills': [
        'Inference: a conclusion drawn from clues in a text',
        'Register: language choices suited to the audience and situation',
        'Cohesion: the way ideas connect clearly across a text'],
      'Writing and literature': [
        'Thesis statement: a sentence that states an essay main claim',
        'Characterisation: how a writer presents a character',
        'Theme: an important idea developed in a literary work']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Kiswahili': {
      'Sarufi na matumizi': [
        'Kirai: kundi la maneno lisilo na kiima na kiarifu kamili',
        'Kishazi: kundi la maneno lenye kiima na kiarifu',
        'Mofimu: kipashio kidogo cha lugha chenye maana'],
      'Fasihi na uandishi': [
        'Dhamira: wazo kuu linalojadiliwa katika kazi ya fasihi',
        'Tamathali ya semi: matumizi ya lugha kwa njia ya kisanaa',
        'Muhtasari: maelezo mafupi ya hoja kuu']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Mathematics': {
      'Algebra and calculus': [
        'Quadratic equation: an equation whose highest variable power is two',
        'Derivative: the rate at which a function changes',
        'Integration: a process used to find an accumulated quantity'],
      'Geometry and statistics': [
        'Vector: a quantity with both magnitude and direction',
        'Sine rule: relates each triangle side to the sine of its opposite angle',
        'Standard deviation: a measure of how spread out data values are']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Biology': {
      'Genetics and reproduction': [
        'Gene: a section of DNA associated with an inherited characteristic',
        'Allele: one version of a gene',
        'Fertilisation: fusion of male and female gametes'],
      'Ecology and evolution': [
        'Natural selection: individuals with useful inherited traits leave more offspring',
        'Food web: connected food chains in an ecosystem',
        'Population: organisms of one species living in an area']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Chemistry': {
      'Reactions and energy': [
        'Oxidation: loss of electrons or increase in oxidation state',
        'Reduction: gain of electrons or decrease in oxidation state',
        'Electrolysis: chemical change caused by an electric current'],
      'Organic chemistry': [
        'Hydrocarbon: a compound containing only hydrogen and carbon',
        'Ester: an organic compound often formed from an alcohol and an acid',
        'Polymer: a large molecule made from repeating smaller units']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Physics': {
      'Electricity and magnetism': [
        'Current: rate of flow of electric charge',
        'Electromagnetic induction: producing a voltage by changing a magnetic field',
        'Transformer: a device that changes alternating voltage'],
      'Waves and modern physics': [
        'Frequency: number of complete wave cycles each second',
        'Half-life: time taken for half the unstable nuclei in a sample to decay',
        'Photoelectric effect: electrons emitted when light shines on a suitable surface']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|History and Government': {
      'Historical inquiry': [
        'Primary source: evidence created during the period being studied',
        'Chronology: arrangement of events in the order they happened',
        'Cause and consequence: reasons for an event and its effects'],
      'Government and citizenship': [
        'Constitution: foundational law that sets out how a state is governed',
        'Devolution: transfer of some powers and resources to local governments',
        'Citizenship: membership of a state with rights and responsibilities']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Geography': {
      'Physical geography': [
        'Weathering: breakdown of rock at or near the Earth surface',
        'River basin: land area drained by a river and its tributaries',
        'Climate: long-term pattern of weather in a place'],
      'Human geography': [
        'Population density: number of people living per unit of area',
        'Urbanisation: growth in the share of people living in towns and cities',
        'Sustainable development: meeting present needs without harming future generations']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|CRE': {
      'Biblical studies': [
        'Parable: a short story used to teach a spiritual or moral lesson',
        'Covenant: a solemn agreement between God and people in the Bible',
        'Disciple: a person who follows and learns from a teacher'],
      'Christian ethics': [
        'Conscience: an inner sense used to judge right and wrong',
        'Stewardship: responsible care for resources and creation',
        'Reconciliation: restoring a relationship after conflict']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Business Studies': {
      'Markets and enterprise': [
        'Demand: quantity of a good buyers are willing and able to purchase',
        'Supply: quantity of a good sellers are willing and able to offer',
        'Entrepreneurship: organising a venture and accepting its risks'],
      'Business finance': [
        'Revenue: money earned from selling goods or services',
        'Working capital: funds available for day-to-day business operations',
        'Profit: revenue remaining after costs are subtracted']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Agriculture': {
      'Crop and soil management': [
        'Crop rotation: growing different crops on the same land in sequence',
        'Soil erosion: removal of topsoil by water, wind or other forces',
        'Mulching: covering soil to reduce moisture loss and erosion'],
      'Livestock and farm records': [
        'Biosecurity: practices that reduce the spread of disease on a farm',
        'Balanced ration: animal feed containing nutrients in suitable amounts',
        'Farm inventory: a record of items and resources held by a farm']
    },
    'Kenya 8-4-4 (KCSE)|Form 4|Computer Studies': {
      'Systems and data': [
        'Operating system: software that manages computer hardware and applications',
        'Database: an organised collection of related data',
        'Validation: checking that input data follows set rules'],
      'Programming and networks': [
        'Algorithm: a finite sequence of steps for solving a problem',
        'Iteration: repeating a set of instructions in a program',
        'Network protocol: rules that allow devices to communicate']
    },
    'GCSE|Years 10–11|English Language': {
      'Reading and analysis': [
        'Inference: a conclusion drawn from clues in a text',
        'Perspective: the viewpoint from which a text is presented',
        'Structural feature: a choice about how a text is organised'],
      'Writing': [
        'Rhetorical question: a question asked to make a point rather than get an answer',
        'Anecdote: a brief story used to illustrate an idea',
        'Paragraph cohesion: clear links between sentences and ideas']
    },
    'GCSE|Years 10–11|English Literature': {
      'Prose and drama': [
        'Motif: a repeated image or idea that develops meaning',
        'Conflict: a struggle between opposing forces in a text',
        'Stage direction: an instruction in a play about action or delivery'],
      'Poetry': [
        'Enjambment: continuation of a sentence beyond a line break',
        'Tone: the attitude conveyed by a speaker or writer',
        'Imagery: descriptive language that appeals to the senses']
    },
    'GCSE|Years 10–11|Mathematics': {
      'Number and algebra': [
        'HCF: the greatest whole number that divides given numbers exactly',
        'Quadratic: an expression or equation with a squared variable term',
        'Gradient: the change in y divided by the change in x'],
      'Geometry and probability': [
        'Congruent shapes: shapes with the same size and shape',
        'Pythagoras theorem: a² + b² = c² for a right-angled triangle',
        'Expected frequency: probability multiplied by the number of trials']
    },
    'GCSE|Years 10–11|Biology': {
      'Cells and organisms': [
        'Mitochondrion: cell structure where much aerobic respiration occurs',
        'Diffusion: net movement of particles from high to low concentration',
        'Enzyme: a biological catalyst that speeds up a reaction'],
      'Inheritance and ecology': [
        'Chromosome: a DNA structure carrying many genes',
        'Food chain: a model showing energy transfer between organisms',
        'Adaptation: an inherited feature that can help an organism survive']
    },
    'GCSE|Years 10–11|Chemistry': {
      'Atoms and bonding': [
        'Isotope: atoms of the same element with different neutron numbers',
        'Ionic bond: attraction between oppositely charged ions',
        'Covalent bond: a bond formed when atoms share electron pairs'],
      'Reactions and quantities': [
        'Catalyst: a substance that speeds a reaction without being used up',
        'Conservation of mass: total mass stays the same in a closed reaction',
        'Concentration: amount of dissolved substance in a given volume']
    },
    'GCSE|Years 10–11|Physics': {
      'Energy and forces': [
        'Kinetic energy: energy an object has because it is moving',
        'Power: rate at which energy is transferred or work is done',
        'Resultant force: the single force with the same effect as all forces together'],
      'Waves and electricity': [
        'Wavelength: distance between matching points on adjacent waves',
        'Current: rate of flow of electric charge',
        'Resistance: opposition to the flow of electric current']
    },
    'GCSE|Years 10–11|Combined Science': {
      'Biology': [
        'Cell: the basic unit of life',
        'Photosynthesis: plants use light energy to make glucose',
        'Gene: a section of DNA associated with an inherited characteristic'],
      'Chemistry and physics': [
        'Atom: the smallest unit of an element that retains its properties',
        'Chemical reaction: process in which substances change into products',
        'Energy transfer: movement of energy from one store or pathway to another']
    },
    'GCSE|Years 10–11|History': {
      'Historical thinking': [
        'Chronology: arrangement of events in the order they happened',
        'Causation: reasons why an event happened',
        'Consequence: an effect or result of an event'],
      'Using evidence': [
        'Primary source: evidence created during the period being studied',
        'Provenance: information about who made a source, when and why',
        'Corroboration: comparing sources to see where they agree or differ']
    },
    'GCSE|Years 10–11|Geography': {
      'Physical landscapes': [
        'Weathering: breakdown of rock at or near the Earth surface',
        'Erosion: wearing away and removal of material',
        'Longshore drift: movement of beach material along a coast by waves'],
      'People and places': [
        'Urbanisation: growth in the share of people living in towns and cities',
        'Development indicator: a measure used to compare quality of life',
        'Sustainability: meeting needs while protecting resources for the future']
    },
    'GCSE|Years 10–11|Computer Science': {
      'Computational thinking': [
        'Decomposition: breaking a problem into smaller parts',
        'Abstraction: focusing on important details and ignoring others',
        'Algorithm: a finite sequence of steps for solving a problem'],
      'Data and networks': [
        'Binary digit: a data unit with the value zero or one',
        'Packet: a small unit of data sent across a network',
        'Encryption: changing data so it cannot be read without a key']
    },
    'GCSE|Years 10–11|Business': {
      'Enterprise and marketing': [
        'Market research: collecting information about customers and competitors',
        'Target market: the group of customers a business aims to serve',
        'Marketing mix: product, price, place and promotion decisions'],
      'Finance': [
        'Revenue: money earned from selling goods or services',
        'Fixed cost: a cost that does not change with output in the short term',
        'Break-even: the point where total revenue equals total costs']
    },
    'GCSE|Years 10–11|French': {
      'Grammar': [
        'Infinitive: the basic form of a verb, such as parler',
        'Present tense: a verb form used for current actions or facts',
        'Perfect tense: a past tense commonly formed with avoir or être and a past participle'],
      'Communication': [
        'Opinion phrase: a phrase used to express a view, such as à mon avis',
        'Adjective agreement: matching an adjective to the noun in gender and number',
        'Connective: a word that links ideas, such as parce que']
    },
    'GCSE|Years 10–11|Religious Studies': {
      'Beliefs and sources': [
        'Sacred text: a writing regarded as holy by a religious community',
        'Worship: acts through which believers show devotion',
        'Interpretation: an explanation of what a text or teaching means'],
      'Ethics': [
        'Conscience: an inner sense used to judge right and wrong',
        'Sanctity of life: the belief that human life has special value',
        'Utilitarianism: an approach that judges actions by their consequences']
    },
    'A Level|Years 12–13|Mathematics': {
      'Pure mathematics': [
        'Differentiation: finding the rate of change of a function',
        'Integration: finding accumulated quantities or areas under curves',
        'Logarithm: the power to which a base must be raised to give a number'],
      'Statistics and mechanics': [
        'Normal distribution: a symmetric probability distribution shaped like a bell',
        'Conditional probability: probability of an event given another event occurred',
        'Momentum: mass multiplied by velocity']
    },
    'A Level|Years 12–13|Further Mathematics': {
      'Advanced algebra': [
        'Complex number: a number with real and imaginary parts',
        'Matrix: a rectangular array of numbers used in calculations',
        'Proof by induction: proof that establishes a base case and a general step'],
      'Further calculus': [
        'Maclaurin series: a function expansion about zero',
        'Eigenvalue: a scalar that scales a vector under a matrix transformation',
        'Differential equation: an equation involving a function and its derivatives']
    },
    'A Level|Years 12–13|Biology': {
      'Molecules and cells': [
        'Transcription: making an RNA copy of a DNA sequence',
        'Translation: using an RNA sequence to assemble a protein',
        'Homeostasis: keeping internal conditions within suitable limits'],
      'Inheritance and ecosystems': [
        'Allele frequency: proportion of a particular allele in a population',
        'Selection pressure: an environmental factor affecting survival and reproduction',
        'Succession: gradual change in the species of a community over time']
    },
    'A Level|Years 12–13|Chemistry': {
      'Equilibria and rates': [
        'Dynamic equilibrium: forward and reverse reactions occur at equal rates',
        'Rate of reaction: change in concentration per unit time',
        'Activation energy: minimum energy needed for a reaction to occur'],
      'Organic and redox chemistry': [
        'Nucleophile: an electron-pair donor',
        'Electrophile: an electron-pair acceptor',
        'Oxidation state: a number used to track electron transfer in compounds']
    },
    'A Level|Years 12–13|Physics': {
      'Fields and motion': [
        'Gravitational field strength: force per unit mass',
        'Electric potential: energy transferred per unit charge',
        'Simple harmonic motion: oscillation where acceleration is proportional to displacement'],
      'Quantum and nuclear physics': [
        'Photon: a packet of electromagnetic energy',
        'De Broglie wavelength: wavelength associated with a moving particle',
        'Binding energy: energy needed to separate a nucleus into its nucleons']
    },
    'A Level|Years 12–13|Computer Science': {
      'Algorithms and data': [
        'Big O notation: describes how an algorithm scales as input grows',
        'Recursion: solving a problem by applying a function to smaller cases',
        'Abstract data type: a data model defined by its operations'],
      'Systems': [
        'Concurrency: multiple tasks make progress during overlapping periods',
        'Cache: small fast storage holding frequently used data',
        'Relational database: data organised into tables linked by keys']
    },
    'A Level|Years 12–13|Economics': {
      'Markets and macroeconomics': [
        'Price elasticity of demand: responsiveness of quantity demanded to price',
        'Inflation: sustained rise in the general price level',
        'Opportunity cost: value of the next best alternative given up'],
      'Market failure': [
        'Externality: cost or benefit affecting someone outside a transaction',
        'Public good: a good that is non-rival and difficult to exclude people from',
        'Progressive tax: a tax whose rate rises as taxable income rises']
    },
    'A Level|Years 12–13|Business': {
      'Strategy and operations': [
        'Competitive advantage: feature that helps a business outperform rivals',
        'Economies of scale: lower average costs as output increases',
        'Capacity utilisation: actual output as a proportion of maximum output'],
      'Finance and people': [
        'Cash flow forecast: estimate of money entering and leaving a business',
        'Working capital: current assets minus current liabilities',
        'Stakeholder: person or group affected by an organisation']
    },
    'A Level|Years 12–13|History': {
      'Historical argument': [
        'Historical interpretation: an explanation of the past based on evidence',
        'Context: circumstances that help explain an event or source',
        'Continuity and change: what stayed similar and what altered over time'],
      'Evidence and debate': [
        'Historiography: the study of how history has been written and interpreted',
        'Reliability: how far a source can be trusted for a particular purpose',
        'Significance: the importance of an event and its lasting effects']
    },
    'A Level|Years 12–13|Geography': {
      'Physical systems': [
        'Carbon cycle: movement of carbon between stores and the atmosphere',
        'Hazard risk: likelihood and potential impact of a hazardous event',
        'Feedback: a process that can amplify or reduce a system change'],
      'Human systems': [
        'Globalisation: growing connections between places and economies',
        'Inequality: uneven access to resources, opportunities or outcomes',
        'Resilience: ability to prepare for, respond to and recover from change']
    },
    'A Level|Years 12–13|Psychology': {
      'Research methods': [
        'Operationalisation: defining how a variable will be measured',
        'Validity: whether a method measures what it intends to measure',
        'Sampling bias: a sample that does not fairly represent its target population'],
      'Core concepts': [
        'Working memory: short-term system for holding and using information',
        'Social influence: ways other people affect thoughts or behaviour',
        'Attachment: an emotional bond between people']
    },
    'A Level|Years 12–13|English Literature': {
      'Literary analysis': [
        'Narrative voice: the voice or perspective telling a story',
        'Form: the type or structure of a literary work',
        'Allusion: an indirect reference to another text, event or idea'],
      'Critical interpretation': [
        'Close reading: careful analysis of language and structure',
        'Ambiguity: more than one possible meaning',
        'Context: historical or social circumstances that inform a text']
    },
    'IB Diploma|DP1–DP2|Language and Literature': {
      'Textual analysis': [
        'Authorial choice: a deliberate decision about language, form or structure',
        'Audience: the people a text is intended to reach',
        'Context: circumstances that shape how a text is produced and understood'],
      'Interpretation': [
        'Global issue: an issue significant across communities and borders',
        'Intertextuality: connections between one text and another',
        'Thesis: a central interpretation supported by evidence']
    },
    'IB Diploma|DP1–DP2|Language Acquisition': {
      'Language learning': [
        'Register: language choices suited to a situation and audience',
        'Idiomatic expression: a phrase whose meaning is not literal',
        'Code-switching: changing between languages or language varieties'],
      'Communication': [
        'Receptive skill: understanding spoken or written language',
        'Productive skill: communicating through speaking or writing',
        'Cultural context: shared practices and meanings that shape communication']
    },
    'IB Diploma|DP1–DP2|Individuals and Societies': {
      'Evidence and perspectives': [
        'Primary source: evidence created during the period being studied',
        'Perspective: a viewpoint shaped by experience or position',
        'Bias: a tendency that can influence how information is presented'],
      'Systems and change': [
        'Power: ability to influence decisions or outcomes',
        'Sustainability: meeting needs while protecting resources for the future',
        'Development indicator: a measure used to compare quality of life']
    },
    'IB Diploma|DP1–DP2|Sciences': {
      'Inquiry and evidence': [
        'Independent variable: factor deliberately changed in an investigation',
        'Dependent variable: factor measured in response to a change',
        'Uncertainty: estimated range within which a measurement may lie'],
      'Scientific models': [
        'Hypothesis: a testable proposed explanation',
        'Control variable: factor kept the same for a fair comparison',
        'Correlation: a relationship between variables that does not alone prove causation']
    },
    'IB Diploma|DP1–DP2|Mathematics': {
      'Functions and calculus': [
        'Function: a rule that assigns each input exactly one output',
        'Derivative: instantaneous rate of change of a function',
        'Integral: a mathematical measure of accumulated change'],
      'Statistics and probability': [
        'Random variable: a variable whose value depends on a chance outcome',
        'Correlation coefficient: a measure of the direction and strength of a linear relationship',
        'Expected value: probability-weighted average outcome']
    },
    'IB Diploma|DP1–DP2|The Arts': {
      'Making and meaning': [
        'Composition: arrangement of elements in an artwork or performance',
        'Intention: the idea or effect an artist aims to communicate',
        'Audience response: ways viewers or listeners interpret a work'],
      'Reflection': [
        'Technique: a method used to create or perform a work',
        'Evaluation: reasoned judgement using evidence and criteria',
        'Portfolio: selected work showing process, development and outcomes']
    },
    'IB Diploma|DP1–DP2|Theory of Knowledge': {
      'Knowledge questions': [
        'Knowledge question: an open question about how knowledge is created or justified',
        'Claim: a statement presented as true',
        'Counterclaim: an alternative position that challenges a claim'],
      'Ways of knowing': [
        'Evidence: information used to support or challenge a claim',
        'Perspective: a viewpoint shaped by background or context',
        'Justification: reasons or evidence offered for accepting a claim']
    },
    'IB Diploma|DP1–DP2|Extended Essay': {
      'Research planning': [
        'Research question: focused question that guides an investigation',
        'Scope: boundaries that keep a research project manageable',
        'Primary research: information gathered directly by the researcher'],
      'Academic practice': [
        'Citation: reference identifying the source of an idea or quotation',
        'Paraphrase: restating an idea in new words while citing its source',
        'Evaluation: judging the strengths and limits of evidence']
    }
  };
  const gcseSubjects = [
    'English Language', 'English Literature', 'Mathematics', 'Biology', 'Chemistry',
    'Physics', 'Combined Science', 'History', 'Geography', 'Computer Science',
    'Business', 'French', 'Religious Studies'
  ];
  for (const curriculum of ['GCSE', 'Cambridge IGCSE']) {
    for (const subject of gcseSubjects) {
      NOTES[`${curriculum}|Years 10–11|${subject}`] = NOTES[`GCSE|Years 10–11|${subject}`];
    }
  }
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
