/* =============================================
   SUPER GRILL EXPRESS & MARIA DA VILLA
   Lógica JavaScript Modular & Profissional
   ============================================= */

// -----------------------------------------------
// 1. DADOS ESTRUTURADOS (DATA-DRIVEN)
// -----------------------------------------------

// Especialidades e Fichas Gastronômicas
const especialidadesData = [
    {
        id: "churrasco-executivo",
        title: "Churrasco Executivo",
        brand: "Super Grill Express",
        brandClass: "bg-brandPrimary text-white",
        desc: "Cortes selecionados de picanha e alcatra grelhados no ponto perfeito, acompanhados de arroz branco soltinho, feijão especial da casa, farofa crocante e batatas rústicas douradas.",
        time: "10 a 15 min",
        calories: "780 kcal",
        tags: ["Mais Pedido", "Grelhado na Brasa", "Executivo"],
        img: "https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "grill-premium",
        title: "Grill Premium",
        brand: "Super Grill Express",
        brandClass: "bg-brandPrimary text-white",
        desc: "Cortes nobres preparados com chimichurri artesanal, servidos com legumes grelhados no azeite extravirgem e purê de batatas trufado.",
        time: "12 a 18 min",
        calories: "690 kcal",
        tags: ["Corte Nobre", "Low Carb", "Sem Glúten"],
        img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "parmegiana-especial",
        title: "Parmegiana Especial",
        brand: "Super Grill Express",
        brandClass: "bg-brandPrimary text-white",
        desc: "Filé empanado crocante coberto com molho de tomates frescos cozidos lentamente e gratinado com queijo muçarela da serra. Acompanha arroz e fritas.",
        time: "15 min",
        calories: "850 kcal",
        tags: ["Receita Clássica", "Gratinado", "Família"],
        img: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "massas-maria-da-villa",
        title: "Massas Maria da Villa",
        brand: "Maria da Villa",
        brandClass: "bg-black text-white",
        desc: "Massa fresca artesanal servida com ragù clássico italiano, folhas de manjericão fresco e queijo parmesão ralado na hora.",
        time: "10 a 12 min",
        calories: "620 kcal",
        tags: ["Tradição Italiana", "Massa Fresca", "Molho Artesanal"],
        img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: "sobremesas-artesanais",
        title: "Sobremesas Artesanais",
        brand: "Marcas Parceiras",
        brandClass: "bg-stone-700 text-white",
        desc: "Seleção com nosso clássico Petit Gâteau com sorvete de baunilha Bourbon e calda de chocolate belga, além de mousses e tortas artesanais do dia.",
        time: "Pronto para servir",
        calories: "450 kcal",
        tags: ["Sobremesa", "Chocolate Belga", "Doce do Dia"],
        img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80"
    }
];

// Unidades dos Shoppings com Links para Google Maps
const unidadesData = [
    {
        name: "Shopping Pátio Paulista",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Bela Vista / Av. Paulista",
        address: "R. Treze de Maio, 1947 - Piso Praça de Alimentação",
        mapsQuery: "Super+Grill+Express+Shopping+Patio+Paulista"
    },
    {
        name: "Mooca Plaza Shopping",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Mooca / Zona Leste",
        address: "R. Cap. Pacheco e Chaves, 313 - Piso L2",
        mapsQuery: "Super+Grill+Express+Mooca+Plaza+Shopping"
    },
    {
        name: "Shopping Cidade São Paulo",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Av. Paulista / Jardins",
        address: "Av. Paulista, 1230 - 3º Piso",
        mapsQuery: "Super+Grill+Express+Shopping+Cidade+Sao+Paulo"
    },
    {
        name: "Santana Parque Shopping",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Santana / Zona Norte",
        address: "R. Conselheiro Moreira de Barros, 2780 - 3º Piso",
        mapsQuery: "Super+Grill+Express+Santana+Parque+Shopping"
    },
    {
        name: "Shopping Grand Plaza",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Santo André / ABC",
        address: "Av. Industrial, 600 - Praça de Alimentação",
        mapsQuery: "Super+Grill+Express+Shopping+Grand+Plaza+Santo+Andre"
    },
    {
        name: "Shopping Internacional",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Guarulhos / Grande SP",
        address: "Rod. Pres. Dutra, Saída 225 - Praça de Alimentação",
        mapsQuery: "Super+Grill+Express+Shopping+Internacional+Guarulhos"
    },
    {
        name: "Morumbi Shopping",
        brand: "super-grill",
        brandLabel: "Super Grill Express",
        region: "Morumbi / Chácara Santo Antônio",
        address: "Av. Roque Petroni Júnior, 1089 - Piso Lazer",
        mapsQuery: "Super+Grill+Express+Morumbi+Shopping"
    },
    {
        name: "Shopping Aricanduva",
        brand: "maria-da-villa",
        brandLabel: "Maria da Villa",
        region: "Aricanduva / Zona Leste",
        address: "Av. Aricanduva, 5555 - Praça Gourmet",
        mapsQuery: "Maria+da+Villa+Shopping+Aricanduva"
    },
    {
        name: "Shopping Interlagos",
        brand: "maria-da-villa",
        brandLabel: "Maria da Villa",
        region: "Interlagos / Zona Sul",
        address: "Av. Interlagos, 2255 - Praça de Alimentação",
        mapsQuery: "Maria+da+Villa+Shopping+Interlagos"
    },
    {
        name: "Shopping Metrô Itaquera",
        brand: "maria-da-villa",
        brandLabel: "Maria da Villa",
        region: "Itaquera / Zona Leste",
        address: "Av. José Pinheiro Borges, s/n - Piso Campanela",
        mapsQuery: "Maria+da+Villa+Shopping+Metro+Itaquera"
    },
    {
        name: "Shopping Eldorado",
        brand: "maria-da-villa",
        brandLabel: "Maria da Villa",
        region: "Pinheiros / Zona Oeste",
        address: "Av. Rebouças, 3970 - 3º Piso",
        mapsQuery: "Maria+da+Villa+Shopping+Eldorado"
    }
];

