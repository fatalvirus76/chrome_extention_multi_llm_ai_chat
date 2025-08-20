// content_script.js

// Säkerställer kompatibilitet mellan Chrome (chrome.*) och Firefox (browser.*)
const browser = this.browser || this.chrome;

const SIDEBAR_ID = 'multi-ai-chat-sidebar';
let sidebarIframe = null;

/**
 * Skapar och injicerar sidofältets iframe på sidan om den inte redan finns.
 */
function createSidebar() {
    if (document.getElementById(SIDEBAR_ID)) {
        return;
    }

    sidebarIframe = document.createElement('iframe');
    sidebarIframe.id = SIDEBAR_ID;
    sidebarIframe.src = browser.runtime.getURL('popup.html?is_sidebar=true');

    // Stilar för sidofältet
    Object.assign(sidebarIframe.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '550px', // ÄNDRAD: Ökad bredd för sidofältet
        height: '100%',
        border: 'none',
        boxShadow: '0 0 10px rgba(0, 0, 0, 0.2)',
        zIndex: '99999999',
        display: 'none' // Dold som standard
    });

    document.body.appendChild(sidebarIframe);
}

/**
 * Visar eller döljer sidofältet och justerar webbsidans marginal.
 * @param {boolean} visible - Om sidofältet ska visas eller döljas.
 */
function setSidebarVisibility(visible) {
    if (!sidebarIframe) {
        createSidebar();
    }

    if (visible) {
        sidebarIframe.style.display = 'block';
        document.body.style.marginLeft = '550px'; // ÄNDRAD: Ökad marginal för att matcha nya bredden
    } else {
        sidebarIframe.style.display = 'none';
        document.body.style.marginLeft = '0px';
    }
}


/**
 * Lyssnar efter meddelanden från bakgrundsskriptet eller popupen.
 */
browser.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Hantera begäran om att ändra sidofältets synlighet
    if (request.action === "setSidebarState") {
        setSidebarVisibility(request.visible);
        sendResponse({ success: true });
    }
    // Hantera den befintliga funktionen för att hämta text
    else if (request.action === "getText") {
        const textContent = document.body.innerText || '';
        const cleanedText = textContent.replace(/(\r\n|\n|\r){3,}/g, "\n\n").trim();
        sendResponse({ text: cleanedText });
    }
    
    // Håll kommunikationskanalen öppen för asynkrona svar
    return true; 
});

// Initialisera sidofältet när skriptet laddas
createSidebar();

// Kontrollera initial status när sidan laddas
browser.storage.local.get('isPinned', (result) => {
    if (result.isPinned) {
        setSidebarVisibility(true);
    }
});
