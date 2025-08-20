// Säkerställer kompatibilitet mellan Chrome (chrome.*) och Firefox (browser.*)
const browser = this.browser || this.chrome;

// Globala DOM-element
const apiSelect = document.getElementById('api-select');
const modelSelect = document.getElementById('model-select');
const systemPromptInput = document.getElementById('system-prompt');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const chatDisplay = document.getElementById('chat-display');
const loadingIndicator = document.getElementById('loading-indicator');
const imagePromptInput = document.getElementById('image-prompt');
const generateImageBtn = document.getElementById('generate-image-btn');
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const saveSettingsBtn = document.getElementById('save-settings-btn');
const apiKeysContainer = document.getElementById('api-keys-container');
const themeSelect = document.getElementById('theme-select');
const clearChatBtn = document.getElementById('clear-chat-btn');
const languageSelect = document.getElementById('language-select');
const fontSizeSlider = document.getElementById('font-size-slider');
const reloadModelsBtn = document.getElementById('reload-models-btn');
const donateBtn = document.getElementById('donate-btn');
const donateModal = document.getElementById('donate-modal');
const screenshotBtn = document.getElementById('screenshot-btn');
const copyTextBtn = document.getElementById('copy-text-btn');
const dalleModelSelect = document.getElementById('dalle-model-select');
const dalle2OptionsGroup = document.getElementById('dalle2-options-group');
const dalleSizeSelect = document.getElementById('dalle-size-select');
const pinSidebarBtn = document.getElementById('pin-sidebar-btn');
const uploadFileBtn = document.getElementById('upload-file-btn');
const fileInput = document.getElementById('file-input');
const filePreviewsContainer = document.getElementById('file-previews');


