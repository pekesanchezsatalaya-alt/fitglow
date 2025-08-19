// Base de datos de recetas
const recipes = [
    // === PIEL ===
    {
        id: 1,
        category: "skin",
        title: "✨ Mascarilla de Miel y Avena",
        emoji: "🌸",
        ingredients: [
            "2 cucharadas de avena molida",
            "1 cucharada de miel cruda",
            "1 cucharadita de yogur natural",
            "5 gotas de aceite esencial de lavanda (opcional)"
        ],
        preparation: [
            "Mezcla avena con miel hasta formar pasta.",
            "Agrega yogur y mezcla bien.",
            "Añade aceite esencial si deseas fragancia.",
            "Deja reposar 5 minutos."
        ],
        recommendations: "Ideal para pieles sensibles. Úsala 2 veces por semana por la noche. Combínala con una dieta rica en antioxidantes.",
        usage: [
            "Limpia tu rostro.",
            "Aplica evitando el contorno de ojos.",
            "Deja actuar 15-20 minutos.",
            "Retira con agua tibia."
        ],
        warnings: [
            "Haz prueba de parche antes de usar.",
            "No uses si eres alérgico a la miel.",
            "No dejes más de 20 minutos."
        ]
    },
    {
        id: 2,
        category: "skin",
        title: "🌿 Tónico de Aloe Vera y Pepino",
        emoji: "🥒",
        ingredients: [
            "½ pepino pelado y licuado",
            "2 cucharadas de gel de aloe vera",
            "1 cucharadita de jugo de limón (opcional)",
            "5 gotas de aceite de árbol de té"
        ],
        preparation: [
            "Licúa el pepino y cuela el jugo.",
            "Mezcla con aloe vera y jugo de limón.",
            "Añade aceite de árbol de té.",
            "Guarda en frasco oscuro en refrigeración."
        ],
        recommendations: "Refresca y desinflama la piel. Ideal para pieles grasas o con acné. Aplica con disco de algodón por la mañana.",
        usage: [
            "Agita bien antes de usar.",
            "Aplica con algodón sobre el rostro limpio.",
            "No enjuagues.",
            "Usa diariamente por la mañana."
        ],
        warnings: [
            "Evita el sol directo si usas limón (puede causar manchas).",
            "No uses si tienes piel muy sensible al árbol de té.",
            "No apto para mujeres embarazadas (aceite esencial)."
        ]
    },

    // === CABELLO ===
    {
        id: 3,
        category: "hair",
        title: "💆‍♀️ Tratamiento Capilar con Aceite de Coco",
        emoji: "🥥",
        ingredients: [
            "3 cucharadas de aceite de coco virgen",
            "1 cucharada de aceite de ricino",
            "5 gotas de aceite esencial de romero",
            "2 gotas de aceite esencial de menta"
        ],
        preparation: [
            "Calienta suavemente el aceite de coco.",
            "Mezcla con aceite de ricino.",
            "Agrega los aceites esenciales.",
            "Deja enfriar ligeramente."
        ],
        recommendations: "El romero estimula el crecimiento capilar. Ideal para cabello seco o dañado. Usa 1-2 veces por semana.",
        usage: [
            "Aplica desde raíz a puntas.",
            "Cubre con gorra de ducha.",
            "Deja actuar 30 min o toda la noche.",
            "Lava con champú suave."
        ],
        warnings: [
            "Evita si tienes acné en el cuero cabelludo.",
            "No uses en exceso si el cabello es fino.",
            "No toques los ojos."
        ]
    },
    {
        id: 4,
        category: "hair",
        title: "🧴 Mascarilla de Plátano y Agua de Coco",
        emoji: "🍌",
        ingredients: [
            "1 plátano maduro",
            "¼ taza de agua de coco",
            "1 cucharada de miel",
            "1 huevo (opcional para fortalecer)"
        ],
        preparation: [
            "Tritura el plátano hasta hacer puré.",
            "Añade agua de coco y miel.",
            "Incorpora huevo si usas.",
            "Mezcla hasta obtener crema homogénea."
        ],
        recommendations: "Hidrata profundamente. Ideal para cabello rizado o seco. Aplica antes del champú.",
        usage: [
            "Aplica en cabello húmedo desde medios a puntas.",
            "Deja actuar 20-30 minutos.",
            "Enjuaga bien y lava después.",
            "Usa 1 vez por semana."
        ],
        warnings: [
            "Si usas huevo, enjuaga con agua fría para evitar que cuaje.",
            "No apto si eres alérgico a huevos.",
            "Evita si tienes caspa fúngica (agua de coco puede alimentar hongos)."
        ]
    },

    // === LABIOS ===
    {
        id: 5,
        category: "lips",
        title: "💋 Exfoliante de Azúcar y Miel",
        emoji: "🍯",
        ingredients: [
            "1 cucharadita de azúcar moreno",
            "1 cucharadita de miel",
            "½ cucharadita de aceite de coco"
        ],
        preparation: [
            "Mezcla todos los ingredientes en un recipiente.",
            "Revuelve hasta formar una pasta granulada."
        ],
        recommendations: "Exfolia suavemente. Ideal antes de aplicar bálsamo. Usa 1-2 veces por semana.",
        usage: [
            "Aplica con movimientos circulares suaves.",
            "Deja actuar 1 minuto.",
            "Enjuaga con agua tibia.",
            "Seca y aplica bálsamo."
        ],
        warnings: [
            "No uses si tienes heridas o grietas en los labios.",
            "Evita si eres alérgico a la miel.",
            "No exfolies más de 2 veces por semana."
        ]
    },
    {
        id: 6,
        category: "lips",
        title: "🧴 Bálsamo de Cacao y Aceite de Almendras",
        emoji: "🍫",
        ingredients: [
            "2 cucharaditas de manteca de cacao",
            "1 cucharadita de aceite de almendras",
            "1 cucharadita de miel seca o cera de abejas (opcional)"
        ],
        preparation: [
            "Derrite la manteca de cacao a baño María.",
            "Añade aceite de almendras y cera si usas.",
            "Vierte en pequeño recipiente y deja enfriar."
        ],
        recommendations: "Perfecto para labios resecos. Úsalo diariamente, especialmente por la noche.",
        usage: [
            "Aplica una capa fina con el dedo o brocha.",
            "Repite durante el día según necesidad.",
            "No ingieras grandes cantidades."
        ],
        warnings: [
            "No apto para veganos si usas cera de abejas.",
            "Evita si eres alérgico a frutos secos.",
            "Guarda en lugar fresco para evitar que se derrita."
        ]
    },

    // === CUERPO ===
    {
        id: 7,
        category: "body",
        title: "☕ Exfoliante Corporal de Café",
        emoji: "🧖‍♂️",
        ingredients: [
            "½ taza de posos de café usado",
            "¼ taza de aceite de almendras",
            "2 cucharadas de azúcar moreno",
            "1 cucharadita de miel",
            "5 gotas de aceite esencial de naranja"
        ],
        preparation: [
            "Seca bien los posos de café.",
            "Mezcla con azúcar moreno.",
            "Agrega aceite de almendras y miel.",
            "Finaliza con aceite esencial."
        ],
        recommendations: "Exfolia antes del ejercicio para mejorar la circulación. Ideal para reducir la piel de naranja.",
        usage: [
            "Aplica en piel húmeda con movimientos circulares.",
            "Deja actuar 5 minutos.",
            "Enjuaga con agua tibia.",
            "Usa 1-2 veces por semana."
        ],
        warnings: [
            "No uses en piel irritada o recién depilada.",
            "Evita el rostro (es muy abrasivo).",
            "Puede manchar ropa blanca."
        ]
    },
    {
        id: 8,
        category: "body",
        title: "🧖‍♀️ Mascarilla Corporal de Arcilla Verde",
        emoji: "💚",
        ingredients: [
            "3 cucharadas de arcilla verde",
            "2 cucharadas de agua de rosas",
            "1 cucharadita de miel",
            "5 gotas de aceite esencial de eucalipto"
        ],
        preparation: [
            "Mezcla arcilla con agua de rosas hasta formar pasta.",
            "Añade miel y aceite esencial.",
            "Revuelve bien sin grumos."
        ],
        recommendations: "Ideal para desintoxicar la piel del cuerpo. Úsala después del baño o sauna.",
        usage: [
            "Aplica en brazos, piernas o espalda.",
            "Deja secar 10-15 minutos.",
            "Enjuaga con agua tibia.",
            "Usa 1 vez por semana."
        ],
        warnings: [
            "No uses si tienes piel muy seca.",
            "Evita zonas con heridas o varices.",
            "No apto para mujeres embarazadas (eucalipto)."
        ]
    },

    // === NUTRICIÓN ===
    {
        id: 9,
        category: "nutrition",
        title: "🥤 Batido de Espinaca y Manzana",
        emoji: "🍏",
        ingredients: [
            "1 taza de espinacas frescas",
            "1 manzana verde",
            "½ pepino",
            "1 cucharadita de jengibre rallado",
            "200 ml de agua de coco"
        ],
        preparation: [
            "Lava todos los ingredientes.",
            "Corta manzana y pepino.",
            "Licúa todo junto hasta homogeneizar.",
            "Sirve inmediatamente."
        ],
        recommendations: "Desintoxica y aporta energía. Ideal para el desayuno. Bebe en ayunas para mejores resultados.",
        usage: [
            "Consume 1 vaso por la mañana.",
            "No lo guardes más de 24h.",
            "Mejor sin colador para fibra."
        ],
        warnings: [
            "No apto si tienes problemas renales (alto en potasio).",
            "Evita si tienes gastritis (jengibre puede irritar).",
            "Consulta con nutricionista si estás en dieta controlada."
        ]
    },
    {
        id: 10,
        category: "nutrition",
        title: "🥣 Overnight Oats con Chía",
        emoji: "🥣",
        ingredients: [
            "½ taza de avena",
            "1 cucharada de semillas de chía",
            "1 taza de leche vegetal",
            "1 cucharadita de miel",
            "Frutas frescas al gusto"
        ],
        preparation: [
            "Mezcla avena, chía y leche en un frasco.",
            "Añade miel y revuelve.",
            "Cierra y refrigera toda la noche.",
            "Añade frutas al día siguiente."
        ],
        recommendations: "Ideal para desayunos saludables. Aporta fibra, omega-3 y energía sostenida.",
        usage: [
            "Come frío por la mañana.",
            "Puedes añadir nueces o cacao.",
            "No calientes en microondas si usas frasco de vidrio."
        ],
        warnings: [
            "Bebe mucha agua si consumes chía (puede causar obstrucción si no se hidrata).",
            "No apto si tienes alergia a semillas.",
            "Controla el azúcar si tienes diabetes."
        ]
    },

    // === BIENESTAR ===
    {
        id: 11,
        category: "wellness",
        title: "🍵 Infusión de Manzanilla y Miel",
        emoji: "🌼",
        ingredients: [
            "1 cucharadita de flores de manzanilla seca",
            "1 taza de agua caliente",
            "1 cucharadita de miel",
            "Rodaja de limón (opcional)"
        ],
        preparation: [
            "Hierve el agua.",
            "Añade manzanilla y deja reposar 5-10 min.",
            "Cuela y añade miel y limón.",
            "Sirve tibia."
        ],
        recommendations: "Relaja, reduce ansiedad y mejora el sueño. Ideal antes de dormir.",
        usage: [
            "Toma 1 taza por la noche.",
            "No la bebas muy caliente.",
            "Evita si estás tomando medicamentos sedantes."
        ],
        warnings: [
            "No apto si eres alérgico a plantas de la familia Asteraceae.",
            "No le des a niños menores de 1 año (miel).",
            "Puede interactuar con algunos medicamentos."
        ]
    },
    {
        id: 12,
        category: "wellness",
        title: "🧂 Sales de Baño con Lavanda",
        emoji: "🛁",
        ingredients: [
            "1 taza de sales de Epsom",
            "½ taza de sal marina",
            "10 gotas de aceite esencial de lavanda",
            "1 cucharadita de bicarbonato de sodio"
        ],
        preparation: [
            "Mezcla sales y sal marina.",
            "Añade aceite esencial gota a gota.",
            "Incorpora bicarbonato.",
            "Guarda en frasco hermético."
        ],
        recommendations: "Relaja músculos y reduce estrés. Perfecto después del ejercicio.",
        usage: [
            "Agrega ½ taza al agua del baño.",
            "Remoja 20-30 minutos.",
            "No uses si tienes heridas abiertas."
        ],
        warnings: [
            "Evita si tienes problemas renales.",
            "No apto para mujeres embarazadas (lavanda).",
            "No ingieras."
        ]
    }
];

