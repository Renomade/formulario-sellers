// Variáveis globais
let currentSection = 1;
const totalSections = 13;

// Elementos do DOM
const form = document.getElementById('marketplaceForm');
const sections = document.querySelectorAll('.form-section');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const successModal = document.getElementById('successModal');

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    setupConditionalFields();
    setupNavigation();
    updateProgress();
});

// Configurar campos condicionais
function setupConditionalFields() {
    // Marca própria INPI
    const marcaInpiRadios = document.querySelectorAll('input[name="marca_inpi"]');
    marcaInpiRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const porqueNaoMarca = document.getElementById('porque_nao_marca');
            if (this.value === 'nao') {
                porqueNaoMarca.classList.add('show');
            } else {
                porqueNaoMarca.classList.remove('show');
            }
        });
    });

    // Tipo de fornecedor
    const tipoFornecedorRadios = document.querySelectorAll('input[name="tipo_fornecedor"]');
    tipoFornecedorRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const estadoFornecedor = document.getElementById('estado_fornecedor_group');
            if (this.value === 'nacional' || this.value === 'ambos') {
                estadoFornecedor.classList.add('show');
            } else {
                estadoFornecedor.classList.remove('show');
            }
        });
    });

    // Importação
    const importacaoRadios = document.querySelectorAll('input[name="importacao"]');
    importacaoRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const tempoImportacao = document.getElementById('tempo_importacao_group');
            if (this.value === 'sim') {
                tempoImportacao.classList.add('show');
            } else {
                tempoImportacao.classList.remove('show');
            }
        });
    });

    // Comércio físico
    const comercioFisicoRadios = document.querySelectorAll('input[name="comercio_fisico"]');
    comercioFisicoRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const lucroFisicoDigital = document.getElementById('lucro_fisico_digital_group');
            if (this.value === 'sim') {
                lucroFisicoDigital.classList.add('show');
            } else {
                lucroFisicoDigital.classList.remove('show');
            }
        });
    });

    // Site próprio
    const siteProprioRadios = document.querySelectorAll('input[name="site_proprio"]');
    siteProprioRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const dificuldadesSite = document.getElementById('dificuldades_site_group');
            const plataformaSite = document.getElementById('plataforma_site_group');
            const melhoriaPlataforma = document.getElementById('melhoria_plataforma_group');
            const gatewayPagamento = document.getElementById('gateway_pagamento_group');
            const logisticaSite = document.getElementById('logistica_site_group');
            
            if (this.value === 'sim') {
                dificuldadesSite.classList.add('show');
                plataformaSite.classList.add('show');
                melhoriaPlataforma.classList.add('show');
                gatewayPagamento.classList.add('show');
                logisticaSite.classList.add('show');
            } else {
                dificuldadesSite.classList.remove('show');
                plataformaSite.classList.remove('show');
                melhoriaPlataforma.classList.remove('show');
                gatewayPagamento.classList.remove('show');
                logisticaSite.classList.remove('show');
            }
        });
    });

    // ERP
    const usaErpRadios = document.querySelectorAll('input[name="usa_erp"]');
    usaErpRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const qualErp = document.getElementById('qual_erp_group');
            const porqueErp = document.getElementById('porque_erp_group');
            
            if (this.value === 'sim') {
                qualErp.classList.add('show');
                porqueErp.classList.add('show');
            } else {
                qualErp.classList.remove('show');
                porqueErp.classList.remove('show');
            }
        });
    });

    // Hub de integração
    const usaHubRadios = document.querySelectorAll('input[name="usa_hub"]');
    usaHubRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const quaisHubs = document.getElementById('quais_hubs_group');
            const porqueHub = document.getElementById('porque_hub_group');
            
            if (this.value === 'sim') {
                quaisHubs.classList.add('show');
                porqueHub.classList.add('show');
            } else {
                quaisHubs.classList.remove('show');
                porqueHub.classList.remove('show');
            }
        });
    });

    // Redes sociais
    const usaRedesRadios = document.querySelectorAll('input[name="usa_redes"]');
    usaRedesRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const quaisRedes = document.getElementById('quais_redes_group');
            const criaConteudo = document.getElementById('cria_conteudo_group');
            const fazLive = document.getElementById('faz_live_group');
            
            if (this.value === 'sim') {
                quaisRedes.classList.add('show');
                criaConteudo.classList.add('show');
                fazLive.classList.add('show');
            } else {
                quaisRedes.classList.remove('show');
                criaConteudo.classList.remove('show');
                fazLive.classList.remove('show');
            }
        });
    });

    // Conhece outros sellers
    const conheceOutrosRadios = document.querySelectorAll('input[name="conhece_outros"]');
    conheceOutrosRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            const indicacaoContatos = document.getElementById('indicacao_contatos_group');
            
            if (this.value === 'sim') {
                indicacaoContatos.classList.add('show');
            } else {
                indicacaoContatos.classList.remove('show');
            }
        });
    });
}

