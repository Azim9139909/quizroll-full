/*
  QuizRoll question bank.
  Each question: { q: "question", a: ["CORRECT answer", "wrong", "wrong", "wrong"] }
  The first answer is always the correct one — the quiz shuffles them before showing.
  Levels: "junior" = grades 1–6, "senior" = grades 7–11, "all" = every grade.
*/

const SUBJECTS = {
    math: {
        name: "Mathematics", emoji: "➗",
        sets: {
            junior: [
                { q: "What is 7 × 8?", a: ["56", "54", "64", "48"] },
                { q: "What is 45 + 37?", a: ["82", "72", "83", "92"] },
                { q: "What is 100 − 58?", a: ["42", "52", "48", "32"] },
                { q: "What is 81 ÷ 9?", a: ["9", "8", "7", "11"] },
                { q: "What is half of 50?", a: ["25", "20", "30", "100"] },
                { q: "How many minutes are in one hour?", a: ["60", "100", "30", "24"] },
                { q: "How many sides does a square have?", a: ["4", "3", "5", "6"] },
                { q: "What is 3 × (2 + 4)?", a: ["18", "10", "12", "24"] },
                { q: "Which fraction is equal to 0.5?", a: ["1/2", "1/5", "5/1", "1/4"] },
                { q: "A square has sides of 5 cm. What is its perimeter?", a: ["20 cm", "25 cm", "10 cm", "15 cm"] }
            ]
        }
    },
    algebra: {
        name: "Algebra", emoji: "✖️",
        sets: {
            senior: [
                { q: "Solve: 2x + 3 = 11", a: ["x = 4", "x = 7", "x = 3", "x = 5"] },
                { q: "Solve: 5x − 5 = 20", a: ["x = 5", "x = 3", "x = 4", "x = 25"] },
                { q: "What are the solutions of x² = 49?", a: ["7 and −7", "Only 7", "49", "24.5"] },
                { q: "What is 2⁵?", a: ["32", "10", "25", "16"] },
                { q: "What is √144?", a: ["12", "14", "72", "11"] },
                { q: "What is the slope of y = 3x + 2?", a: ["3", "2", "5", "1"] },
                { q: "Factor: x² − 9", a: ["(x − 3)(x + 3)", "(x − 9)(x + 1)", "(x − 3)²", "(x + 9)(x − 1)"] },
                { q: "If a = −4, what is 3a?", a: ["−12", "12", "−1", "7"] },
                { q: "Solve: 2x > 8", a: ["x > 4", "x < 4", "x > 16", "x > 6"] },
                { q: "Which is equal to (a + b)²?", a: ["a² + 2ab + b²", "a² + b²", "a² − 2ab + b²", "2a + 2b"] }
            ]
        }
    },
    geometry: {
        name: "Geometry", emoji: "📐",
        sets: {
            senior: [
                { q: "What is the sum of the angles in a triangle?", a: ["180°", "90°", "360°", "270°"] },
                { q: "How many degrees is a right angle?", a: ["90°", "180°", "45°", "60°"] },
                { q: "A right triangle has legs 3 and 4. How long is the hypotenuse?", a: ["5", "7", "6", "12"] },
                { q: "What is the area of a 5 × 4 rectangle?", a: ["20", "18", "9", "40"] },
                { q: "Which formula gives the circumference of a circle?", a: ["2πr", "πr²", "πd²", "2r"] },
                { q: "What is a polygon with 6 sides called?", a: ["Hexagon", "Pentagon", "Octagon", "Heptagon"] },
                { q: "A triangle has base 10 and height 6. What is its area?", a: ["30", "60", "16", "36"] },
                { q: "The diameter of a circle is equal to…", a: ["2 × radius", "π × radius", "radius ÷ 2", "radius²"] },
                { q: "What is the sum of the angles in a quadrilateral?", a: ["360°", "180°", "540°", "270°"] },
                { q: "What are lines called that never meet?", a: ["Parallel", "Perpendicular", "Crossing", "Diagonal"] }
            ]
        }
    },
    physics: {
        name: "Physics", emoji: "⚛️",
        sets: {
            senior: [
                { q: "What is the unit of force?", a: ["Newton", "Joule", "Watt", "Pascal"] },
                { q: "What is the unit of energy?", a: ["Joule", "Newton", "Volt", "Ampere"] },
                { q: "What is the unit of power?", a: ["Watt", "Joule", "Ohm", "Hertz"] },
                { q: "What is the unit of electrical resistance?", a: ["Ohm", "Volt", "Watt", "Ampere"] },
                { q: "Ohm's law says that…", a: ["U = I × R", "F = m × a", "E = m × c²", "P = U ÷ I"] },
                { q: "About how fast does light travel?", a: ["300,000 km/s", "300 km/s", "3,000 km/s", "30 km/s"] },
                { q: "Free fall acceleration on Earth is about…", a: ["9.8 m/s²", "1 m/s²", "98 m/s²", "0.98 m/s²"] },
                { q: "Sound cannot travel through…", a: ["A vacuum", "Water", "Air", "Steel"] },
                { q: "At what temperature does water boil at sea level?", a: ["100 °C", "90 °C", "0 °C", "120 °C"] },
                { q: "Newton's first law is also called the law of…", a: ["Inertia", "Gravity", "Energy", "Motion of planets"] }
            ]
        }
    },
    chemistry: {
        name: "Chemistry", emoji: "🧪",
        sets: {
            senior: [
                { q: "What is the chemical formula of water?", a: ["H₂O", "CO₂", "O₂", "H₂O₂"] },
                { q: "What is the chemical symbol for oxygen?", a: ["O", "Ox", "Og", "Os"] },
                { q: "What is the chemical symbol for iron?", a: ["Fe", "Ir", "In", "F"] },
                { q: "What is the chemical symbol for gold?", a: ["Au", "Ag", "Go", "Gd"] },
                { q: "Table salt is…", a: ["NaCl", "KCl", "NaOH", "HCl"] },
                { q: "A pH of 7 means the solution is…", a: ["Neutral", "Acidic", "Basic", "Radioactive"] },
                { q: "Which of these is a noble gas?", a: ["Helium", "Oxygen", "Nitrogen", "Hydrogen"] },
                { q: "What charge does a proton have?", a: ["Positive", "Negative", "No charge", "It changes"] },
                { q: "Who created the periodic table?", a: ["Dmitri Mendeleev", "Isaac Newton", "Marie Curie", "Albert Einstein"] },
                { q: "Which gas do plants take in for photosynthesis?", a: ["Carbon dioxide", "Oxygen", "Nitrogen", "Helium"] }
            ]
        }
    },
    biology: {
        name: "Biology", emoji: "🧬",
        sets: {
            senior: [
                { q: "Which part of the cell makes most of its energy?", a: ["Mitochondria", "Nucleus", "Ribosome", "Cell wall"] },
                { q: "Where does photosynthesis happen?", a: ["Chloroplasts", "Mitochondria", "Nucleus", "Vacuole"] },
                { q: "How many chambers does the human heart have?", a: ["4", "2", "3", "6"] },
                { q: "What is the largest organ of the human body?", a: ["Skin", "Liver", "Brain", "Lungs"] },
                { q: "Which blood cells carry oxygen?", a: ["Red blood cells", "White blood cells", "Platelets", "Nerve cells"] },
                { q: "How many chromosomes does a human body cell have?", a: ["46", "23", "48", "44"] },
                { q: "How many bones does an adult human have?", a: ["206", "106", "306", "186"] },
                { q: "What does DNA store?", a: ["Genetic information", "Oxygen", "Energy only", "Water"] },
                { q: "A whale is a…", a: ["Mammal", "Fish", "Amphibian", "Reptile"] },
                { q: "Which organ cleans the blood and makes urine?", a: ["Kidneys", "Heart", "Stomach", "Lungs"] }
            ]
        }
    },
    "natural-science": {
        name: "Natural Science", emoji: "🌱",
        sets: {
            junior: [
                { q: "At what temperature does water freeze?", a: ["0 °C", "10 °C", "100 °C", "−10 °C"] },
                { q: "What does the Earth go around?", a: ["The Sun", "The Moon", "Mars", "Nothing"] },
                { q: "Which planet is closest to the Sun?", a: ["Mercury", "Venus", "Earth", "Mars"] },
                { q: "Which is the largest planet?", a: ["Jupiter", "Saturn", "Earth", "Neptune"] },
                { q: "What do plants need to make food?", a: ["Sunlight", "Darkness", "Sand", "Salt"] },
                { q: "Water, ice and steam are three…", a: ["States of matter", "Kinds of rocks", "Planets", "Plants"] },
                { q: "Animals that eat only plants are called…", a: ["Herbivores", "Carnivores", "Omnivores", "Predators"] },
                { q: "What goes around the Earth?", a: ["The Moon", "The Sun", "Mars", "Venus"] },
                { q: "A magnet attracts…", a: ["Iron", "Wood", "Plastic", "Glass"] },
                { q: "Which gas do people breathe in to live?", a: ["Oxygen", "Carbon dioxide", "Helium", "Smoke"] }
            ]
        }
    },
    geography: {
        name: "Geography", emoji: "🌍",
        sets: {
            junior: [
                { q: "Which is the largest ocean?", a: ["Pacific", "Atlantic", "Indian", "Arctic"] },
                { q: "How many continents are there?", a: ["7", "5", "6", "8"] },
                { q: "What is the capital of Kazakhstan?", a: ["Astana", "Almaty", "Shymkent", "Karaganda"] },
                { q: "Which is the highest mountain in the world?", a: ["Everest", "Khan Tengri", "Kilimanjaro", "Elbrus"] },
                { q: "Which is the largest hot desert?", a: ["Sahara", "Gobi", "Kalahari", "Kyzylkum"] },
                { q: "The imaginary line around the middle of the Earth is the…", a: ["Equator", "Meridian", "Horizon", "Pole"] },
                { q: "A compass needle points to the…", a: ["North", "South", "East", "West"] },
                { q: "On which continent is Egypt?", a: ["Africa", "Asia", "Europe", "South America"] },
                { q: "What is a map of the whole Earth on a ball called?", a: ["Globe", "Atlas", "Compass", "Telescope"] },
                { q: "On which continent is Kazakhstan?", a: ["Asia (and a bit of Europe)", "Africa", "South America", "Australia"] }
            ],
            senior: [
                { q: "What is the largest lake in the world?", a: ["Caspian Sea", "Lake Balkhash", "Lake Baikal", "Lake Superior"] },
                { q: "What is the capital of Australia?", a: ["Canberra", "Sydney", "Melbourne", "Perth"] },
                { q: "Which is the largest country by area?", a: ["Russia", "Canada", "China", "Kazakhstan"] },
                { q: "Kazakhstan is the world's largest…", a: ["Landlocked country", "Island country", "Desert country", "Coastal country"] },
                { q: "What is the largest city in Kazakhstan?", a: ["Almaty", "Astana", "Shymkent", "Aktobe"] },
                { q: "Where is the deepest point in the ocean?", a: ["Mariana Trench", "Caspian Sea", "Red Sea", "Bermuda Triangle"] },
                { q: "In which country is most of the Amazon rainforest?", a: ["Brazil", "Peru", "Colombia", "Argentina"] },
                { q: "Lines that run east–west on a map show…", a: ["Latitude", "Longitude", "Time zones", "Altitude"] },
                { q: "Large moving pieces of the Earth's crust are called…", a: ["Tectonic plates", "Continents", "Volcanoes", "Glaciers"] },
                { q: "Which lake is half fresh water and half salty?", a: ["Lake Balkhash", "Lake Baikal", "Caspian Sea", "Lake Victoria"] }
            ]
        }
    },
    history: {
        name: "History", emoji: "🏛️",
        sets: {
            junior: [
                { q: "In which country were the great pyramids built?", a: ["Egypt", "Greece", "China", "Italy"] },
                { q: "Where did the first Olympic Games take place?", a: ["Ancient Greece", "Ancient Rome", "Egypt", "China"] },
                { q: "Which country built the Great Wall?", a: ["China", "Japan", "India", "Mongolia"] },
                { q: "In which city is the Colosseum?", a: ["Rome", "Athens", "Cairo", "Paris"] },
                { q: "Which ancient people wrote on papyrus?", a: ["Egyptians", "Vikings", "Aztecs", "Celts"] },
                { q: "The Silk Road connected China with…", a: ["Europe", "America", "Australia", "Antarctica"] },
                { q: "Alexander the Great came from…", a: ["Macedonia", "Egypt", "Persia", "Rome"] },
                { q: "Who were the legendary founders of Rome?", a: ["Romulus and Remus", "Caesar and Brutus", "Zeus and Hera", "Ra and Osiris"] },
                { q: "Cuneiform is an ancient type of…", a: ["Writing", "Weapon", "Building", "Food"] },
                { q: "Julius Caesar was a leader of…", a: ["Rome", "Greece", "Egypt", "China"] }
            ],
            senior: [
                { q: "In which year did World War II end?", a: ["1945", "1939", "1918", "1950"] },
                { q: "In which year did World War I begin?", a: ["1914", "1918", "1905", "1939"] },
                { q: "In which year did Columbus reach America?", a: ["1492", "1592", "1392", "1500"] },
                { q: "In which year did the French Revolution begin?", a: ["1789", "1812", "1689", "1848"] },
                { q: "Who was the first person in space?", a: ["Yuri Gagarin", "Neil Armstrong", "Valentina Tereshkova", "Alexei Leonov"] },
                { q: "Who was the first person to walk on the Moon?", a: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"] },
                { q: "In which year did the Berlin Wall fall?", a: ["1989", "1991", "1961", "1975"] },
                { q: "In which year did the USSR break up?", a: ["1991", "1989", "1985", "1993"] },
                { q: "Who invented the printing press in Europe?", a: ["Johannes Gutenberg", "Leonardo da Vinci", "Galileo Galilei", "Martin Luther"] },
                { q: "In which country did the Renaissance begin?", a: ["Italy", "France", "England", "Spain"] }
            ]
        }
    },
    "kz-history": {
        name: "History of Kazakhstan", emoji: "🏔️",
        sets: {
            all: [
                { q: "When did Kazakhstan become independent?", a: ["16 December 1991", "25 October 1990", "1 January 1992", "30 August 1995"] },
                { q: "In which year was the Kazakh Khanate founded?", a: ["1465", "1220", "1731", "1917"] },
                { q: "Who founded the Kazakh Khanate?", a: ["Kerey and Zhanibek", "Abylai and Kenesary", "Tole bi and Kazybek bi", "Genghis Khan"] },
                { q: "Where was the 'Golden Man' found?", a: ["Issyk burial mound", "Turkestan", "Otrar", "Baikonur"] },
                { q: "The mausoleum of Khoja Ahmed Yasawi is in…", a: ["Turkestan", "Almaty", "Taraz", "Astana"] },
                { q: "Which ancient city on the Silk Road was destroyed in 1219–1220?", a: ["Otrar", "Astana", "Pavlodar", "Aktau"] },
                { q: "Tole bi, Kazybek bi and Aiteke bi were famous…", a: ["Judges and speakers", "Khans", "Poets", "Warriors only"] },
                { q: "When was the tenge introduced?", a: ["1993", "1991", "1998", "2001"] },
                { q: "Which great Kazakh poet wrote the 'Words of Edification'?", a: ["Abai Kunanbayev", "Magzhan Zhumabayev", "Mukhtar Auezov", "Ybyrai Altynsarin"] },
                { q: "From which cosmodrome did Gagarin fly into space?", a: ["Baikonur", "Plesetsk", "Cape Canaveral", "Vostochny"] }
            ]
        }
    },
    literature: {
        name: "Literature", emoji: "📚",
        sets: {
            all: [
                { q: "Who wrote 'Romeo and Juliet'?", a: ["William Shakespeare", "Charles Dickens", "Mark Twain", "Leo Tolstoy"] },
                { q: "Who wrote 'War and Peace'?", a: ["Leo Tolstoy", "Fyodor Dostoevsky", "Alexander Pushkin", "Anton Chekhov"] },
                { q: "Who wrote 'Crime and Punishment'?", a: ["Fyodor Dostoevsky", "Leo Tolstoy", "Nikolai Gogol", "Ivan Turgenev"] },
                { q: "Who wrote the 'Harry Potter' books?", a: ["J. K. Rowling", "J. R. R. Tolkien", "Roald Dahl", "C. S. Lewis"] },
                { q: "Who wrote the novel 'The Path of Abai'?", a: ["Mukhtar Auezov", "Abai Kunanbayev", "Olzhas Suleimenov", "Ilyas Yesenberlin"] },
                { q: "Who wrote 'Don Quixote'?", a: ["Miguel de Cervantes", "Victor Hugo", "Dante Alighieri", "Homer"] },
                { q: "Who wrote 'Ruslan and Lyudmila'?", a: ["Alexander Pushkin", "Mikhail Lermontov", "Leo Tolstoy", "Ivan Krylov"] },
                { q: "How many lines does a sonnet have?", a: ["14", "10", "12", "16"] },
                { q: "'Life is a journey' is an example of a…", a: ["Metaphor", "Rhyme", "Question", "Title"] },
                { q: "The main character of a story is called the…", a: ["Protagonist", "Narrator", "Author", "Editor"] }
            ]
        }
    },
    english: {
        name: "English", emoji: "🔤",
        sets: {
            junior: [
                { q: "What is the plural of 'child'?", a: ["Children", "Childs", "Childes", "Childrens"] },
                { q: "I ___ a student.", a: ["am", "is", "are", "be"] },
                { q: "What is the opposite of 'hot'?", a: ["Cold", "Warm", "Big", "Fast"] },
                { q: "What is the past form of 'go'?", a: ["Went", "Goed", "Gone", "Goes"] },
                { q: "Which animal says 'moo'?", a: ["Cow", "Dog", "Cat", "Sheep"] },
                { q: "What colour do you get by mixing blue and yellow?", a: ["Green", "Purple", "Orange", "Pink"] },
                { q: "She ___ two cats.", a: ["has", "have", "is", "are"] },
                { q: "Which word is a fruit?", a: ["Apple", "Chair", "Pencil", "Shoe"] },
                { q: "How do you say 'спасибо' in English?", a: ["Thank you", "Hello", "Please", "Sorry"] },
                { q: "What is the plural of 'mouse'?", a: ["Mice", "Mouses", "Mices", "Mouse"] }
            ],
            senior: [
                { q: "If I ___ rich, I would travel the world.", a: ["were", "am", "will be", "be"] },
                { q: "She has ___ in Almaty since 2020.", a: ["lived", "live", "living", "lives"] },
                { q: "What is the past participle of 'write'?", a: ["Written", "Wrote", "Writed", "Writing"] },
                { q: "Which sentence is in the passive voice?", a: ["The cake was eaten.", "She ate the cake.", "They eat cake.", "We will eat cake."] },
                { q: "Which word is a synonym of 'huge'?", a: ["Enormous", "Tiny", "Quick", "Quiet"] },
                { q: "'Give up' means…", a: ["Stop trying", "Give a present", "Stand up", "Look for"] },
                { q: "Choose the correct article: ___ hour", a: ["an", "a", "the a", "—"] },
                { q: "What is the comparative of 'good'?", a: ["Better", "Gooder", "More good", "Best"] },
                { q: "By the time we arrived, the film ___.", a: ["had started", "starts", "has start", "start"] },
                { q: "Which word is an adverb?", a: ["Quickly", "Quick", "Quickness", "Quicker"] }
            ]
        }
    },
    russian: {
        name: "Russian", emoji: "📖",
        sets: {
            all: [
                { q: "How many letters are in the Russian alphabet?", a: ["33", "26", "42", "30"] },
                { q: "How many grammatical cases does Russian have?", a: ["6", "4", "3", "8"] },
                { q: "How many genders do Russian nouns have?", a: ["3", "2", "1", "4"] },
                { q: "What does 'привет' mean?", a: ["Hi", "Bye", "Thanks", "Sorry"] },
                { q: "What does 'кошка' mean?", a: ["Cat", "Dog", "Cow", "Bird"] },
                { q: "What is the opposite of 'большой'?", a: ["Маленький", "Высокий", "Новый", "Хороший"] },
                { q: "What is the plural of 'друг'?", a: ["Друзья", "Други", "Друзи", "Друга"] },
                { q: "Which gender is the word 'окно'?", a: ["Neuter", "Masculine", "Feminine", "None"] },
                { q: "What does 'спасибо' mean?", a: ["Thank you", "Please", "Hello", "Goodbye"] },
                { q: "Which part of speech is 'бежать'?", a: ["Verb", "Noun", "Adjective", "Adverb"] }
            ]
        }
    },
    kazakh: {
        name: "Kazakh", emoji: "🦅",
        sets: {
            all: [
                { q: "How many letters are in the Kazakh Cyrillic alphabet?", a: ["42", "33", "26", "38"] },
                { q: "What does 'Рахмет' mean?", a: ["Thank you", "Hello", "Goodbye", "Please"] },
                { q: "What does 'Сәлеметсіз бе' mean?", a: ["Hello (polite)", "Goodbye", "Sorry", "Good night"] },
                { q: "What does 'Сау болыңыз' mean?", a: ["Goodbye", "Hello", "Thank you", "Welcome"] },
                { q: "What does 'Иә' mean?", a: ["Yes", "No", "Maybe", "Hi"] },
                { q: "What is 'үш' as a number?", a: ["3", "1", "2", "5"] },
                { q: "What does 'ана' mean?", a: ["Mother", "Father", "Sister", "Grandma"] },
                { q: "What does 'су' mean?", a: ["Water", "Bread", "Milk", "Tea"] },
                { q: "What does 'мектеп' mean?", a: ["School", "Book", "Teacher", "Lesson"] },
                { q: "What does 'кітап' mean?", a: ["Book", "Pen", "Desk", "Bag"] }
            ]
        }
    },
    cs: {
        name: "Computer Science", emoji: "💻",
        sets: {
            junior: [
                { q: "Which of these is an input device?", a: ["Keyboard", "Monitor", "Printer", "Speakers"] },
                { q: "Which of these is an output device?", a: ["Monitor", "Mouse", "Keyboard", "Microphone"] },
                { q: "What do we call a program for browsing websites?", a: ["Browser", "Folder", "Printer", "Calculator"] },
                { q: "Which key deletes the letter before the cursor?", a: ["Backspace", "Shift", "Enter", "Tab"] },
                { q: "A step-by-step plan to solve a task is an…", a: ["Algorithm", "Animal", "Antivirus", "Address"] },
                { q: "Where should you keep your passwords?", a: ["Secret, only for you", "In your profile name", "On a sticker on the screen", "Shared with friends"] },
                { q: "What does 'Ctrl + C' usually do?", a: ["Copy", "Close", "Cut", "Cancel"] },
                { q: "What does 'Ctrl + V' usually do?", a: ["Paste", "Save", "Undo", "Print"] },
                { q: "Which of these stores files on a computer?", a: ["Folder", "Mouse", "Speaker", "Cable"] },
                { q: "What do you need to send an email?", a: ["An email address", "A printer", "A stamp", "A scanner"] }
            ],
            senior: [
                { q: "How many bits are in one byte?", a: ["8", "4", "10", "16"] },
                { q: "Which part of the computer does the calculations?", a: ["CPU", "RAM", "SSD", "Monitor"] },
                { q: "What is 1010 in binary as a decimal number?", a: ["10", "8", "12", "1010"] },
                { q: "Which language describes the structure of a web page?", a: ["HTML", "CSS", "Python", "SQL"] },
                { q: "Which language styles a web page?", a: ["CSS", "HTML", "Java", "C++"] },
                { q: "Which file extension is used for Python?", a: [".py", ".js", ".html", ".exe"] },
                { q: "Who invented the World Wide Web?", a: ["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Alan Turing"] },
                { q: "RAM is…", a: ["Temporary working memory", "Permanent storage", "A type of screen", "An input device"] },
                { q: "In CSS, which property makes a flex container?", a: ["display: flex", "position: flex", "flex: block", "float: flex"] },
                { q: "What does 'URL' stand for?", a: ["Uniform Resource Locator", "Universal Run Link", "User Real Login", "United Router Line"] }
            ]
        }
    },
    art: {
        name: "Art", emoji: "🎨",
        sets: {
            all: [
                { q: "Which are the three primary colours (classic painting)?", a: ["Red, yellow, blue", "Red, green, blue", "Green, orange, purple", "Black, white, grey"] },
                { q: "Who painted the 'Mona Lisa'?", a: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Picasso"] },
                { q: "Who painted 'The Starry Night'?", a: ["Vincent van Gogh", "Claude Monet", "Salvador Dalí", "Rembrandt"] },
                { q: "Which colour do you get by mixing red and yellow?", a: ["Orange", "Green", "Purple", "Brown"] },
                { q: "Which of these is a warm colour?", a: ["Orange", "Blue", "Green", "Purple"] },
                { q: "A sculpture is a work of art that is…", a: ["Three-dimensional", "Only a drawing", "Only a photo", "Only a song"] },
                { q: "Pablo Picasso is known for which style?", a: ["Cubism", "Impressionism", "Pop art", "Realism"] },
                { q: "Which colour is opposite red on the colour wheel?", a: ["Green", "Blue", "Yellow", "Orange"] },
                { q: "The State Museum of Arts in Almaty is named after…", a: ["Abylkhan Kasteyev", "Abai Kunanbayev", "Kurmangazy", "Al-Farabi"] },
                { q: "A picture of a person's face is called a…", a: ["Portrait", "Landscape", "Still life", "Sketchbook"] }
            ]
        }
    },
    music: {
        name: "Music", emoji: "🎵",
        sets: {
            all: [
                { q: "How many strings does a traditional dombra have?", a: ["2", "3", "4", "6"] },
                { q: "Which Kazakh composer wrote the kui 'Adai'?", a: ["Kurmangazy", "Abai", "Dina Nurpeisova", "Tattimbet"] },
                { q: "The kobyz is played with a…", a: ["Bow", "Drumstick", "Mouth", "Hammer"] },
                { q: "How many different notes are in a basic scale (do–si)?", a: ["7", "5", "8", "12"] },
                { q: "'Forte' means play…", a: ["Loudly", "Quietly", "Fast", "Slowly"] },
                { q: "'Piano' as a music word means play…", a: ["Quietly", "Loudly", "Fast", "On a piano"] },
                { q: "How many keys does a standard piano have?", a: ["88", "64", "76", "100"] },
                { q: "Which composer kept writing music after he went deaf?", a: ["Beethoven", "Mozart", "Bach", "Chopin"] },
                { q: "The speed of a piece of music is called…", a: ["Tempo", "Pitch", "Rhythm", "Volume"] },
                { q: "Which clef is most used for high notes?", a: ["Treble clef", "Bass clef", "Alto clef", "Tenor clef"] }
            ]
        }
    },
    pe: {
        name: "Physical Education", emoji: "⚽",
        sets: {
            all: [
                { q: "How many players does a football team have on the field?", a: ["11", "10", "9", "7"] },
                { q: "How many players does a volleyball team have on the court?", a: ["6", "5", "7", "11"] },
                { q: "How many rings are on the Olympic flag?", a: ["5", "4", "6", "7"] },
                { q: "How long is a marathon?", a: ["42.195 km", "21 km", "10 km", "50 km"] },
                { q: "How often are the Summer Olympics held?", a: ["Every 4 years", "Every year", "Every 2 years", "Every 5 years"] },
                { q: "What should you do before exercise?", a: ["Warm up", "Eat a big meal", "Sleep", "Nothing"] },
                { q: "Which sport uses a shuttlecock?", a: ["Badminton", "Tennis", "Squash", "Ping-pong"] },
                { q: "Kokpar is a traditional Kazakh game played on…", a: ["Horseback", "Ice", "Water", "A table"] },
                { q: "How high is a basketball hoop?", a: ["3.05 m", "2.5 m", "3.5 m", "4 m"] },
                { q: "Which sport does Gennady Golovkin do?", a: ["Boxing", "Football", "Wrestling", "Cycling"] }
            ]
        }
    },
    "self-knowledge": {
        name: "Self-Knowledge", emoji: "🧘",
        sets: {
            all: [
                { q: "Which value means always telling the truth?", a: ["Honesty", "Pride", "Speed", "Luck"] },
                { q: "Helping someone without wanting anything back is…", a: ["Kindness", "Trading", "Laziness", "Bragging"] },
                { q: "Understanding how another person feels is called…", a: ["Empathy", "Envy", "Anger", "Boredom"] },
                { q: "What is a good first step when you have an argument with a friend?", a: ["Listen to them calmly", "Shout louder", "Ignore them forever", "Tell everyone"] },
                { q: "Saying 'thank you' shows…", a: ["Gratitude", "Fear", "Anger", "Pride"] },
                { q: "Keeping your promise shows that you are…", a: ["Responsible", "Lazy", "Rude", "Shy"] },
                { q: "Respecting people who are different from you is called…", a: ["Tolerance", "Rivalry", "Jealousy", "Selfishness"] },
                { q: "If you make a mistake, the best thing to do is…", a: ["Admit it and learn", "Hide it", "Blame others", "Give up"] },
                { q: "Taking care of nature means…", a: ["Not leaving rubbish outside", "Breaking branches", "Wasting water", "Scaring animals"] },
                { q: "Who can you talk to when you feel sad?", a: ["Family, friends or a teacher", "No one, ever", "Only strangers online", "Only yourself"] }
            ]
        }
    },
    economics: {
        name: "Economics", emoji: "💰",
        sets: {
            senior: [
                { q: "What is the currency of Kazakhstan?", a: ["Tenge", "Ruble", "Som", "Dollar"] },
                { q: "When prices rise over time, it is called…", a: ["Inflation", "Deflation", "Profit", "Taxation"] },
                { q: "If demand rises and supply stays the same, prices usually…", a: ["Go up", "Go down", "Stay the same", "Disappear"] },
                { q: "GDP measures…", a: ["The value of all goods and services a country produces", "The number of people", "The size of a country", "The number of banks"] },
                { q: "Money paid to the government is called…", a: ["Tax", "Salary", "Profit", "Loan"] },
                { q: "A plan for how to spend and save money is a…", a: ["Budget", "Bill", "Receipt", "Bank"] },
                { q: "Which bank prints Kazakhstan's money?", a: ["National Bank of Kazakhstan", "Any big bank", "The World Bank", "A shop"] },
                { q: "Money you borrow and must pay back is a…", a: ["Loan", "Gift", "Tax", "Prize"] },
                { q: "Profit is…", a: ["Income minus costs", "Costs minus income", "All the money a shop gets", "A type of tax"] },
                { q: "Selling goods to other countries is called…", a: ["Export", "Import", "Inflation", "Budget"] }
            ]
        }
    }
};

/* Turns a grade (1–11) into a level name */
function gradeToLevel(grade) {
    return grade <= 6 ? "junior" : "senior";
}

/* Picks the best question set for a subject and grade */
function getQuestionSet(subjectId, grade) {
    const sets = SUBJECTS[subjectId].sets;
    const wanted = gradeToLevel(grade);
    if (sets[wanted]) return { level: wanted, questions: sets[wanted] };
    if (sets.all) return { level: "all", questions: sets.all };
    const other = wanted === "junior" ? "senior" : "junior";
    return { level: other, questions: sets[other] };
}
