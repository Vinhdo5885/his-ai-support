async function enableSidePanel(){try{await chrome.sidePanel.setOptions({path:'sidepanel.html',enabled:true});await chrome.sidePanel.setPanelBehavior({openPanelOnActionClick:true});}catch(e){console.warn(e);}}
chrome.runtime.onInstalled.addListener(enableSidePanel);chrome.runtime.onStartup.addListener(enableSidePanel);enableSidePanel();
chrome.action.onClicked.addListener(async(tab)=>{try{await chrome.sidePanel.open({windowId:tab.windowId});}catch(e){await chrome.windows.create({url:chrome.runtime.getURL('sidepanel.html'),type:'popup',width:460,height:860});}});