// Konfiguration för alla API:er
const API_CONFIG = {
    openai: { name: 'OpenAI', apiKeyUrl: 'https://platform.openai.com/api-keys', fallbackModels: ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo'], imageSupport: true, endpoint: 'https://api.openai.com/v1/models' },
    ollama: { name: 'Lokal Ollama', apiKeyUrl: null, fallbackModels: ['llama3', 'mistral', 'llava'], imageSupport: false, endpoint: '/api/tags' },
    anthropic: { name: 'Anthropic', apiKeyUrl: 'https://console.anthropic.com/settings/keys', fallbackModels: ['claude-3-haiku-20240307', 'claude-3-sonnet-20240229', 'claude-3-opus-20240229'], imageSupport: true, endpoint: 'https://api.anthropic.com/v1/messages' },
    perplexity: { name: 'Perplexity', apiKeyUrl: 'https://www.perplexity.ai/settings/api', fallbackModels: ['sonar', 'sonar-pro', 'sonar-reasoning', 'sonar-reasoning-pro', 'sonar-deep-research'], imageSupport: false, endpoint: 'https://api.perplexity.ai/chat/completions' },
    gemini: { name: 'Google Gemini', apiKeyUrl: 'https://aistudio.google.com/app/api-keys', fallbackModels: ['gemini-1.5-flash-latest', 'gemini-1.5-pro-latest', 'gemini-pro'], imageSupport: true, endpoint: 'https://generativelanguage.googleapis.com/v1beta/models' },
    groq: { name: 'Groq', apiKeyUrl: 'https://console.groq.com/keys', fallbackModels: ['llama3-8b-8192', 'llama3-70b-8192', 'mixtral-8x7b-32768', 'gemma-7b-it'], imageSupport: false, endpoint: 'https://api.groq.com/openai/v1/models' },
    mistral: { name: 'Mistral', apiKeyUrl: 'https://console.mistral.ai/api-keys/', fallbackModels: ['mistral-large-latest', 'mistral-small-latest', 'open-mistral-7b', 'open-mixtral-8x7b'], imageSupport: false, endpoint: 'https://api.mistral.ai/v1/models' },
    xai: { name: 'xAI (Grok)', apiKeyUrl: 'https://x.ai/', fallbackModels: ['grok-1.5-flash-preview', 'grok-1.5-vision-preview'], imageSupport: false, endpoint: 'https://api.x.ai/v1/models' },
    deepseek: { name: 'DeepSeek', apiKeyUrl: 'https://platform.deepseek.com/api_keys', fallbackModels: ['deepseek-chat', 'deepseek-coder'], imageSupport: false, endpoint: 'https://api.deepseek.com/v1/models' },
    openrouter: { name: 'OpenRouter', apiKeyUrl: 'https://openrouter.ai/keys', fallbackModels: ['openai/gpt-4o'], imageSupport: false, endpoint: 'https://openrouter.ai/api/v1/models' },
    together: { name: 'Together AI', apiKeyUrl: 'https://api.together.xyz/settings/api-keys', fallbackModels: ['meta-llama/Llama-3-70b-chat-hf', 'mistralai/Mixtral-8x7B-Instruct-v0.1'], imageSupport: false, endpoint: 'https://api.together.xyz/v1/models' },
    zhipu: { name: 'Zhipu AI (GLM)', apiKeyUrl: 'https://open.bigmodel.cn/usercenter/apikeys', fallbackModels: ['glm-4', 'glm-4v', 'glm-3-turbo'], imageSupport: false, endpoint: 'https://open.bigmodel.cn/api/paas/v4/models' }
};

let chatHistory = [];
let apiKeys = {};
let ollamaUrl = 'http://localhost:11434';
let currentLanguage = 'sv';
let lastUsedModels = {};
let stagedFiles = [];

const translations = {
    sv: {
        languageLabel: "Språk:",
        themeLabel: "Tema:",
        fontSizeLabel: "Teckenstorlek:",
        apiProviderLabel: "API-leverantör:",
        modelLabel: "Modell:",
        systemPromptLabel: "Systemprompt (valfritt):",
        systemPromptPlaceholder: "T.ex. Du är en hjälpsam assistent.",
        imageModelLabel: "Bildmodell (DALL-E)",
        imageSizeLabel: "Bildstorlek (DALL-E 2)",
        imagePromptLabel: "Bild-prompt",
        imagePromptPlaceholder: "Beskriv bilden du vill skapa...",
        createBtn: "Skapa",
        thinking: "AI tänker...",
        messageInputPlaceholder: "Skriv ditt meddelande här... (Shift+Enter för ny rad)",
        sendBtn: "Skicka",
        settingsTitle: "API-inställningar",
        saveBtn: "Spara",
        clearChatTitle: "Rensa chatt",
        settingsTitleBtn: "Inställningar",
        reloadModelsTitle: "Ladda om modeller",
        pinSidebarTitle: "Fäst som sidofält",
        unpinSidebarTitle: "Lossa sidofält",
        ollamaUrlLabel: "Lokal Ollama URL:",
        apiKeyLabel: (name) => `${name} API-nyckel:`,
        apiKeyPlaceholder: (name) => `Ange din ${name} API-nyckel`,
        getKeyLink: "Hämta nyckel",
        testBtn: "Testa",
        testingBtn: "Testar...",
        testSuccessBtn: "Lyckades!",
        testErrorBtn: "Fel",
        clearChatConfirm: "Är du säker på att du vill rensa hela chatthistoriken? Denna åtgärd kan inte ångras.",
        settingsSaved: "Inställningar sparade!",
        noModelsFound: "Inga modeller hittades.",
        loadingModels: "Laddar modeller...",
        noModelsAvailable: "Inga modeller tillgängliga",
        apiKeyMissing: (name) => `API-nyckel för ${name} saknas.`,
        imagePromptMissing: "Vänligen ange en beskrivning för bilden.",
        apiKeyMissingForImage: "OpenAI API-nyckel krävs för bildgenerering.",
        errorOccurred: (error) => `Ett fel uppstod: ${error}`,
        user: "Du",
        ai: "AI",
        copy: "Kopiera",
        copied: "Kopierat!",
        donateTitle: "Stöd utvecklingen",
        donateBtc: "Donera via Bitcoin för att stödja drift och utveckling.",
        donateBch: "Alla bidrag uppskattas! Använd Bitcoin Cash här.",
        donateEth: "Stöd oss med Ethereum eller andra ERC-20 tokens.",
        copyAddress: "Kopiera adress",
        addressCopied: "Adress kopierad!",
        screenshotTaken: "Skärmdump tagen. Beskriv vad du vill göra med den.",
        textCopied: (chars) => `Kopierade ${chars} tecken från sidan. Vad vill du göra med texten?`,
        textCopyFailed: "Kunde inte kopiera text från sidan.",
        textCopyError_connection: "Kunde inte ansluta till sidan. Det kan hända om sidan fortfarande laddas eller på speciella webbläsarsidor. Ladda om fliken och försök igen.",
        textCopyError_internalPage: "Denna funktion kan inte användas på interna webbläsarsidor (t.ex. chrome://-sidor).",
        summarizeAction: "\n\n[Sammanfatta texten]",
        pdfNotSupported: "PDF-filer stöds inte för närvarande. Du kan kopiera texten från PDF:en och klistra in den direkt.",
    },
    en: {
        languageLabel: "Language:",
        themeLabel: "Theme:",
        fontSizeLabel: "Font Size:",
        apiProviderLabel: "API Provider:",
        modelLabel: "Model:",
        systemPromptLabel: "System Prompt (optional):",
        systemPromptPlaceholder: "E.g., You are a helpful assistant.",
        imageModelLabel: "Image Model (DALL-E)",
        imageSizeLabel: "Image Size (DALL-E 2)",
        imagePromptLabel: "Image Prompt",
        imagePromptPlaceholder: "Describe the image you want to create...",
        createBtn: "Create",
        thinking: "AI is thinking...",
        messageInputPlaceholder: "Type your message here... (Shift+Enter for new line)",
        sendBtn: "Send",
        settingsTitle: "API Settings",
        saveBtn: "Save",
        clearChatTitle: "Clear chat",
        settingsTitleBtn: "Settings",
        reloadModelsTitle: "Reload models",
        pinSidebarTitle: "Pin as sidebar",
        unpinSidebarTitle: "Unpin sidebar",
        ollamaUrlLabel: "Local Ollama URL:",
        apiKeyLabel: (name) => `${name} API Key:`,
        apiKeyPlaceholder: (name) => `Enter your ${name} API key`,
        getKeyLink: "Get API Key",
        testBtn: "Test",
        testingBtn: "Testing...",
        testSuccessBtn: "Success!",
        testErrorBtn: "Error",
        clearChatConfirm: "Are you sure you want to clear the entire chat history? This action cannot be undone.",
        settingsSaved: "Settings saved!",
        noModelsFound: "No models found.",
        loadingModels: "Loading models...",
        noModelsAvailable: "No models available",
        apiKeyMissing: (name) => `API key for ${name} is missing.`,
        imagePromptMissing: "Please enter a description for the image.",
        apiKeyMissingForImage: "OpenAI API key is required for image generation.",
        errorOccurred: (error) => `An error occurred: ${error}`,
        user: "You",
        ai: "AI",
        copy: "Copy",
        copied: "Copied!",
        donateTitle: "Support Development",
        donateBtc: "Donate via Bitcoin to support operation and development.",
        donateBch: "All contributions are appreciated! Use Bitcoin Cash here.",
        donateEth: "Support us with Ethereum or other ERC-20 tokens.",
        copyAddress: "Copy Address",
        addressCopied: "Address copied!",
        screenshotTaken: "Screenshot taken. Describe what you want to do with it.",
        textCopied: (chars) => `Copied ${chars} characters from the page. What do you want to do with the text?`,
        textCopyFailed: "Could not copy text from the page.",
        textCopyError_connection: "Could not connect to the page. This can happen if the page is still loading or on special browser pages. Please reload the tab and try again.",
        textCopyError_internalPage: "This feature cannot be used on internal browser pages (like `chrome://` pages).",
        summarizeAction: "\n\n[Summarize the text]",
        pdfNotSupported: "PDF files are not currently supported. You can copy the text from the PDF and paste it directly.",
    }
};

// --- Händelsehanterare ---

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const isSidebar = urlParams.get('is_sidebar') === 'true';

        if (isSidebar) {
            if (pinSidebarBtn) pinSidebarBtn.style.display = 'none';
            document.body.style.width = '100%';
            document.body.style.height = '100%';
        }

        await loadSettings();
        await loadHistory();
        applyTranslations();
        populateApiKeysForm();
        await fetchAndPopulateModels();
        updateImageGenerationUI();
        renderHistory();

        const { isPinned } = await browser.storage.local.get('isPinned');
        updatePinButtonState(!!isPinned);

        attachEventListeners();

    } catch (error) {
        console.error("Initialization failed:", error);
        if (chatDisplay) {
            chatDisplay.innerHTML = `<div class="message ai">Ett kritiskt fel uppstod vid start: ${error.message}</div>`;
        }
    }
});

