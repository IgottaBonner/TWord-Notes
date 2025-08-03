document.addEventListener("DOMContentLoaded", function () {
	var twordTextIDs = [];
	for (var i = 0; i < 136; i++) {
		twordTextIDs.push(`tword_textArea_${i}`);
	}

	var theme = document.getElementById("tword_toggle_theme");
	var imbut = document.getElementById("tword_import");
	chrome.storage.sync.get(["darkThemeEnabled"], function (result) {
		if (result.darkThemeEnabled !== undefined) {
			theme.checked = result.darkThemeEnabled;
			if (theme.checked) {
				imbut.style.backgroundColor = "#383838";
				imbut.style.color = "white";
			} else {
				imbut.style.backgroundColor = "#ecf1f7";
				imbut.style.color = "#336fee";
			}
		} else {
			theme.checked = true;
			var obj = { darkThemeEnabled: true };
			chrome.storage.sync.set(obj);
		}
	});

	var copykeys = document.getElementById("tword_toggle_copykeys");
	chrome.storage.sync.get(["copyKeysEnabled"], function (result) {
		if (result.copyKeysEnabled !== undefined) {
			copykeys.checked = result.copyKeysEnabled;
		} else {
			copykeys.checked = false;
			var obj = { copyKeysEnabled: false };
			chrome.storage.sync.set(obj);
		}
	});

	//
	//
	//
	//

	const sw = window.screen.width;
	const sh = window.screen.height;
	var font_size = document.querySelector(".tword_font_size_selector");
	var selectElement = document.querySelector(".tword_font_size_selector");

	chrome.storage.sync.get(["fontSize"], function (result) {
		if (sh < 900) {
			chrome.storage.sync.set({ fontSize: "10" });
			font_size.value = "10";
			selectElement.remove(2);
			selectElement.remove(1);
		} else if (result.fontSize !== undefined) {
			font_size.value = result.fontSize;
		} else {
			font_size.value = "12";
		}
	});

	//
	//
	//
	//

	// =====================invitation============================

	chrome.storage.sync.get(twordTextIDs, function (result) {
		var count = 0;
		twordTextIDs.forEach((id) => {
			if (result[id]) {
				count++;
			}
		});
		if (count >= 4) {
			var settingsDiv = document.querySelector(".tword_settings_div");

			var h4 = document.createElement("h4");
			h4.className = "tword_h4";
			h4.textContent = "Group chat";

			var divBot = document.createElement("div");
			divBot.className = "tword_bot";

			var link = document.createElement("a");
			link.className = "tword_bot_link";
			link.href = "https://t.me/robin_da_bot";
			link.textContent = "telegram";

			divBot.appendChild(link);

			settingsDiv.appendChild(h4);
			settingsDiv.appendChild(divBot);
			divBot.style.display = "flex";
			divBot.style.justifyContent = "space-around";
			divBot.style.marginBottom = "30px";

			link.style.color = "rgb(202, 0, 0)";
			link.style.fontSize = "14px";
			link.style.textDecoration = "none";
		}
	});

	// =====================invitation============================
	//
	//
	//
	//
	//
	//
	//
	//

	var selection_color_class = document.querySelectorAll(".tword_color_selector");
	chrome.storage.sync.get(["selectionColor"], function (result) {
		var selectionColor = result.selectionColor;
		if (selectionColor !== undefined) {
			selection_color_class.forEach(function (radio) {
				if (radio.value === selectionColor.toString()) {
					radio.checked = true;
				}
			});
		} else {
			var defaultRadio = document.getElementById("tword_color_option_1");
			if (defaultRadio) {
				defaultRadio.checked = true;
			}
		}
	});

	theme.addEventListener("change", function () {
		var darkThemeEnabled = theme.checked;
		var obj = { darkThemeEnabled: darkThemeEnabled };
		chrome.storage.sync.set(obj, function () {});
		if (darkThemeEnabled) {
			imbut.style.backgroundColor = "#383838";
			imbut.style.color = "white";
		} else {
			imbut.style.backgroundColor = "#ecf1f7";
			imbut.style.color = "#336fee";
		}
	});

	font_size.addEventListener("change", function () {
		chrome.storage.sync.set({ fontSize: font_size.value });
	});

	selection_color_class.forEach(function (radio) {
		radio.addEventListener("change", function () {
			chrome.storage.sync.set({ selectionColor: this.value });
		});
	});

	copykeys.addEventListener("change", function () {
		var copyKeysEnabled = copykeys.checked;
		var obj = { copyKeysEnabled: copyKeysEnabled };
		chrome.storage.sync.set(obj, function () {});
	});

	// ==============================================================================

	var twex = document.getElementById("tword_export");
	twex.addEventListener("click", function () {
		chrome.storage.sync.get(twordTextIDs, function (result) {
			const values = {};
			twordTextIDs.forEach((id) => {
				if (result[id]) {
					values[id] = result[id];
				}
			});

			const jsonString = JSON.stringify(values, null, 2);
			const blob = new Blob([jsonString], { type: "application/json" });
			const url = URL.createObjectURL(blob);
			const a = document.createElement("a");
			a.href = url;
			a.download = "TWord_exported.json";
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			URL.revokeObjectURL(url);
		});
	});

	var twim = document.getElementById("tword_import");
	twim.addEventListener("click", function () {
		const input = document.createElement("input");
		input.type = "file";
		input.accept = ".json";

		input.addEventListener("change", function (event) {
			const file = event.target.files[0];
			if (file) {
				const reader = new FileReader();
				reader.onload = function (e) {
					try {
						const jsonData = JSON.parse(e.target.result);
						const userConfirmed = window.confirm(
							"Вы уверены, что хотите импортировать данные из этого файла?\nВсе не пустые окошки донора будут подставлены взамен ваших.\n\nРекомендую сначала сделать экспорт."
						);

						if (!userConfirmed) {
							return;
						}
						const itemsToSave = {};
						for (const [key, value] of Object.entries(jsonData)) {
							if (value) {
								itemsToSave[key] = value;
							}
						}
						chrome.storage.sync.set(itemsToSave, function () {
							alert("Данные успешно импортированы");
						});
					} catch (error) {
						alert("Ошибка при парсинге JSON:", error);
					}
				};
				reader.readAsText(file);
			}
		});
		input.click();
	});
});