// -----------------------------------------------
// 2. MENU MOBILE COM ACESSIBILIDADE
// -----------------------------------------------
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    const icon = menuBtn.querySelector('i');

    const toggleMenu = (open) => {
        const isOpen = open !== undefined ? open : mobileMenu.classList.contains('hidden');
        if (isOpen) {
            mobileMenu.classList.remove('hidden');
            menuBtn.setAttribute('aria-expanded', 'true');
            if (icon) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            }
        } else {
            mobileMenu.classList.add('hidden');
            menuBtn.setAttribute('aria-expanded', 'false');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }
    };

    menuBtn.addEventListener('click', () => toggleMenu());

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            toggleMenu(false);
            menuBtn.focus();
        }
    });
}

// -----------------------------------------------
// 3. EFEITO HEADER AO SCROLL
// -----------------------------------------------
const header = document.querySelector('header');
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('bg-black', 'shadow-2xl');
            header.classList.remove('bg-brandSecondary/90');
        } else {
            header.classList.remove('bg-black', 'shadow-2xl');
            header.classList.add('bg-brandSecondary/90');
        }
    }, { passive: true });
}

// -----------------------------------------------
// 4. CARROSSEL DE ESPECIALIDADES
// -----------------------------------------------
const specSlides = document.querySelectorAll('.spec-slide');
const prevSpecBtn = document.getElementById('prev-spec');
const nextSpecBtn = document.getElementById('next-spec');
const specDotsContainer = document.getElementById('spec-dots');
let specIndex = 0;
let specInterval;

