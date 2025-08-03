document.addEventListener("DOMContentLoaded", function () {
	clearLog();
	sendLog("Расширение открывается");
	var twordTextIDs = [];
	for (var i = 0; i < 136; i++) {
		twordTextIDs.push(`tword_textArea_${i}`);
	}

	var twordCopyIDs = [];
	for (var i = 0; i < 136; i++) {
		twordCopyIDs.push(`tword_button_copy_${i}`);
	}

	var twordCloseIDs = ["tword_button_close_0"];

	if (chrome.storage) {
		//
		//

		const sw = window.screen.width;
		const sh = window.screen.height;
		let k = 0.8;
		pst = 1 - k * (1 - Math.min(900, sh) / 900);
		adaptationDone = false;

		function displayScreenSize() {
			if (pst < 1) {
				var tbody = document.querySelector(".tword_body");
				const tbodyWidth = tbody.offsetWidth;
				const tbodyHeight = tbody.offsetHeight;
				var but = document.querySelectorAll(".tword_button_copy");
				var butWidth = but[0].offsetWidth;
				var gb = document.querySelectorAll(".tword_groupBox");
				var gbunf = document.querySelectorAll(".tword_groupBox_under_flat");
				var gbuni = document.querySelector(".tword_groupBox_under_input");
				const gbunfHeight = gbunf[0].offsetHeight;
				const gbuniHeight = gbuni.offsetHeight;

				var gbm = document.querySelector(".tword_groupBox_main");
				var gbup = document.querySelector(".tword_groupBox_upper");
				var mbut = document.querySelector(".tword_buttons_container");
				const mbutWidth = mbut.offsetWidth;

				but.forEach(function (i) {
					i.style.width = butWidth * pst + "px";
				});

				if (!adaptationDone) {
					tbody.style.width = tbodyWidth * pst + "px";
					tbody.style.height = tbodyHeight * pst + "px";
					var body = document.body;
					body.classList.add("tword_textArea_small");
					chrome.storage.sync.set({ fontSize: "10" });
					gb.forEach(function (i) {
						i.style.margin = 10 * pst + "px";
					});
					gbunf.forEach(function (i) {
						i.style.height = gbunfHeight * pst + "px";
					});
					gbm.style.margin = 10 * pst + "px";
					gbup.style.margin = 10 * pst + "px";
					gbuni.style.height = gbuniHeight * pst * +"px";
					mbut.style.width = mbutWidth * pst + "px";
					adaptationDone = true;
				}
			}
		}
		displayScreenSize();

		// // принудительный экспорт
		// chrome.storage.local.get(twordTextIDs, function (result) {
		// 	const values = {};
		// 	twordTextIDs.forEach((id) => {
		// 		if (result[id]) {
		// 			values[id] = result[id];
		// 		}
		// 	});

		// 	const jsonString = JSON.stringify(values, null, 2);
		// 	const blobJson = new Blob([jsonString], { type: "application/json" });
		// 	const urlJson = URL.createObjectURL(blobJson);
		// 	const aJson = document.createElement("a");
		// 	aJson.href = urlJson;
		// 	aJson.download = "TWord_exported.json";
		// 	document.body.appendChild(aJson);
		// 	aJson.click();
		// 	document.body.removeChild(aJson);
		// 	URL.revokeObjectURL(urlJson);

		// 	// Сохранение в TXT с 8 пустыми строками между объектами
		// 	const textString = Object.entries(values)
		// 		.map(([key, value]) => `${key}:\n${value}`)
		// 		.join("\n\n\n\n\n\n\n\n"); // 8 пустых строк
		// 	const blobTxt = new Blob([textString], { type: "text/plain" });
		// 	const urlTxt = URL.createObjectURL(blobTxt);
		// 	const aTxt = document.createElement("a");
		// 	aTxt.href = urlTxt;
		// 	aTxt.download = "TWord_exported.txt";
		// 	document.body.appendChild(aTxt);
		// 	aTxt.click();
		// 	document.body.removeChild(aTxt);
		// 	URL.revokeObjectURL(urlTxt);
		// });

		chrome.storage.sync.get(twordTextIDs, function (result) {
			twordTextIDs.forEach(function (textAreaId) {
				var textArea = document.getElementById(textAreaId);
				if (textArea && result[textAreaId]) {
					textArea.value = result[textAreaId];
				}
			});
		});

		chrome.storage.sync.get(["darkThemeEnabled"], function (result) {
			if (result.darkThemeEnabled !== undefined) {
				updateTheme(result.darkThemeEnabled);
			}
		});

		chrome.storage.sync.get(["fontSize"], function (result) {
			var body = document.body;
			var fontSize = result.fontSize;

			// body.classList.remove("tword_textArea_small", "tword_textArea_large");

			if (fontSize === "10") {
				body.classList.add("tword_textArea_small");
			} else if (fontSize === "14") {
				body.classList.add("tword_textArea_large");
			}
		});

		chrome.storage.sync.get(["selectionColor"], function (result) {
			var body = document.body;
			var selectionColor = result.selectionColor;
			// body.classList.remove("tword_selection_aqua", "tword_selection_mango");
			if (selectionColor === "2") {
				body.classList.add("tword_selection_aqua");
			} else if (selectionColor === "3") {
				body.classList.add("tword_selection_mango");
			}
		});

		// ====================================openCount===========================================

		chrome.storage.sync.get(["openCount"], (result) => {
			let oc = result.openCount || 0;
			oc += 1;
			sendLog(`Открыто ${oc} раз`);

			if (oc >= 1000) {
				// const overlay = document.createElement("div");
				// overlay.style.position = "fixed";
				// overlay.style.top = "0";
				// overlay.style.left = "0";
				// overlay.style.width = "100%";
				// overlay.style.height = "100%";
				// overlay.style.background = "rgba(0, 0, 0, 0.7)";
				// overlay.style.zIndex = "999";
				// document.body.appendChild(overlay);

				const onboarding = document.createElement("div");
				onboarding.style.position = "fixed";
				onboarding.style.top = "0";
				onboarding.style.right = "0";
				// onboarding.style.fontFamily = "NeueHaasUnica-Regular";
				// onboarding.style.transform = "translate(-50%, -50%)";
				onboarding.style.width = 232 * pst + "px";
				onboarding.style.height = 180 * pst + "px";
				onboarding.style.background = "white";
				onboarding.style.borderRadius = "15px";
				// onboarding.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
				onboarding.style.zIndex = "1000";

				// const img = document.createElement("img");
				// img.src = "assets/oper/oper.png";
				// img.style.width = 232 * pst + "px";
				// // img.style.position = "fixed";
				// // img.style.top = "0";
				// // img.style.right = "0";
				// // img.style.maxWidth = "20%";
				// // img.style.height = "auto";
				// img.style.borderRadius = "15px";
				// onboarding.appendChild(img);

				const contentDiv = document.createElement("div");
				contentDiv.style.margin = "0 auto";
				contentDiv.style.textAlign = "center";

				// заголовок
				const heading = document.createElement("h2");
				heading.style.fontFamily = "NeueHaasUnica-Regular";
				heading.innerHTML = "Нравится TWord?";

				heading.style.fontSize = 16 * pst + "px";

				// текст
				const text = document.createElement("div");
				text.style.fontFamily = "NeueHaasUnica-Regular";
				text.style.fontSize = 12 * pst + "px";
				text.innerHTML =
					'<a href="https://chromewebstore.google.com/detail/tword/cignacgbafmipkjnmakmbbmkhbmepccf" target="_blank" style="color: green; text-decoration: none;">Оцени</a> нас<br>И го к нам в <a href="https://t.me/robin_da_bot" target="_blank" style="color: green; text-decoration: none;">чатик</a>';

				// кнопка
				const buttonContainer = document.createElement("div");
				buttonContainer.style.display = "flex";
				buttonContainer.style.justifyContent = "center";
				buttonContainer.style.marginTop = 20 * pst + "px";

				const okButton = document.createElement("button");
				okButton.style.fontFamily = "NeueHaasUnica-Regular";
				okButton.id = "ok-button";
				okButton.textContent = "ацтань";

				// добавляем элементы в контейнер
				buttonContainer.appendChild(okButton);
				contentDiv.appendChild(heading);
				contentDiv.appendChild(text);
				contentDiv.appendChild(buttonContainer);

				onboarding.appendChild(contentDiv);
				document.body.appendChild(onboarding);

				okButton.addEventListener("click", () => {
					// document.body.removeChild(overlay);
					document.body.removeChild(onboarding);
					oc = 0; // сброс
					chrome.storage.sync.set({ openCount: oc }, () => {});
					sendLog(`Сброс`);
				});
			}
			chrome.storage.sync.set({ openCount: oc }, () => {});
		});

		// ====================================openCount===========================================

		// ==================================justInstalled=========================================

		chrome.storage.sync.get(["justInstalled"], (result) => {
			// result["justInstalled"] = true;
			if (result.justInstalled) {
				const overlay = document.createElement("div");
				overlay.style.position = "fixed";
				overlay.style.top = "0";
				overlay.style.left = "0";
				overlay.style.width = "100%";
				overlay.style.height = "100%";
				overlay.style.background = "rgba(0, 0, 0, 0.7)";
				overlay.style.zIndex = "999";
				document.body.appendChild(overlay);

				const onboarding = document.createElement("div");
				onboarding.style.position = "fixed";
				onboarding.style.top = "0";
				onboarding.style.right = "0";
				// onboarding.style.transform = "translate(-50%, -50%)";
				onboarding.style.width = 232 * pst + "px";
				onboarding.style.height = 440 * pst + "px";
				onboarding.style.background = "white";
				onboarding.style.borderRadius = "15px";
				// onboarding.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
				onboarding.style.zIndex = "1000";

				const img = document.createElement("img");
				img.src = "assets/welcome/pinme.png";
				img.style.width = 232 * pst + "px";
				// img.style.position = "fixed";
				// img.style.top = "0";
				// img.style.right = "0";
				// img.style.maxWidth = "20%";
				// img.style.height = "auto";
				img.style.borderRadius = "15px";
				onboarding.appendChild(img);

				const contentDiv = document.createElement("div");
				contentDiv.style.margin = "0 auto";
				contentDiv.style.textAlign = "center";

				// заголовок
				const heading = document.createElement("h2");
				heading.textContent = "Добро пожаловать!";
				heading.style.fontSize = 16 * pst + "px";

				// текст
				const text = document.createElement("div");
				text.style.fontSize = 12 * pst + "px";
				text.innerHTML = "1. Нажми на иконку сверху<br>2. Закрепи и настройся<br>(в настройках есть белая тема)";

				// кнопка
				const buttonContainer = document.createElement("div");
				buttonContainer.style.display = "flex";
				buttonContainer.style.justifyContent = "center";
				buttonContainer.style.marginTop = 20 * pst + "px";

				const okButton = document.createElement("button");
				okButton.id = "ok-button";
				okButton.textContent = "OK";

				// добавляем элементы в контейнер
				buttonContainer.appendChild(okButton);
				contentDiv.appendChild(heading);
				contentDiv.appendChild(text);
				contentDiv.appendChild(buttonContainer);

				onboarding.appendChild(contentDiv);
				document.body.appendChild(onboarding);

				okButton.addEventListener("click", () => {
					document.body.removeChild(overlay);
					document.body.removeChild(onboarding);
					chrome.storage.sync.set({ justInstalled: false });
				});
			}
		});

		// ==================================justInstalled=========================================

		// ==================================justUpdated=========================================

		// chrome.storage.sync.get(["justUpdated"], (result) => {
		// 	// result["justUpdated"] = true;
		// 	if (result.justUpdated) {
		// 		const overlay = document.createElement("div");
		// 		overlay.style.position = "fixed";
		// 		overlay.style.top = "0";
		// 		overlay.style.left = "0";
		// 		overlay.style.width = "100%";
		// 		overlay.style.height = "100%";
		// 		overlay.style.background = "rgba(0, 0, 0, 0.7)";
		// 		overlay.style.zIndex = "999";
		// 		document.body.appendChild(overlay);

		// 		const onboarding = document.createElement("div");
		// 		onboarding.style.position = "fixed";
		// 		onboarding.style.top = "0";
		// 		onboarding.style.right = "0";
		// 		// onboarding.style.fontFamily = "NeueHaasUnica-Regular";
		// 		// onboarding.style.transform = "translate(-50%, -50%)";
		// 		onboarding.style.width = 232 * pst + "px";
		// 		onboarding.style.height = 180 * pst + "px";
		// 		// onboarding.style.background = "white";
		// 		onboarding.style.background = "#f1edea";
		// 		onboarding.style.borderRadius = "15px";
		// 		// onboarding.style.boxShadow = "0 0 10px rgba(0, 0, 0, 0.5)";
		// 		onboarding.style.zIndex = "1000";

		// 		// const img = document.createElement("img");
		// 		// img.src = "assets/oper/oper.png";
		// 		// img.style.width = 232 * pst + "px";
		// 		// // img.style.position = "fixed";
		// 		// // img.style.top = "0";
		// 		// // img.style.right = "0";
		// 		// // img.style.maxWidth = "20%";
		// 		// // img.style.height = "auto";
		// 		// img.style.borderRadius = "15px";
		// 		// onboarding.appendChild(img);

		// 		const contentDiv = document.createElement("div");
		// 		contentDiv.style.margin = "0 auto";
		// 		contentDiv.style.textAlign = "center";

		// 		// заголовок
		// 		const heading = document.createElement("h2");
		// 		heading.style.fontFamily = "NeueHaasUnica-Regular";
		// 		heading.textContent = "Если ты девушка, то с праздником!🤗";
		// 		heading.style.fontSize = 16 * pst + "px";

		// 		// текст
		// 		const text = document.createElement("div");
		// 		text.style.fontFamily = "NeueHaasUnica-Regular";
		// 		text.style.fontSize = 12 * pst + "px";
		// 		text.innerHTML = 'А если ты не ч👹рт, <br>го к нам в <a href="https://t.me/robin_da_bot" target="_blank">телегу</a>';

		// 		// кнопка
		// 		const buttonContainer = document.createElement("div");
		// 		buttonContainer.style.display = "flex";
		// 		buttonContainer.style.justifyContent = "center";
		// 		buttonContainer.style.marginTop = 20 * pst + "px";

		// 		const okButton = document.createElement("button");
		// 		okButton.style.fontFamily = "NeueHaasUnica-Regular";
		// 		okButton.id = "ok-button";
		// 		okButton.textContent = "дада";

		// 		// добавляем элементы в контейнер
		// 		buttonContainer.appendChild(okButton);
		// 		contentDiv.appendChild(heading);
		// 		contentDiv.appendChild(text);
		// 		contentDiv.appendChild(buttonContainer);

		// 		onboarding.appendChild(contentDiv);
		// 		document.body.appendChild(onboarding);

		// 		okButton.addEventListener("click", () => {
		// 			document.body.removeChild(overlay);
		// 			document.body.removeChild(onboarding);
		// 			chrome.storage.sync.set({ justUpdated: false });
		// 		});
		// 	}
		// });

		// ==================================justUpdated=========================================
	}

	// ======================================
	var searched = false;
	var inputField = document.querySelector(".tword_groupBox_under_input_self");
	inputField.addEventListener("keydown", function (event) {
		if (event.key === "Enter") {
			var allTextValues = {};
			changedTextAreas.forEach(function (textAreaId) {
				var textArea = document.getElementById(textAreaId);
				if (textArea) {
					allTextValues[textArea.id] = textArea.value;
				}
			});

			if (Object.keys(allTextValues).length > 0) {
				sendLog(`Сохраняем через поисковик: ${JSON.stringify(allTextValues, null, 2)}`);
				chrome.storage.sync.set(allTextValues);
			}
			changedTextAreas.clear();
			allTextValues = {};

			if (inputField.value) {
				sendLog(`Сохраняем через поисковик:`);
				searched = true;

				inputValue = inputField.value.toLowerCase();
				let searchOutput = {};

				chrome.storage.sync.get(twordTextIDs, function (result) {
					twordTextIDs.forEach(function (textAreaId) {
						if (result[textAreaId] && textAreaId != "tword_textArea_0") {
							if (result[textAreaId].toLowerCase().includes(inputValue)) {
								searchOutput[textAreaId] = result[textAreaId];
							}
							const groupBoxes = document.querySelectorAll(".tword_groupBox");
							const keys = Object.keys(searchOutput);

							groupBoxes.forEach((box, index) => {
								box.innerHTML = "";
								if (index < keys.length) {
									const textAreaId = keys[index];
									const textAreaValue = searchOutput[textAreaId];

									const newButton = document.createElement("button");
									num = parseInt(textAreaId.split("_")[textAreaId.split("_").length - 1]);
									newButton.id = `tword_button_copy_${num}`;
									newButton.className = "tword_button tword_button_copy";
									newButton.innerHTML = `<img class="tword_icon" src="assets/svg/tuiIconCopyLarge.svg" alt="Copy" />`;

									const newTextArea = document.createElement("textarea");
									newTextArea.id = textAreaId;
									newTextArea.className = "tword_textArea";
									newTextArea.value = textAreaValue;

									box.innerHTML = "";
									box.appendChild(newButton);
									box.appendChild(newTextArea);

									newButton.addEventListener("click", function () {
										copyText(newTextArea);
									});

									newTextArea.addEventListener("input", function () {
										if (!changedTextAreas.has(textAreaId)) {
											changedTextAreas.add(textAreaId);
										}
									});
								}
							});
						}
					});
				});
			} else {
				if (searched) {
					switchPage("searched");
					searched = false;
				}
			}
		}
	});

	// ================================

	var forwardButton = document.querySelector(".tword_button_under_forward");
	forwardButton.addEventListener("click", function () {
		switchPage("forward");
	});

	var backButton = document.querySelector(".tword_button_under_back");
	backButton.addEventListener("click", function () {
		switchPage("back");
	});

	var numButtons = document.querySelectorAll('[class*="tword_button_under_"]');
	numButtons.forEach(function (button) {
		button.addEventListener("click", function () {
			var match = this.className.match(/tword_button_under_(\d+)/);
			if (match) {
				var pageNum = match[1];
				switchPage(pageNum);
			}
		});
	});

	let activePageKey = null;
	let lastKeyPressed = null;

	document.addEventListener("keyup", function (event) {
		if (event.key >= 0 && event.key <= 9) {
			if (lastKeyPressed === parseInt(event.key)) {
				lastKeyPressed = null;
			} else if (activePageKey === parseInt(event.key)) {
				if (lastKeyPressed != 0) {
					activePageKey = lastKeyPressed;
				} else {
					activePageKey = null;
				}
				lastKeyPressed = null;

				if (activePageKey !== null) {
					switchPage(activePageKey);
				}
			}
		}
	});

	var textAreaIndices = [
		[9, 10, 11, 4, 5, 6, 1, 2, 3],
		[24, 25, 26, 19, 20, 21, 16, 17, 18],
		[39, 40, 41, 34, 35, 36, 31, 32, 33],
		[54, 55, 56, 49, 50, 51, 46, 47, 48],
		[69, 70, 71, 64, 65, 66, 61, 62, 63],
		[84, 85, 86, 79, 80, 81, 76, 77, 78],
		[99, 100, 101, 94, 95, 96, 91, 92, 93],
		[114, 115, 116, 109, 110, 111, 106, 107, 108],
		[129, 130, 131, 124, 125, 126, 121, 122, 123],
	];

	document.addEventListener("keydown", function (event) {
		const activeElement = document.activeElement;
		if (activeElement.tagName === "TEXTAREA") {
			activePageKey = null;
			lastKeyPressed = null;
			return;
		} else if (activeElement.tagName === "INPUT") {
			activePageKey = null;
			lastKeyPressed = null;
			return;
		} else if (event.key === "ArrowRight") {
			switchPage("forward");
		} else if (event.key === "ArrowLeft") {
			switchPage("back");
		} else if (event.key === "Enter") {
			inputField.focus();
		} else {
			chrome.storage.sync.get("copyKeysEnabled", function (result) {
				if (event.key >= 0 && event.key <= totalPages) {
					if (activePageKey === null) {
						if (event.key != 0) {
							activePageKey = parseInt(event.key);
							switchPage(activePageKey);
						}
					} else if (event.key != activePageKey && event.key != lastKeyPressed) {
						lastKeyPressed = parseInt(event.key);
						if (!result["copyKeysEnabled"]) {
							return;
						} else {
							var textAreaIndex = null;
							var pressed = null;
							if (event.key != 0) {
								textAreaIndex = textAreaIndices[activePageKey - 1][lastKeyPressed - 1];
								pressed = lastKeyPressed;
							} else {
								textAreaIndex = textAreaIndices[activePageKey - 1][activePageKey - 1];
								pressed = activePageKey;
							}
							const twordTextAreaId = `tword_textArea_${textAreaIndex}`;
							const textArea = document.getElementById(twordTextAreaId);
							copyText(textArea);
							showImage(pressed);
						}
					}
				}
			});
		}
	});

	twordCopyIDs.forEach(function (copyButtonId, index) {
		var copyButton = document.getElementById(copyButtonId);
		var textArea = document.getElementById(twordTextIDs[index]);

		if (copyButton && textArea) {
			copyButton.addEventListener("click", function () {
				copyText(textArea);
			});
		}
	});

	twordCloseIDs.forEach(function (closeButtonId, index) {
		var closeButton = document.getElementById(closeButtonId);
		var textArea = document.getElementById(twordTextIDs[index]);

		if (closeButton && textArea) {
			closeButton.addEventListener("click", function () {
				clearText(textArea);
			});
		}
	});

	twordTextIDs.forEach(function (textAreaId) {
		var textArea = document.getElementById(textAreaId);
		if (textArea) {
			textArea.addEventListener("input", function () {
				if (!changedTextAreas.has(textAreaId)) {
					changedTextAreas.add(textAreaId);
					sendLog(`Добавлено в список под сохранение: ${textAreaId}`);
				}
			});
		}
	});

	document.addEventListener("visibilitychange", function () {
		if (document.visibilityState === "hidden" && changedTextAreas.size > 0) {
			sendLog("Расширение закрывается");
			var allTextValues = {};
			changedTextAreas.forEach(function (textAreaId) {
				var textArea = document.getElementById(textAreaId);
				if (textArea) {
					allTextValues[textArea.id] = textArea.value;
				} else {
					sendLog("Исключение 3");
				}
			});
			if (Object.keys(allTextValues).length > 0) {
				sendLog(`Отправка значений под сохранение вне функции: ${JSON.stringify(allTextValues, null, 2)}`);
				chrome.runtime.sendMessage({ action: "saveTextAreas", data: allTextValues });
			} else {
				sendLog("Исключение 2");
			}

			changedTextAreas.clear();
			allTextValues = {};
		} else {
			sendLog("Исключение 1");
		}
	});

	const imagePositions = [9, 10, 11, 4, 5, 6, 1, 2, 3];

	function showImage(key) {
		const imageElement = new Image();
		imageElement.src = "assets/svg/tuiIconCopyLarge.svg";
		imageElement.className = "tword_icon tword_abs";

		imageElement.onload = function () {
			let targetDiv;
			let num;
			if (typeof key === "number") {
				targetDiv = document.getElementById(`tword_groupBox_${imagePositions[key - 1]}`);
			} else {
				num = parseInt(key.split("_")[key.split("_").length - 1]);
				targetDiv = document.getElementById(`tword_groupBox_${num % 15}`);
			}
			console.log(key);
			console.log(num);
			targetDiv.appendChild(imageElement);
			imageElement.style.width = 100 * pst + "px";
			imageElement.style.height = 100 * pst + "px";
			imageElement.style.marginTop = 10 * pst + "px";
			imageElement.style.marginLeft = 35 * pst + "px";
			// imageElement.style.display = "block";
			imageElement.style.opacity = 0.4;
			imageElement.style.transition = "opacity 0.6s";

			requestAnimationFrame(() => {
				imageElement.style.opacity = 0;

				imageElement.addEventListener(
					"transitionend",
					() => {
						imageElement.remove();
					},
					{ once: true }
				);
			});
		};
	}

	var currentPage = 1;
	var totalPages = 9;

	function switchPage(action) {
		// console.log("switchPage");
		var numButtons = document.querySelectorAll(".tword_button_under_" + currentPage);
		const buttons = document.querySelectorAll(".tword_button");
		sendLog("Переключаем страницу");
		buttons.forEach((button) => {
			button.blur();
		});
		if (action === "forward") {
			if (currentPage < totalPages) {
				currentPage++;
			} else {
				return;
			}
		} else if (action === "back") {
			if (currentPage > 1) {
				currentPage--;
			} else {
				return;
			}
		} else if (action === "searched") {
		} else if (typeof action === "string") {
			if (currentPage != parseInt(action, 10)) {
				currentPage = parseInt(action, 10);
			} else {
				return;
			}
		} else if (typeof action === "number") {
			if (currentPage != action) {
				currentPage = action;
			} else {
				return;
			}
		}

		numButtons.forEach(function (i) {
			i.style.opacity = "1";
			i.style.cursor = "pointer";
		});

		//
		//
		//
		//

		saveAllChangedTextAreas(changedTextAreas);

		//
		//
		//
		//

		const groupBoxes = document.querySelectorAll(".tword_groupBox");
		chrome.storage.sync.get(twordTextIDs, function (result) {
			groupBoxes.forEach((box) => {
				const currentId = parseInt(box.id.split("_")[2]);
				const newId = currentId + 15 * (currentPage - 1);
				const newButton = document.createElement("button");

				newButton.id = `tword_button_copy_${newId}`;
				newButton.className = "tword_button tword_button_copy";
				newButton.innerHTML = `<img class="tword_icon" src="assets/svg/tuiIconCopyLarge.svg" alt="Copy" />`;

				const newTextArea = document.createElement("textarea");
				newTextArea.id = `tword_textArea_${newId}`;
				newTextArea.className = "tword_textArea";

				box.innerHTML = "";
				box.appendChild(newButton);
				box.appendChild(newTextArea);

				if (result[newTextArea.id]) {
					newTextArea.value = result[newTextArea.id];
				}

				newButton.addEventListener("click", function () {
					copyText(newTextArea);
				});

				//
				//
				//
				//
				//
				//

				newTextArea.addEventListener("input", function () {
					if (!changedTextAreas.has(newTextArea.id)) {
						changedTextAreas.add(newTextArea.id);
					}
				});

				//
				//
				//
				//
				//
				//
				//
			});
		});

		//
		//
		var numButtons = document.querySelectorAll(".tword_button_under_" + currentPage);
		numButtons.forEach(function (i) {
			i.style.opacity = "0";
			i.style.cursor = "default";
		});

		var backButton = document.querySelector(".tword_button_under_back");
		if (currentPage == 1) {
			backButton.style.opacity = "0";
			backButton.style.cursor = "default";
		} else {
			backButton.style.opacity = "1";
			backButton.style.cursor = "pointer";
		}
		var forwardButtons = document.querySelector(".tword_button_under_forward");
		if (currentPage == totalPages) {
			forwardButtons.style.opacity = "0";
			forwardButtons.style.cursor = "default";
		} else {
			forwardButtons.style.opacity = "1";
			forwardButtons.style.cursor = "pointer";
		}

		//pointerEvent не прописываем, ибо выделяются элементы при клике
	}

	var changedTextAreas = new Set();
	function saveAllChangedTextAreas(changedTextAreas) {
		var allTextValues = {};
		changedTextAreas.forEach(function (textAreaId) {
			var textArea = document.getElementById(textAreaId);
			if (textArea) {
				if (textArea.value) {
					allTextValues[textArea.id] = textArea.value;
				} else {
				}
			}
		});
		if (Object.keys(allTextValues).length > 0) {
			sendLog(`Отправка значений под сохранение: ${JSON.stringify(allTextValues, null, 2)}`);
			chrome.runtime.sendMessage({ action: "saveTextAreas", data: allTextValues });
		}

		changedTextAreas.clear();
		allTextValues = {};
	}

	function sendLog(message) {
		chrome.runtime.sendMessage({ log: message });
	}

	function clearLog() {
		chrome.runtime.sendMessage({ action: "clearLog" });
	}

	function copyText(textArea) {
		if (textArea) {
			navigator.clipboard.writeText(textArea.value);
		}
		// showImage(textArea.id);
		const buttons = document.querySelectorAll(".tword_button");
		buttons.forEach((button) => {
			button.blur();
		});
	}

	function clearText(textArea) {
		if (textArea) {
			textArea.value = "";
			chrome.storage.sync.remove(textArea.id, function () {});
		}
		const buttons = document.querySelectorAll(".tword_button");
		buttons.forEach((button) => {
			button.blur();
		});
	}

	function updateTheme(isDarkThemeEnabled) {
		var bodyElement = document.body;

		if (isDarkThemeEnabled) {
			// полезная практика при применении нескольких стилей
			// без необходимости менять порядок в css
			// bodyElement.classList.remove("tword_light_theme");
			// bodyElement.style.backgroundColor = "#121212";
		} else {
			bodyElement.classList.add("tword_light_theme");
			bodyElement.style.backgroundColor = "#fefefe";
		}
	}
});