// Configurar navegação
function setupNavigation() {
    nextBtn.addEventListener('click', function() {
        if (validateCurrentSection()) {
            if (currentSection < totalSections) {
                currentSection++;
                showSection(currentSection);
            }
        }
    });

    prevBtn.addEventListener('click', function() {
        if (currentSection > 1) {
            currentSection--;
            showSection(currentSection);
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleSubmit();
    });
}

// Mostrar seção específica
function showSection(sectionNumber) {
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.querySelector(`[data-section="${sectionNumber}"]`);
    if (targetSection) {
        targetSection.classList.add('active');
    }

    updateProgress();
    updateButtons();
    scrollToTop();
}

// Atualizar barra de progresso
function updateProgress() {
    const progress = (currentSection / totalSections) * 100;
    progressFill.style.width = progress + '%';
    progressText.textContent = `Seção ${currentSection} de ${totalSections}`;
}

// Atualizar botões de navegação
function updateButtons() {
    // Botão Anterior
    if (currentSection === 1) {
        prevBtn.style.display = 'none';
    } else {
        prevBtn.style.display = 'inline-flex';
    }

    // Botão Próximo e Enviar
    if (currentSection === totalSections) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-flex';
    } else {
        nextBtn.style.display = 'inline-flex';
        submitBtn.style.display = 'none';
    }
}

