// background.js
const browser = this.browser || this.chrome;

// Lyssna efter när en flik uppdateras (t.ex. laddas om).
browser.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    // Kör bara när sidan är helt laddad och har en giltig URL.
    if (changeInfo.status === 'complete' && tab && tab.url) {
        browser.storage.local.get('isPinned', (result) => {
            // Kontrollera för fel när lagringen läses
            if (browser.runtime.lastError) {
                console.error("Fel i onUpdated vid läsning av storage:", browser.runtime.lastError);
                return;
            }
            // Om sidofältet ska vara fäst, försök att visa det.
            if (result.isPinned) {
                browser.tabs.sendMessage(tabId, { action: "setSidebarState", visible: true })
                    .catch(error => console.warn(`Kunde inte skicka meddelande till flik ${tabId} (kan vara en skyddad sida): ${error.message}`));
            }
        });
    }
});

// Lyssna efter när den fästa statusen ändras i lagringen.
browser.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes.isPinned) {
        const isPinned = !!changes.isPinned.newValue;
        
        // Hitta alla flikar och uppdatera deras sidofältstatus.
        browser.tabs.query({}, (tabs) => {
            if (browser.runtime.lastError) {
                console.error("Fel i onChanged vid sökning efter flikar:", browser.runtime.lastError);
                return;
            }
            // Loopa igenom alla flikar.
            for (const tab of tabs) {
                // Kontrollera att fliken har ett ID och en giltig URL.
                if (tab.id && tab.url && (tab.url.startsWith('http') || tab.url.startsWith('file'))) {
                    browser.tabs.sendMessage(tab.id, { action: "setSidebarState", visible: isPinned })
                        .catch(error => console.warn(`Kunde inte skicka meddelande till flik ${tab.id} (kan vara en skyddad sida): ${error.message}`));
                }
            }
        });
    }
});