function attachEventListeners() {
    apiSelect.addEventListener('change', () => {
        fetchAndPopulateModels();
        updateImageGenerationUI();
    });
    themeSelect.addEventListener('change', (e) => applyTheme(e.target.value));
    languageSelect.addEventListener('change', (e) => {
        currentLanguage = e.target.value;
        browser.storage.local.set({ language: currentLanguage });
        applyTranslations();
    });
    fontSizeSlider.addEventListener('input', (e) => applyFontSize(e.target.value));
    fontSizeSlider.addEventListener('change', (e) => browser.storage.local.set({ fontSize: e.target.value }));
    sendBtn.addEventListener('click', sendMessage);
    clearChatBtn.addEventListener('click', clearChatHistory);
    reloadModelsBtn.addEventListener('click', fetchAndPopulateModels);
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    generateImageBtn.addEventListener('click', generateImage);
    settingsBtn.addEventListener('click', () => settingsModal.classList.remove('hidden'));
    donateBtn.addEventListener('click', () => donateModal.classList.remove('hidden'));
    saveSettingsBtn.addEventListener('click', saveAndCloseSettings);
    screenshotBtn.addEventListener('click', takeScreenshot);
    copyTextBtn.addEventListener('click', copyPageText);
    dalleModelSelect.addEventListener('change', () => {
        dalle2OptionsGroup.classList.toggle('hidden', dalleModelSelect.value !== 'dall-e-2');
    });
    
    uploadFileBtn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', handleFileUpload);
    
    if (pinSidebarBtn) {
        pinSidebarBtn.addEventListener('click', toggleSidebarPin);
    }

    document.querySelectorAll('.modal').forEach(modal => {
        const closeBtn = modal.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
        }
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.add('hidden');
        });
    });

    donateModal.querySelectorAll('.copy-address-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const wrapper = e.target.closest('.address-wrapper');
            const input = wrapper.querySelector('.donation-address');
            const originalText = e.target.textContent;
            navigator.clipboard.writeText(input.value).then(() => {
                e.target.textContent = translations[currentLanguage].addressCopied;
                setTimeout(() => {
                    e.target.textContent = originalText;
                }, 2000);
            });
        });
    });
}

function handleFileUpload(event) {
    const files = event.target.files;
    if (!files.length) return;

    for (const file of files) {
        if (file.type.startsWith('image/')) {
            handleImageFile(file);
        } else if (file.name.endsWith('.txt') || file.name.endsWith('.py')) {
            handleTextFile(file);
        } else if (file.type === 'application/pdf') {
            appendMessage('ai', translations[currentLanguage].pdfNotSupported);
        }
    }
    fileInput.value = '';
}

function handleImageFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const fileData = {
            id: Date.now() + Math.random(),
            name: file.name,
            type: 'image',
            content: e.target.result
        };
        stagedFiles.push(fileData);
        renderFilePreview(fileData);
    };
    reader.readAsDataURL(file);
}

function handleTextFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        const fileData = {
            id: Date.now() + Math.random(),
            name: file.name,
            type: 'text',
            content: e.target.result
        };
        stagedFiles.push(fileData);
        renderFilePreview(fileData);
    };
    reader.readAsText(file);
}