// Validar seção atual
function validateCurrentSection() {
    const currentSectionElement = document.querySelector(`[data-section="${currentSection}"]`);
    const requiredFields = currentSectionElement.querySelectorAll('[required]');
    let isValid = true;
    let firstInvalidField = null;

    requiredFields.forEach(field => {
        // Verificar se o campo está visível (não está em um grupo condicional oculto)
        const isVisible = field.offsetParent !== null;
        
        if (isVisible) {
            if (field.type === 'radio') {
                const radioGroup = currentSectionElement.querySelectorAll(`[name="${field.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                
                if (!isChecked) {
                    isValid = false;
                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }
                }
            } else if (field.type === 'checkbox') {
                const checkboxGroup = currentSectionElement.querySelectorAll(`[name="${field.name}"]`);
                const isChecked = Array.from(checkboxGroup).some(checkbox => checkbox.checked);
                
                if (!isChecked) {
                    isValid = false;
                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }
                }
            } else {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ef4444';
                    if (!firstInvalidField) {
                        firstInvalidField = field;
                    }
                } else {
                    field.style.borderColor = '';
                }
            }
        }
    });

    if (!isValid) {
        alert('Por favor, preencha todos os campos obrigatórios antes de continuar.');
        if (firstInvalidField) {
            firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalidField.focus();
        }
    }

    return isValid;
}

// Rolar para o topo
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Processar envio do formulário
function handleSubmit() {
    if (!validateCurrentSection()) {
        return;
    }

    // Coletar dados do formulário
    const formData = new FormData(form);
    const data = {};

    // Processar campos normais
    for (let [key, value] of formData.entries()) {
        if (data[key]) {
            // Se a chave já existe, converter para array
            if (Array.isArray(data[key])) {
                data[key].push(value);
            } else {
                data[key] = [data[key], value];
            }
        } else {
            data[key] = value;
        }
    }

    // Processar checkboxes que não foram marcados
    const checkboxGroups = ['categorias', 'canais', 'erp', 'motivo_erp', 'hubs', 'ferramentas_analise', 'gateway', 'redes_sociais', 'essencial', 'proximos_passos'];
    checkboxGroups.forEach(group => {
        if (!data[group]) {
            data[group] = [];
        } else if (!Array.isArray(data[group])) {
            data[group] = [data[group]];
        }
    });

    // Simular envio (aqui você pode integrar com seu backend)
    console.log('Dados do formulário:', data);
    
    // Converter para JSON
    const jsonData = JSON.stringify(data, null, 2);
    console.log('JSON:', jsonData);

    // Criar arquivo para download
    downloadJSON(jsonData, 'pesquisa-seller.json');

    // Mostrar modal de sucesso
    showSuccessModal();
}

// Download do JSON
function downloadJSON(jsonData, filename) {
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Mostrar modal de sucesso
function showSuccessModal() {
    successModal.classList.add('show');
}

// Fechar modal
function closeModal() {
    successModal.classList.remove('show');
}

// Salvar progresso no localStorage
function saveProgress() {
    const formData = new FormData(form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    localStorage.setItem('formProgress', JSON.stringify(data));
    localStorage.setItem('currentSection', currentSection);
}

// Carregar progresso do localStorage
function loadProgress() {
    const savedData = localStorage.getItem('formProgress');
    const savedSection = localStorage.getItem('currentSection');
    
    if (savedData) {
        const data = JSON.parse(savedData);
        
        for (let [key, value] of Object.entries(data)) {
            const field = form.elements[key];
            if (field) {
                if (field.type === 'radio' || field.type === 'checkbox') {
                    const option = form.querySelector(`[name="${key}"][value="${value}"]`);
                    if (option) {
                        option.checked = true;
                    }
                } else {
                    field.value = value;
                }
            }
        }
    }
    
    if (savedSection) {
        currentSection = parseInt(savedSection);
        showSection(currentSection);
    }
}

// Salvar progresso automaticamente a cada mudança
form.addEventListener('change', function() {
    saveProgress();
});

// Perguntar se deseja carregar progresso salvo
window.addEventListener('load', function() {
    const savedData = localStorage.getItem('formProgress');
    if (savedData) {
        const loadSaved = confirm('Encontramos um formulário salvo anteriormente. Deseja continuar de onde parou?');
        if (loadSaved) {
            loadProgress();
        } else {
            localStorage.removeItem('formProgress');
            localStorage.removeItem('currentSection');
        }
    }
});

// Limpar progresso após envio bem-sucedido
function clearProgress() {
    localStorage.removeItem('formProgress');
    localStorage.removeItem('currentSection');
}

// Adicionar limpeza ao envio
const originalHandleSubmit = handleSubmit;
handleSubmit = function() {
    originalHandleSubmit();
    clearProgress();
};

// Atalhos de teclado
document.addEventListener('keydown', function(e) {
    // Enter para avançar (exceto em textareas)
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (currentSection < totalSections) {
            nextBtn.click();
        } else {
            submitBtn.click();
        }
    }
    
    // Ctrl/Cmd + Seta Esquerda para voltar
    if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSection > 1) {
            prevBtn.click();
        }
    }
    
    // Ctrl/Cmd + Seta Direita para avançar
    if ((e.ctrlKey || e.metaKey) && e.key === 'ArrowRight') {
        e.preventDefault();
        if (currentSection < totalSections) {
            nextBtn.click();
        }
    }
});