if (specSlides.length > 0 && specDotsContainer) {
    specDotsContainer.innerHTML = '';
    specSlides.forEach((_, idx) => {
        const dot = document.createElement('button');
        dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${idx === 0 ? 'bg-brandPrimary scale-110' : 'bg-brandMedium hover:bg-gray-400'}`;
        dot.setAttribute('aria-label', `Ir para prato ${idx + 1}`);
        dot.addEventListener('click', () => showSpecSlide(idx));
        specDotsContainer.appendChild(dot);
    });

    const specDots = specDotsContainer.querySelectorAll('button');

    function showSpecSlide(index) {
        specSlides[specIndex].classList.add('hidden');
        specSlides[specIndex].classList.remove('active', 'grid');
        specDots[specIndex].classList.remove('bg-brandPrimary', 'scale-110');
        specDots[specIndex].classList.add('bg-brandMedium');

        specIndex = (index + specSlides.length) % specSlides.length;

        specSlides[specIndex].classList.remove('hidden');
        specSlides[specIndex].classList.add('active', 'grid');
        specDots[specIndex].classList.remove('bg-brandMedium');
        specDots[specIndex].classList.add('bg-brandPrimary', 'scale-110');
        resetSpecTimer();
    }

    function nextSpecSlide() { showSpecSlide(specIndex + 1); }
    function prevSpecSlide() { showSpecSlide(specIndex - 1); }

    function resetSpecTimer() {
        clearInterval(specInterval);
        specInterval = setInterval(nextSpecSlide, 6000);
    }

    if (nextSpecBtn) nextSpecBtn.addEventListener('click', nextSpecSlide);
    if (prevSpecBtn) prevSpecBtn.addEventListener('click', prevSpecSlide);
    resetSpecTimer();
}

// -----------------------------------------------
// 5. MODAL DE FICHA GASTRONÔMICA
// -----------------------------------------------
const dishModal = document.getElementById('dish-modal');
const closeDishModalBtn = document.getElementById('close-dish-modal');

function openDishModal(dishIndex) {
    const dish = especialidadesData[dishIndex];
    if (!dish || !dishModal) return;

    document.getElementById('modal-dish-img').src = dish.img;
    document.getElementById('modal-dish-img').alt = dish.title;
    document.getElementById('modal-dish-title').textContent = dish.title;
    document.getElementById('modal-dish-brand').textContent = dish.brand;
    document.getElementById('modal-dish-brand').className = `text-xs uppercase font-bold tracking-wider px-3 py-1 rounded-sm ${dish.brandClass}`;
    document.getElementById('modal-dish-desc').textContent = dish.desc;
    document.getElementById('modal-dish-time').textContent = dish.time;
    document.getElementById('modal-dish-calories').textContent = dish.calories;

    const tagsContainer = document.getElementById('modal-dish-tags');
    if (tagsContainer) {
        tagsContainer.innerHTML = dish.tags
            .map(t => `<span class="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full font-medium"><i class="fa-solid fa-check text-brandPrimary mr-1 text-[10px]"></i>${t}</span>`)
            .join('');
    }

    const modalWhatsAppBtn = document.getElementById('modal-whatsapp-btn');
    if (modalWhatsAppBtn) {
        const msg = encodeURIComponent(`Olá! Vi o prato "${dish.title}" no site e gostaria de saber mais informações.`);
        modalWhatsAppBtn.href = `https://wa.me/5511999999999?text=${msg}`;
    }

    dishModal.classList.add('active');
    dishModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    if (closeDishModalBtn) closeDishModalBtn.focus();
}

function closeDishModal() {
    if (!dishModal) return;
    dishModal.classList.remove('active');
    dishModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
}

// Expor para o escopo global
window.openDishModal = openDishModal;
window.closeDishModal = closeDishModal;

document.querySelectorAll('.open-dish-modal').forEach((btn, idx) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const dishIdx = btn.getAttribute('data-dish-index') !== null ? parseInt(btn.getAttribute('data-dish-index'), 10) : idx;
        openDishModal(dishIdx);
    });
});

if (closeDishModalBtn) closeDishModalBtn.addEventListener('click', closeDishModal);

if (dishModal) {
    dishModal.addEventListener('click', (e) => {
        if (e.target === dishModal) closeDishModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && dishModal.classList.contains('active')) {
            closeDishModal();
        }
    });
}