function renderFilePreview(fileData) {
    const previewItem = document.createElement('div');
    previewItem.className = 'file-preview-item';
    previewItem.dataset.fileId = fileData.id;

    if (fileData.type === 'image') {
        const img = document.createElement('img');
        img.src = fileData.content;
        img.className = 'file-preview-thumbnail';
        previewItem.appendChild(img);
    }

    const info = document.createElement('span');
    info.className = 'file-preview-info';
    info.textContent = fileData.name;
    previewItem.appendChild(info);

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-file-btn';
    removeBtn.innerHTML = '&times;';
    removeBtn.onclick = () => {
        stagedFiles = stagedFiles.filter(f => f.id !== fileData.id);
        previewItem.remove();
    };
    previewItem.appendChild(removeBtn);

    filePreviewsContainer.appendChild(previewItem);
}


async function toggleSidebarPin() {
    try {
        const { isPinned } = await browser.storage.local.get('isPinned');
        const newPinnedState = !isPinned;

        const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
        if (activeTab && activeTab.id) {
            browser.tabs.sendMessage(activeTab.id, {
                action: "setSidebarState",
                visible: newPinnedState
            }).catch(error => console.warn(`Kunde inte skicka meddelande till aktiv flik: ${error.message}`));
        }

        await browser.storage.local.set({ isPinned: newPinnedState });
        updatePinButtonState(newPinnedState);

        if (newPinnedState) {
             window.close();
        }
    } catch (error) {
        console.error("Fel vid växling av sidofältets fästning:", error);
    }
}


function updatePinButtonState(isPinned) {
    if (!pinSidebarBtn) return;
    const trans = translations[currentLanguage] || translations.sv;
    if (isPinned) {
        pinSidebarBtn.classList.add('active');
        pinSidebarBtn.title = trans.unpinSidebarTitle;
    } else {
        pinSidebarBtn.classList.remove('active');
        pinSidebarBtn.title = trans.pinSidebarTitle;
    }
}

function updateImageGenerationUI() {
    const selectedApi = apiSelect.value;
    const imageGenGroup = document.querySelector('.image-gen-group');
    imageGenGroup.classList.toggle('hidden', !API_CONFIG[selectedApi]?.imageSupport);
}

function renderHistory() {
    chatDisplay.innerHTML = '';
    chatHistory.forEach(msg => appendMessage(msg.role, msg.content));
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

function appendMessage(role, content) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', role);
    const senderName = role === 'user' ? translations[currentLanguage].user : translations[currentLanguage].ai;
    
    const contentWrapper = document.createElement('div');
    contentWrapper.className = 'content-wrapper';
    
    const sanitizedContent = content ? content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') : '';
    contentWrapper.innerHTML = sanitizedContent;

    messageDiv.innerHTML = `<div class="sender">${senderName}</div>`;
    messageDiv.appendChild(contentWrapper);
    
    chatDisplay.appendChild(messageDiv);
    addSyntaxHighlighting(messageDiv);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
    return messageDiv;
}

function addSyntaxHighlighting(element) {
    if (typeof hljs === 'undefined') {
        console.warn("highlight.js library not loaded. Skipping syntax highlighting.");
        return;
    }

    const trans = translations[currentLanguage];
    element.querySelectorAll('pre code').forEach((block) => {
        if (!block.dataset.highlighted) {
            hljs.highlightElement(block);
            block.dataset.highlighted = 'true';

            const pre = block.parentElement;
            if (pre.querySelector('.copy-code-btn')) return;

            const copyButton = document.createElement('button');
            copyButton.className = 'copy-code-btn';
            copyButton.textContent = trans.copy;
            copyButton.addEventListener('click', () => {
                navigator.clipboard.writeText(block.textContent).then(() => {
                    copyButton.textContent = trans.copied;
                    setTimeout(() => {
                        copyButton.textContent = trans.copy;
                    }, 2000);
                });
            });
            pre.appendChild(copyButton);
        }
    });
}

function setLoading(isLoading) {
    loadingIndicator.classList.toggle('hidden', !isLoading);
    sendBtn.disabled = isLoading;
}

async function fetchAndPopulateModels() {
    const selectedApi = apiSelect.value;
    modelSelect.innerHTML = `<option>${translations[currentLanguage].loadingModels}</option>`;
    modelSelect.disabled = true;

    try {
        const models = await fetchModels(selectedApi);
        modelSelect.innerHTML = '';
        if (models.length === 0) {
            throw new Error(translations[currentLanguage].noModelsFound);
        }
        models.forEach(model => {
            const option = document.createElement('option');
            option.value = model;
            option.textContent = model;
            modelSelect.appendChild(option);
        });

        const lastUsed = lastUsedModels[selectedApi];
        if (lastUsed && Array.from(modelSelect.options).some(opt => opt.value === lastUsed)) {
            modelSelect.value = lastUsed;
        }

    } catch (error) {
        console.warn(`Could not fetch models for ${selectedApi}:`, error.message, `Using fallback list.`);
        const fallbackModels = API_CONFIG[selectedApi]?.fallbackModels || [];
        modelSelect.innerHTML = '';
        if (fallbackModels.length > 0) {
            fallbackModels.forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                option.textContent = model;
                modelSelect.appendChild(option);
            });
        } else {
            modelSelect.innerHTML = `<option>${translations[currentLanguage].noModelsAvailable}</option>`;
        }
    } finally {
        modelSelect.disabled = modelSelect.options.length === 0 || modelSelect.options[0].text === translations[currentLanguage].noModelsAvailable;
    }
}