// Renderizar recetas
function renderRecipes(category = "all") {
    const container = document.getElementById("recipes-container");
    container.innerHTML = "";

    const filteredRecipes = category === "all" 
        ? recipes 
        : recipes.filter(r => r.category === category);

    filteredRecipes.forEach(recipe => {
        const card = document.createElement("div");
        card.className = "recipe-card visible";
        card.innerHTML = `
            <div class="recipe-header">
                <h2 class="recipe-title">${recipe.emoji} ${recipe.title}</h2>
            </div>
            <div class="tabs">
                <button class="tab-btn active" data-target="ingredients${recipe.id}">🌿 Ingredientes</button>
                <button class="tab-btn" data-target="preparation${recipe.id}">📝 Preparación</button>
                <button class="tab-btn" data-target="recommendations${recipe.id}">💡 Recomendaciones</button>
                <button class="tab-btn" data-target="usage${recipe.id}">🧴 Uso</button>
                <button class="tab-btn" data-target="warnings${recipe.id}">⚠️ Advertencias</button>
            </div>
            <div class="tab-content">
                <div id="ingredients${recipe.id}" class="content-section active">
                    <h3>Ingredientes:</h3>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li class="ingredient-item">${ing}</li>`).join("")}
                    </ul>
                </div>
                <div id="preparation${recipe.id}" class="content-section">
                    <h3>Preparación:</h3>
                    <ol>
                        ${recipe.preparation.map(step => `<li>${step}</li>`).join("")}
                    </ol>
                </div>
                <div id="recommendations${recipe.id}" class="content-section">
                    <h3>Recomendaciones:</h3>
                    <p>${recipe.recommendations}</p>
                </div>
                <div id="usage${recipe.id}" class="content-section">
                    <h3>Uso:</h3>
                    <ol>
                        ${recipe.usage.map(step => `<li>${step}</li>`).join("")}
                    </ol>
                </div>
                <div id="warnings${recipe.id}" class="content-section">
                    <div class="warning-box">
                        <p class="warning-title">⚠️ ADVERTENCIAS:</p>
                        <ul>
                            ${recipe.warnings.map(warn => `<li>${warn}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // Volver a asignar eventos a las pestañas
    setupTabListeners();
}

// Configurar pestañas
function setupTabListeners() {
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.recipe-card');
            card.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            card.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
            this.classList.add('active');
            const target = this.getAttribute('data-target');
            card.querySelector(`#${target}`).classList.add('active');
        });
    });
}

// Filtros
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const category = this.getAttribute('data-category');
        renderRecipes(category);
    });
});

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
    renderRecipes();
});