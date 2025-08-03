chrome.runtime.onMessage.addListener(function (message, sender) {
	if (message.action === "saveTextAreas") {
		const allTextValues = message.data;
		if (chrome.storage) {
			Object.keys(allTextValues).forEach((key) => {
				if (allTextValues[key]) {
					chrome.storage.sync.set({ [key]: allTextValues[key] }, function () {});
				} else {
					chrome.storage.sync.remove(key, function () {});
				}
			});
		}
	} else if (message.action === "clearLog") {
		console.clear();
	}
});

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
	if (message.log) {
		console.log(message.log);
	}
});

chrome.runtime.onInstalled.addListener(function (details) {
	if (details.reason == "install") {
		chrome.storage.sync.set({ justInstalled: true });
	} else if (details.reason == "update") {
		chrome.storage.sync.set({ justInstalled: false });
		chrome.storage.sync.set({ justUpdated: true });
	}
});