async function fetchModels(api) {
    const config = API_CONFIG[api];
    if (!config.endpoint || ['anthropic', 'perplexity'].includes(api)) {
        return config.fallbackModels || [];
    }

    const apiKey = apiKeys[api];
    if (!apiKey && api !== 'ollama') {
        console.warn(`API key missing for ${api}, cannot fetch models.`);
        return config.fallbackModels;
    }

    const headers = { 'Content-Type': 'application/json' };
    let url = config.endpoint;

    if (api === 'gemini') {
        if (!apiKey) {
             console.warn(`API key missing for ${api}, cannot fetch models.`);
             return config.fallbackModels;
        }
        url = `${config.endpoint}?key=${apiKey}`;
    } else if (apiKey) {
        headers['Authorization'] = `Bearer ${apiKey}`;
    }
    
    if (api === 'ollama') {
        url = `${ollamaUrl}${config.endpoint}`;
    }

    const response = await fetch(url, { method: 'GET', headers });
    if (!response.ok) throw new Error(`Network error: ${response.statusText}`);
    const data = await response.json();

    switch (api) {
        case 'openai':
        case 'groq':
        case 'deepseek':
        case 'openrouter':
        case 'xai':
        case 'zhipu':
        case 'mistral':
            return data.data.map(model => model.id).sort();
        case 'together':
            return data.map(model => model.id).sort();
        case 'ollama':
            return data.models.map(model => model.name).sort();
        case 'gemini':
            return data.models.map(model => model.name.replace('models/', '')).sort();
        default:
            return [];
    }
}

async function loadSettings() {
    const result = await browser.storage.local.get(['apiKeys', 'theme', 'ollamaUrl', 'language', 'fontSize', 'lastUsedModels']);
    apiKeys = result.apiKeys || {};
    ollamaUrl = result.ollamaUrl || 'http://localhost:11434';
    currentLanguage = result.language || 'sv';
    lastUsedModels = result.lastUsedModels || {};
    const savedTheme = result.theme || 'dark';
    const savedFontSize = result.fontSize || 14;
    applyTheme(savedTheme, false);
    applyFontSize(savedFontSize, false);
}

async function loadHistory() {
    const result = await browser.storage.local.get('chatHistory');
    chatHistory = result.chatHistory || [];
}

async function saveHistory() {
    await browser.storage.local.set({ chatHistory });
}

async function clearChatHistory() {
    if (confirm(translations[currentLanguage].clearChatConfirm)) {
        chatHistory = [];
        await saveHistory();
        renderHistory();
    }
}

function applyTheme(themeName, save = true) {
    document.documentElement.setAttribute('data-theme', themeName);
    themeSelect.value = themeName;
    if (save) browser.storage.local.set({ theme: themeName });
}

function applyFontSize(size) {
    document.documentElement.style.setProperty('--base-font-size', `${size}px`);
    fontSizeSlider.value = size;
}

function applyTranslations() {
    const trans = translations[currentLanguage];
    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.dataset.translate;
        if (trans[key]) {
            el.textContent = typeof trans[key] === 'function' ? trans[key]('') : trans[key];
        }
    });
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        const key = el.dataset.translatePlaceholder;
        if (trans[key]) {
            el.placeholder = trans[key];
        }
    });
     document.querySelectorAll('[data-translate-title]').forEach(el => {
        const key = el.dataset.translateTitle;
        if (trans[key]) {
            el.title = trans[key];
        }
    });
    clearChatBtn.title = trans.clearChatTitle;
    settingsBtn.title = trans.settingsTitleBtn;
    languageSelect.value = currentLanguage;
    updatePinButtonState(pinSidebarBtn ? pinSidebarBtn.classList.contains('active') : false);
    populateApiKeysForm();
    renderHistory();
}

function populateApiKeysForm() {
    const trans = translations[currentLanguage];
    apiKeysContainer.innerHTML = '';
    apiKeysContainer.innerHTML += `
        <div class="form-group">
            <div class="label-wrapper">
                <label for="ollama-url">${trans.ollamaUrlLabel}</label>
            </div>
            <div class="api-key-input-group">
                <input type="text" id="ollama-url" value="${ollamaUrl}" placeholder="http://localhost:11434">
                <button class="test-btn" data-api="ollama">${trans.testBtn}</button>
            </div>
        </div>
    `;
    for (const [key, config] of Object.entries(API_CONFIG)) {
        if (key === 'ollama') continue;
        const div = document.createElement('div');
        div.classList.add('form-group');
        const linkHtml = config.apiKeyUrl ? `<a href="${config.apiKeyUrl}" target="_blank" class="api-key-link" title="${config.apiKeyUrl}">(${trans.getKeyLink})</a>` : '';
        div.innerHTML = `
            <div class="label-wrapper">
                <label for="apikey-${key}">${trans.apiKeyLabel(config.name)}</label>
                ${linkHtml}
            </div>
            <div class="api-key-input-group">
                <input type="password" id="apikey-${key}" data-api="${key}" value="${apiKeys[key] || ''}" placeholder="${trans.apiKeyPlaceholder(config.name)}">
                <button class="test-btn" data-api="${key}">${trans.testBtn}</button>
            </div>
        `;
        apiKeysContainer.appendChild(div);
    }

    document.querySelectorAll('.test-btn').forEach(button => {
        button.addEventListener('click', (e) => testApiKey(e.target.dataset.api));
    });
}