// -----------------------------------------------
// 6. GALERIA DE UNIDADES (SLIDER AUTOMÁTICO)
// -----------------------------------------------
const galeriaData = [
    { title: "Shopping Pátio Paulista", desc: "Modernidade e praticidade para o seu dia.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" },
    { title: "Mooca Plaza Shopping", desc: "Uma experiência gastronômica completa.", img: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Cidade São Paulo", desc: "Sabor e conveniência em localização privilegiada.", img: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=1200&q=80" },
    { title: "Santana Parque Shopping", desc: "Qualidade para toda a família.", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Grand Plaza", desc: "Refeições preparadas com excelência.", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Internacional", desc: "Atendimento rápido e sabor marcante.", img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80" },
    { title: "Morumbi Shopping", desc: "Experiência premium em um dos principais shoppings da cidade.", img: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Aricanduva", desc: "Tradição e sabor da Maria da Villa.", img: "https://images.unsplash.com/photo-1581349485608-9469926a8e5e?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Interlagos", desc: "Culinária inspirada na tradição italiana.", img: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Metrô Itaquera", desc: "Praticidade sem abrir mão da qualidade.", img: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=1200&q=80" },
    { title: "Shopping Eldorado", desc: "Receitas especiais para todos os momentos.", img: "https://images.unsplash.com/photo-1592861956120-e524c4b0697b?auto=format&fit=crop&w=1200&q=80" }
];

const galContainer = document.getElementById('galeria-container');
if (galContainer) {
    galContainer.innerHTML = '';
    galeriaData.forEach((slide, idx) => {
        const slideEl = document.createElement('div');
        slideEl.className = `galeria-slide absolute inset-0 transition-all duration-1000 flex items-center justify-center bg-cover bg-center transform ${idx === 0 ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-95 z-0 pointer-events-none'}`;
        slideEl.style.backgroundImage = `url('${slide.img}')`;
        slideEl.innerHTML = `
            <div class="absolute inset-0 bg-black/60"></div>
            <div class="relative z-10 text-center px-4 max-w-2xl transition-all duration-700 transform ${idx === 0 ? 'translate-y-0' : 'translate-y-8'}">
                <h3 class="text-2xl sm:text-4xl font-bold uppercase mb-2 tracking-wide">${slide.title}</h3>
                <p class="text-brandMedium text-sm sm:text-base font-light">${slide.desc}</p>
            </div>
        `;
        galContainer.appendChild(slideEl);
    });

    let galIndex = 0;
    const galSlides = document.querySelectorAll('.galeria-slide');
    let galInterval;

    function showGalSlide(index) {
        if (galSlides.length === 0) return;
        galSlides[galIndex].classList.replace('opacity-100', 'opacity-0');
        galSlides[galIndex].classList.replace('scale-100', 'scale-95');
        galSlides[galIndex].classList.add('pointer-events-none');
        const prevContent = galSlides[galIndex].querySelector('div.relative');
        if (prevContent) prevContent.classList.replace('translate-y-0', 'translate-y-8');

        galIndex = (index + galSlides.length) % galSlides.length;

        galSlides[galIndex].classList.replace('opacity-0', 'opacity-100');
        galSlides[galIndex].classList.replace('scale-95', 'scale-100');
        galSlides[galIndex].classList.remove('pointer-events-none');
        const nextContent = galSlides[galIndex].querySelector('div.relative');
        if (nextContent) nextContent.classList.replace('translate-y-8', 'translate-y-0');
        resetGalTimer();
    }

    function nextGalSlide() { showGalSlide(galIndex + 1); }
    function prevGalSlide() { showGalSlide(galIndex - 1); }

    function resetGalTimer() {
        clearInterval(galInterval);
        galInterval = setInterval(nextGalSlide, 6000);
    }

    const nextGalBtn = document.getElementById('next-gal');
    const prevGalBtn = document.getElementById('prev-gal');
    if (nextGalBtn) nextGalBtn.addEventListener('click', nextGalSlide);
    if (prevGalBtn) prevGalBtn.addEventListener('click', prevGalSlide);
    resetGalTimer();
}

// -----------------------------------------------
// 7. EXPLORADOR & BUSCA DINÂMICA DE UNIDADES
// -----------------------------------------------
const unidadesGrid = document.getElementById('unidades-grid');
const searchInput = document.getElementById('unit-search-input');
const filterBtns = document.querySelectorAll('.unit-filter-btn');
const unitsCountEl = document.getElementById('units-count');
let currentBrandFilter = 'all';

function renderUnidades() {
    if (!unidadesGrid) return;
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();

    const filtered = unidadesData.filter(unit => {
        const matchesBrand = currentBrandFilter === 'all' || unit.brand === currentBrandFilter;
        const matchesQuery = !query ||
            unit.name.toLowerCase().includes(query) ||
            unit.region.toLowerCase().includes(query) ||
            unit.address.toLowerCase().includes(query);
        return matchesBrand && matchesQuery;
    });

    if (unitsCountEl) {
        unitsCountEl.textContent = `${filtered.length} unidade${filtered.length === 1 ? '' : 's'}`;
    }

    if (filtered.length === 0) {
        unidadesGrid.innerHTML = `
            <div class="col-span-full py-12 text-center text-gray-500">
                <i class="fa-solid fa-store-slash text-4xl mb-3 text-gray-300"></i>
                <p class="text-base font-medium text-brandSecondary">Nenhuma unidade encontrada para "${query}".</p>
                <p class="text-sm text-gray-400 mt-1">Tente pesquisar por outro bairro ou selecione "Todas as Marcas".</p>
            </div>
        `;
        return;
    }

    unidadesGrid.innerHTML = filtered.map(unit => {
        const isSuperGrill = unit.brand === 'super-grill';
        const badgeColor = isSuperGrill
            ? 'bg-brandPrimary/10 text-brandPrimary border-brandPrimary/20'
            : 'bg-stone-800 text-stone-100 border-stone-700';
        const borderHover = isSuperGrill ? 'hover:border-brandPrimary' : 'hover:border-brandSecondary';
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${unit.mapsQuery}`;

        return `
            <article class="p-6 bg-white border border-gray-100 rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group border-l-4 ${isSuperGrill ? 'border-l-brandPrimary' : 'border-l-brandSecondary'} ${borderHover}">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeColor}">
                            ${unit.brandLabel}
                        </span>
                        <span class="text-xs text-gray-400 font-medium">
                            <i class="fa-solid fa-map-pin mr-1 text-gray-400"></i>${unit.region.split('/')[0].trim()}
                        </span>
                    </div>
                    <h4 class="text-lg font-bold text-brandSecondary group-hover:text-brandPrimary transition-colors tracking-tight">
                        ${unit.name}
                    </h4>
                    <p class="text-xs text-gray-500 mt-1 flex items-start gap-1.5 leading-relaxed">
                        <i class="fa-solid fa-location-dot text-brandPrimary mt-0.5 text-xs"></i>
                        <span>${unit.address}</span>
                    </p>
                </div>
                <div class="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer"
                        class="inline-flex items-center gap-1.5 text-xs font-semibold text-brandSecondary hover:text-brandPrimary transition-colors"
                        aria-label="Ver rota para ${unit.name} no Google Maps">
                        <span>Como Chegar</span>
                        <i class="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </a>
                    <a href="https://wa.me/5511999999999?text=${encodeURIComponent('Olá! Gostaria de informações sobre a unidade ' + unit.name)}"
                        target="_blank" rel="noopener noreferrer"
                        class="text-xs text-green-600 hover:text-green-700 font-medium flex items-center gap-1 transition-colors"
                        aria-label="Contatar unidade ${unit.name} via WhatsApp">
                        <i class="fa-brands fa-whatsapp text-sm"></i>
                        <span>Contato</span>
                    </a>
                </div>
            </article>
        `;
    }).join('');
}

if (searchInput) {
    searchInput.addEventListener('input', renderUnidades);
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => {
            b.classList.remove('bg-brandSecondary', 'text-white');
            b.classList.add('bg-gray-100', 'text-gray-700');
        });
        btn.classList.remove('bg-gray-100', 'text-gray-700');
        btn.classList.add('bg-brandSecondary', 'text-white');
        currentBrandFilter = btn.getAttribute('data-brand') || 'all';
        renderUnidades();
    });
});

// Render inicial das unidades
renderUnidades();

// -----------------------------------------------
// 8. FORMULÁRIO DE CONTATO & TOAST NOTIFICATION
// -----------------------------------------------
const contactForm = document.getElementById('contact-form');
const phoneInput = document.getElementById('phone');

// Máscara dinâmica para o telefone
if (phoneInput) {
    phoneInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0, 11);

        if (value.length > 10) {
            value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
        } else if (value.length > 5) {
            value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, '($1) $2-$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d{0,5})$/, '($1) $2');
        } else if (value.length > 0) {
            value = value.replace(/^(\d*)$/, '($1');
        }
        e.target.value = value;
    });
}

// Toast notification helper
function showToast(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type === 'success' ? 'toast-success' : ''}`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="text-xl ${type === 'success' ? 'text-emerald-400' : 'text-brandPrimary'}">
            <i class="fa-solid ${type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
        </div>
        <div class="flex-1">
            <p class="text-xs uppercase tracking-wider font-bold text-white mb-0.5">
                ${type === 'success' ? 'Mensagem Enviada' : 'Atenção'}
            </p>
            <p class="text-xs text-gray-300 leading-relaxed">${message}</p>
        </div>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('toast-exit');
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.innerHTML : 'Enviar Mensagem';

        try {
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-2"></i> Enviando...`;
            }

            // Simulação de requisição assíncrona com promise
            await new Promise(resolve => setTimeout(resolve, 1000));

            showToast('Obrigado pelo seu contato! Nossa equipe corporativa retornará em até 24 horas.', 'success');
            contactForm.reset();
        } catch (err) {
            showToast('Ocorreu um erro ao enviar sua mensagem. Tente novamente ou use nosso WhatsApp.', 'error');
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        }
    });
}

// -----------------------------------------------
// 9. SCROLL REVEAL COM INTERSECTION OBSERVER
// -----------------------------------------------
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    reveals.forEach(el => observer.observe(el));
} else {
    // Fallback para navegadores antigos
    function checkRevealLegacy() {
        const triggerBottom = window.innerHeight * 0.85;
        reveals.forEach(reveal => {
            if (reveal.getBoundingClientRect().top < triggerBottom) {
                reveal.classList.add('visible');
            }
        });
    }
    window.addEventListener('scroll', checkRevealLegacy, { passive: true });
    window.addEventListener('load', checkRevealLegacy);
}