async function saveAndCloseSettings() {
    ollamaUrl = document.getElementById('ollama-url').value.trim() || 'http://localhost:11434';
    const inputs = apiKeysContainer.querySelectorAll('input[data-api]');
    inputs.forEach(input => {
        const apiKey = input.value.trim();
        const api = input.dataset.api;
        if (apiKey) apiKeys[api] = apiKey;
        else delete apiKeys[api];
    });
    await browser.storage.local.set({ apiKeys, ollamaUrl });
    settingsModal.classList.add('hidden');
    alert(translations[currentLanguage].settingsSaved);
    fetchAndPopulateModels();
}

async function testApiKey(api) {
    const trans = translations[currentLanguage];
    const button = document.querySelector(`.test-btn[data-api="${api}"]`);
    const input = document.getElementById(`apikey-${api}`) || document.getElementById('ollama-url');
    const keyOrUrl = input.value.trim();

    button.textContent = trans.testingBtn;
    button.classList.add('testing');
    button.classList.remove('success', 'error');
    button.disabled = true;

    let isSuccess = false;
    try {
        const config = API_CONFIG[api];
        if (!keyOrUrl && api !== 'ollama') throw new Error('Nyckel/URL saknas');

        const headers = { 'Content-Type': 'application/json' };
        let testUrl = config.endpoint;
        let method = 'GET';
        let body; 

        if (api === 'anthropic') {
            method = 'POST';
            headers['x-api-key'] = keyOrUrl;
            headers['anthropic-version'] = '2023-06-01';
            headers['anthropic-dangerous-direct-browser-access'] = 'true';
            body = { model: config.fallbackModels[0], messages: [{role: 'user', content: 'Test'}], max_tokens: 1 };
        } else if (api === 'gemini') {
            const cleanModel = config.fallbackModels[0].replace("models/", "");
            testUrl = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:generateContent?key=${keyOrUrl}`;
            method = 'POST';
            body = { contents: [{ parts: [{ text: "test" }] }] };
        } else if (api === 'perplexity') {
            method = 'POST';
            headers['Authorization'] = `Bearer ${keyOrUrl}`;
            testUrl = config.endpoint;
            body = { model: config.fallbackModels[0], messages: [{role: 'user', content: 'Test'}], max_tokens: 1 };
        } else {
            if (keyOrUrl && api !== 'ollama') {
                headers['Authorization'] = `Bearer ${keyOrUrl}`;
            }
            if (api === 'ollama') {
                testUrl = `${keyOrUrl}${config.endpoint}`;
            }
        }
        
        const response = await fetch(testUrl, { 
            method, 
            headers, 
            body: body ? JSON.stringify(body) : null 
        });
        
        if (response.ok) {
            isSuccess = true;
        } else {
             const errorText = await response.text();
             throw new Error(`Status ${response.status}: ${errorText}`);
        }

    } catch (error) {
        console.error(`Test för ${api} misslyckades:`, error);
        isSuccess = false;
    } finally {
        button.disabled = false;
        button.classList.remove('testing');
        if (isSuccess) {
            button.textContent = trans.testSuccessBtn;
            button.classList.add('success');
        } else {
            button.textContent = trans.testErrorBtn;
            button.classList.add('error');
        }
        setTimeout(() => {
            button.textContent = trans.testBtn;
            button.classList.remove('success', 'error');
        }, 3000);
    }
}

async function takeScreenshot() {
    try {
        const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });
        const dataUrl = await browser.tabs.captureVisibleTab(activeTab.windowId, { format: 'png' });
        const messageContent = `<img src="${dataUrl}" alt="Skärmdump"><p>${translations[currentLanguage].screenshotTaken}</p>`;
        chatHistory.push({ role: 'user', content: messageContent });
        appendMessage('user', messageContent);
        await saveHistory();
    } catch (error) {
        console.error("Fel vid skärmdump:", error);
        appendMessage('ai', translations[currentLanguage].errorOccurred(error.message));
    }
}

async function copyPageText() {
    const trans = translations[currentLanguage];
    try {
        const [activeTab] = await browser.tabs.query({ active: true, currentWindow: true });

        if (activeTab.url.startsWith('chrome://') || activeTab.url.startsWith('about:')) {
            appendMessage('ai', trans.textCopyError_internalPage);
            return;
        }

        browser.tabs.sendMessage(activeTab.id, { action: "getText" }, async (response) => {
            if (browser.runtime.lastError) {
                console.error("Connection failed:", browser.runtime.lastError.message);
                appendMessage('ai', trans.textCopyError_connection);
                return;
            }

            if (response && response.text) {
                const summaryPrompt = trans.summarizeAction;
                const fullText = response.text + summaryPrompt;
                messageInput.value = fullText;
                messageInput.focus();
                
                const userMessage = trans.textCopied(response.text.length);
                chatHistory.push({ role: 'user', content: userMessage });
                appendMessage('user', userMessage);
                await saveHistory();
            } else {
                appendMessage('ai', trans.textCopyFailed);
            }
        });
    } catch (error) {
        console.error("Error in copyPageText:", error);
        appendMessage('ai', trans.errorOccurred(error.message));
    }
}

async function sendMessage() {
    const messageText = messageInput.value.trim();
    const hasPreexistingImage = chatHistory.some(msg => msg.role === 'user' && msg.content && msg.content.includes('<img'));
    
    if (!messageText && stagedFiles.length === 0 && !hasPreexistingImage) return;

    let finalContent = messageText;

    stagedFiles.forEach(file => {
        if (file.type === 'image') {
            finalContent += `\n<img src="${file.content}" alt="${file.name}">`;
        } else if (file.type === 'text') {
            finalContent += `\n\n--- Innehåll från ${file.name} ---\n\`\`\`\n${file.content}\n\`\`\``;
        }
    });
    finalContent = finalContent.trim();


    if (finalContent || hasPreexistingImage) {
        if (!finalContent && hasPreexistingImage) {
             const lastUserMessage = chatHistory.filter(m => m.role === 'user').pop();
             if (lastUserMessage) finalContent = lastUserMessage.content;
        } else {
            chatHistory.push({ role: 'user', content: finalContent });
        }
        appendMessage('user', finalContent);
    }
    
    messageInput.value = '';
    stagedFiles = [];
    filePreviewsContainer.innerHTML = '';

    await saveHistory();

    setLoading(true);
    const aiMessageDiv = appendMessage('assistant', '<span class="blinking-cursor"></span>');
    const contentWrapper = aiMessageDiv.querySelector('.content-wrapper');
    let fullResponse = "";

    try {
        const selectedApi = apiSelect.value;
        const model = modelSelect.value;

        if (selectedApi && model) {
            lastUsedModels[selectedApi] = model;
            await browser.storage.local.set({ lastUsedModels });
        }

        await callSelectedApi( (chunk) => {
            fullResponse += chunk;
            const formattedChunk = fullResponse
                .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                .replace(/```([\s\S]*?)```/g, (match, p1) => `<pre><code>${p1.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`)
                .replace(/`([^`]+)`/g, '<code>$1</code>');
            contentWrapper.innerHTML = formattedChunk + '<span class="blinking-cursor"></span>';
            chatDisplay.scrollTop = chatDisplay.scrollHeight;
        });

        const finalAiContent = fullResponse.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
                                      .replace(/```([\s\S]*?)```/g, (match, p1) => `<pre><code>${p1.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>`)
                                      .replace(/`([^`]+)`/g, '<code>$1</code>');

        chatHistory.push({ role: 'assistant', content: finalAiContent });
        await saveHistory();
        contentWrapper.innerHTML = finalAiContent;
        addSyntaxHighlighting(aiMessageDiv);

    } catch (error) {
        console.error('API Error:', error);
        const errorMessage = translations[currentLanguage].errorOccurred(error.message);
        contentWrapper.innerHTML = errorMessage;
        chatHistory.push({ role: 'assistant', content: errorMessage });
        await saveHistory();
    } finally {
        setLoading(false);
        const cursor = contentWrapper.querySelector('.blinking-cursor');
        if (cursor) cursor.remove();
    }
}

async function callSelectedApi(onChunk) {
    const selectedApi = apiSelect.value;
    const apiKey = apiKeys[selectedApi];
    const model = modelSelect.value;
    const systemPrompt = systemPromptInput.value.trim();

    if (!apiKey && selectedApi !== 'ollama') {
        throw new Error(translations[currentLanguage].apiKeyMissing(API_CONFIG[selectedApi].name));
    }

    const headers = { 'Content-Type': 'application/json' };
    let url = '';
    let body = {};
    const baseMessages = chatHistory.slice(-10);

    const processMessageContent = (msgContent) => {
        const imageRegex = /<img src="(data:image\/(?:png|jpeg|gif|webp);base64,[^"]+)"[^>]*>/g;
        
        const textOnlyContent = (msgContent || '').replace(imageRegex, '').trim();
        const contentParts = [];
        
        if (textOnlyContent) {
            contentParts.push({ type: 'text', text: textOnlyContent });
        }

        let match;
        const images = [];
        imageRegex.lastIndex = 0; 
        while ((match = imageRegex.exec(msgContent || '')) !== null) {
            images.push(match[1]);
        }
        
        if (images.length > 0 && !textOnlyContent) {
            contentParts.push({ type: 'text', text: 'Analyze the following image(s).' });
        }
        
        return { text: textOnlyContent, images, contentParts };
    };

    if (['openai', 'groq', 'deepseek', 'together', 'openrouter', 'xai', 'zhipu', 'perplexity', 'mistral'].includes(selectedApi)) {
        if (apiKey) headers['Authorization'] = `Bearer ${apiKey}`;
        url = API_CONFIG[selectedApi].endpoint.replace('/models', '/chat/completions');
        
        const processedMessages = baseMessages.map(msg => {
            const { contentParts, images } = processMessageContent(msg.content);
            if (msg.role === 'user' && images.length > 0) {
                images.forEach(imgDataUrl => {
                    contentParts.push({ type: 'image_url', image_url: { url: imgDataUrl } });
                });
                return { role: 'user', content: contentParts };
            }
            return { role: msg.role, content: msg.content };
        });

        const finalMessages = [];
        if (systemPrompt) finalMessages.push({ role: 'system', content: systemPrompt });
        finalMessages.push(...processedMessages);

        body = { model, messages: finalMessages, stream: true };

    } else if (selectedApi === 'ollama') {
        url = `${ollamaUrl}/api/chat`;
        
        const ollamaMessages = baseMessages.map(msg => {
            const { text, images } = processMessageContent(msg.content);
            if (msg.role === 'user' && images.length > 0) {
                 const base64Images = images.map(dataUrl => dataUrl.split(',')[1]);
                 return { role: 'user', content: text, images: base64Images };
            }
            return { role: msg.role, content: msg.content };
        });

        const finalOllamaMessages = ollamaMessages.filter(m => m.role !== 'system');
        const ollamaSystem = baseMessages.find(m => m.role === 'system')?.content || systemPrompt;

        body = { model, messages: finalOllamaMessages, stream: true };
        if (ollamaSystem) body.system = ollamaSystem;

    } else if (selectedApi === 'gemini') {
        headers['Accept'] = 'text/event-stream';
        const cleanModel = model.replace("models/", "");
        url = `https://generativelanguage.googleapis.com/v1beta/models/${cleanModel}:streamGenerateContent?key=${apiKey}&alt=sse`;
        
        const contents = baseMessages.filter(m => m.role !== 'system').map(m => {
            const role = m.role === 'assistant' ? 'model' : 'user';
            const { contentParts, images } = processMessageContent(m.content);

            if (m.role === 'user' && images.length > 0) {
                 images.forEach(dataUrl => {
                     const [header, base64Data] = dataUrl.split(',');
                     const mimeType = header.match(/:(.*?);/)[1];
                     contentParts.push({ inlineData: { mimeType, data: base64Data } });
                 });
                 return { role, parts: contentParts };
            }
            return { role, parts: [{ text: m.content }] };
        });

        body = { contents };
        if (systemPrompt) body.systemInstruction = { parts: [{ text: systemPrompt }] };

    } else if (selectedApi === 'anthropic') {
        url = 'https://api.anthropic.com/v1/messages';
        headers['x-api-key'] = apiKey;
        headers['anthropic-version'] = '2023-06-01';
        headers['anthropic-dangerous-direct-browser-access'] = 'true';
        
        const anthropicMessages = baseMessages.filter(m => m.role !== 'system').map(msg => {
            const { contentParts, images } = processMessageContent(msg.content);
            if (msg.role === 'user' && images.length > 0) {
                 images.forEach(dataUrl => {
                     const [header, base64Data] = dataUrl.split(',');
                     const media_type = header.match(/:(.*?);/)[1];
                     contentParts.push({ type: 'image', source: { type: 'base64', media_type, data: base64Data } });
                 });
                 return { role: 'user', content: contentParts };
            }
            return { role: msg.role, content: msg.content };
        });
        
        body = { model, messages: anthropicMessages, max_tokens: 4096, stream: true };
        if (systemPrompt) body.system = systemPrompt;
    }
    
    const response = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
    
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error (${response.status}): ${errorData.error?.message || 'Unknown error'}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop();

        for (const line of lines) {
            if (line.trim() === '' || line.startsWith(':')) continue;
            try {
                let data;
                if (line.startsWith('data: ')) {
                    const jsonStr = line.substring(6);
                    if (jsonStr === '[DONE]') continue;
                    data = JSON.parse(jsonStr);
                } else {
                    data = JSON.parse(line);
                }
                
                let textChunk = '';
                if (selectedApi === 'ollama') {
                    textChunk = data.message?.content || '';
                } else if (selectedApi === 'gemini') {
                    textChunk = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
                } else if (selectedApi === 'anthropic') {
                    if (data.type === 'content_block_delta' && data.delta.type === 'text_delta') {
                        textChunk = data.delta.text;
                    }
                } else {
                    textChunk = data.choices?.[0]?.delta?.content || '';
                }
                
                if (textChunk) {
                    onChunk(textChunk);
                }
            } catch (e) {
                console.warn("Failed to parse stream chunk:", line, e);
            }
        }
    }
}

async function generateImage() {
    const prompt = imagePromptInput.value.trim();
    if (!prompt) {
        alert(translations[currentLanguage].imagePromptMissing);
        return;
    }
    const apiKey = apiKeys['openai'];
    if (!apiKey) {
        alert(translations[currentLanguage].apiKeyMissingForImage);
        return;
    }
    
    setLoading(true);
    appendMessage('user', `Bildprompt: "${prompt}"`);
    await saveHistory();

    try {
        const model = dalleModelSelect.value;
        let size = "1024x1024";
        if (model === 'dall-e-2') {
            size = dalleSizeSelect.value;
        }

        const requestBody = {
            model: model,
            prompt: prompt,
            n: 1,
            size: size
        };
        
        if (model === 'dall-e-3') {
            requestBody.quality = "standard";
        }

        const response = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json', 
                'Authorization': `Bearer ${apiKey}` 
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Bildgenereringsfel: ${errorData.error.message}`);
        }

        const data = await response.json();
        const imageUrl = data.data[0].url;
        const imageContent = `<img src="${imageUrl}" alt="AI-genererad bild av: ${prompt}">`;
        
        chatHistory.push({ role: 'assistant', content: imageContent });
        appendMessage('assistant', imageContent);
        await saveHistory();

    } catch (error) {
        console.error('Image Generation Error:', error);
        const errorMessage = `Kunde inte generera bilden: ${error.message}`;
        chatHistory.push({ role: 'assistant', content: errorMessage });
        appendMessage('assistant', errorMessage);
        await saveHistory();
    } finally {
        setLoading(false);
        imagePromptInput.value = '';
    }
}

