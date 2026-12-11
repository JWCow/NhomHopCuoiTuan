const App = (() => {
    let currentLanguage = "vi";
    let currentTheme = localStorage.getItem("theme") || "dark";
    let outlines = [];
    let outlines_en = [];
    let congregations = [];
    let songs = [];
    let toastTimer = null;
    let copyBtnTimer = null;

    const translations = {
        vi: {
            // UI elements
            appTitle: "✨ Tạo Thông Báo DVCC",
            thisWeekHeading: "Thông tin tuần này",
            notesHeading: "Ghi chú",
            nextWeekHeading: "Tuần tới",
            previewTitle: "Xem trước tin nhắn",
            liveBadge: "Tự động cập nhật",
            dateLabel: "📅 Ngày",
            openingSongLabel: "🎵 Bài hát mở đầu",
            songPlaceholder: "Tìm số hoặc tên bài hát...",
            outlineNumLabel: "📖 Số dàn bài",
            outlinePlaceholder: "Tìm số hoặc tựa đề dàn bài...",
            talkTitleLabel: "📖 Tựa đề bài DVCC",
            talkTitlePlaceholder: "Tự điền khi chọn dàn bài hoặc nhập tùy chỉnh",
            speakerLabel: "🎤 Diễn giả",
            speakerPlaceholder: "VD: Anh Nhân",
            congregationLabel: "🏛️ Hội thánh",
            congregationPlaceholder: "Tìm hoặc nhập tên hội thánh...",
            prayerLabel: "🙏 Cầu nguyện kết thúc",
            yesOption: "Có",
            noOption: "Không",
            imagesLabel: "🖼️ Có hình ảnh không",
            nextOutlineNumLabel: "⏭️ Số dàn bài tuần tới",
            nextTalkTitleLabel: "📖 Tựa đề DVCC tuần tới",
            nextTalkTitlePlaceholder: "Tùy chọn — bỏ trống nếu chưa có",
            copyBtn: "📋 Sao chép tin nhắn",
            copiedBtn: "✅ Đã sao chép!",
            resetBtn: "↺ Xóa",
            langBtn: "🌐 English",
            noMatches: "Không tìm thấy — giữ nguyên nội dung bạn nhập",

            // Generated message parts (Option C)
            greeting: "👋 Chào các anh!",
            meetingHeader: "📅 NHÓM HỌP NGÀY",
            songPrefix: "• Bài hát:",
            speakerPrefix: "• Diễn giả:",
            talkPrefix: "• DVCC:",
            notesHeader: "📝 GHI CHÚ",
            closingPrayerPrefix: "• Cầu nguyện kết thúc:",
            imagesYes: "• Hình ảnh: Đã tải lên Email HT ✅",
            imagesNo: "• Hình ảnh: Không có hình ảnh 🚫",
            nextWeekHeader: "⏭️ TUẦN TỚI",
            thanks: "Cảm ơn các anh.",

            // Feedback
            copySuccess: "Đã sao chép tin nhắn vào clipboard!",
            copyError: "Không thể sao chép tin nhắn. Vui lòng thử lại!",
            resetSuccess: "Đã đặt lại biểu mẫu.",
        },
        en: {
            // UI elements
            appTitle: "✨ Public Talk Announcer",
            thisWeekHeading: "This Week's Meeting",
            notesHeading: "Notes",
            nextWeekHeading: "Next Week",
            previewTitle: "Message Preview",
            liveBadge: "Live",
            dateLabel: "📅 Date",
            openingSongLabel: "🎵 Opening Song",
            songPlaceholder: "Search song number or title...",
            outlineNumLabel: "📖 Outline Number",
            outlinePlaceholder: "Search outline number or title...",
            talkTitleLabel: "📖 Public Talk Title",
            talkTitlePlaceholder: "Auto-filled from outline or type custom",
            speakerLabel: "🎤 Speaker",
            speakerPlaceholder: "e.g. Brother Nhan",
            congregationLabel: "🏛️ Congregation",
            congregationPlaceholder: "Search or type congregation...",
            prayerLabel: "🙏 Closing Prayer",
            yesOption: "Yes",
            noOption: "No",
            imagesLabel: "🖼️ Images",
            nextOutlineNumLabel: "⏭️ Next Week's Outline",
            nextTalkTitleLabel: "📖 Next Week's Talk Title",
            nextTalkTitlePlaceholder: "Optional — leave blank to omit",
            copyBtn: "📋 Copy Message",
            copiedBtn: "✅ Copied!",
            resetBtn: "↺ Clear",
            langBtn: "🌐 Tiếng Việt",
            noMatches: "No matches — using your custom text",

            // Generated message parts (Option C)
            greeting: "👋 Hello brothers!",
            meetingHeader: "📅 MEETING ON",
            songPrefix: "• Song:",
            speakerPrefix: "• Speaker:",
            talkPrefix: "• Public Talk:",
            notesHeader: "📝 NOTES",
            closingPrayerPrefix: "• Closing prayer:",
            imagesYes: "• Images: Uploaded to Congregation Email ✅",
            imagesNo: "• Images: No images 🚫",
            nextWeekHeader: "⏭️ NEXT WEEK",
            thanks: "Thank you brothers.",

            // Feedback
            copySuccess: "Message copied to clipboard!",
            copyError: "Could not copy message. Please try again!",
            resetSuccess: "Form cleared.",
        }
    };

    const DOM = {
        themeBtn: document.getElementById("themeBtn"),
        langBtn: document.getElementById("langBtn"),
        appTitle: document.getElementById("appTitle"),
        thisWeekHeading: document.getElementById("thisWeekHeading"),
        notesHeading: document.getElementById("notesHeading"),
        nextWeekHeading: document.getElementById("nextWeekHeading"),
        previewTitle: document.getElementById("previewTitle"),
        liveBadge: document.getElementById("liveBadge"),
        dateLabel: document.getElementById("dateLabel"),
        date: document.getElementById("date"),
        openingSongLabel: document.getElementById("openingSongLabel"),
        songSearch: document.getElementById("songSearch"),
        songDropdown: document.getElementById("songDropdown"),
        songNumber: document.getElementById("songNumber"),
        outlineNumLabel: document.getElementById("outlineNumLabel"),
        outlineSearch: document.getElementById("outlineSearch"),
        outlineDropdown: document.getElementById("outlineDropdown"),
        outlineNumber: document.getElementById("outlineNumber"),
        talkTitleLabel: document.getElementById("talkTitleLabel"),
        talkTitle: document.getElementById("talkTitle"),
        speakerLabel: document.getElementById("speakerLabel"),
        speaker: document.getElementById("speaker"),
        congregationLabel: document.getElementById("congregationLabel"),
        congregationSearch: document.getElementById("congregationSearch"),
        congregationDropdown: document.getElementById("congregationDropdown"),
        prayerLabel: document.getElementById("prayerLabel"),
        prayerConfirm: document.getElementById("prayerConfirm"),
        imagesLabel: document.getElementById("imagesLabel"),
        imagesConfirm: document.getElementById("imagesConfirm"),
        nextOutlineNumLabel: document.getElementById("nextOutlineNumLabel"),
        nextOutlineSearch: document.getElementById("nextOutlineSearch"),
        nextOutlineDropdown: document.getElementById("nextOutlineDropdown"),
        nextOutlineNumber: document.getElementById("nextOutlineNumber"),
        nextTalkTitleLabel: document.getElementById("nextTalkTitleLabel"),
        nextTalkTitle: document.getElementById("nextTalkTitle"),
        copyBtn: document.getElementById("copyBtn"),
        resetBtn: document.getElementById("resetBtn"),
        preview: document.getElementById("preview"),
        toast: document.getElementById("toast"),
    };

    function normalizeText(str) {
        return (str || "")
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/đ/g, "d");
    }

    function getUpcomingSaturday() {
        const now = new Date();
        const dayOfWeek = now.getDay(); // 0 = Sun, 6 = Sat
        const daysUntilSat = (6 - dayOfWeek + 7) % 7;
        const sat = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilSat);
        const yyyy = sat.getFullYear();
        const mm = String(sat.getMonth() + 1).padStart(2, "0");
        const dd = String(sat.getDate()).padStart(2, "0");
        return `${yyyy}-${mm}-${dd}`;
    }

    function showToast(message) {
        DOM.toast.textContent = message;
        DOM.toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            DOM.toast.classList.remove("show");
        }, 2200);
    }

    function applyTheme(theme) {
        currentTheme = theme;
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
        DOM.themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
        DOM.themeBtn.title = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    }

    function toggleTheme() {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
    }

    function formatDate(date) {
        if (!date) return "";
        const [year, month, day] = date.split("-");
        if (currentLanguage === "en") {
            return `${month}/${day}/${year}`;
        }
        return `${day}/${month}/${year}`;
    }

    function updateLanguageUI() {
        const t = translations[currentLanguage];

        DOM.langBtn.textContent = t.langBtn;
        DOM.appTitle.textContent = t.appTitle;
        DOM.thisWeekHeading.textContent = t.thisWeekHeading;
        DOM.notesHeading.textContent = t.notesHeading;
        DOM.nextWeekHeading.textContent = t.nextWeekHeading;
        DOM.previewTitle.textContent = t.previewTitle;
        DOM.liveBadge.textContent = t.liveBadge;
        DOM.dateLabel.textContent = t.dateLabel;
        DOM.openingSongLabel.textContent = t.openingSongLabel;
        DOM.outlineNumLabel.textContent = t.outlineNumLabel;
        DOM.talkTitleLabel.textContent = t.talkTitleLabel;
        DOM.speakerLabel.textContent = t.speakerLabel;
        DOM.congregationLabel.textContent = t.congregationLabel;
        DOM.prayerLabel.textContent = t.prayerLabel;
        DOM.imagesLabel.textContent = t.imagesLabel;
        DOM.nextOutlineNumLabel.textContent = t.nextOutlineNumLabel;
        DOM.nextTalkTitleLabel.textContent = t.nextTalkTitleLabel;
        DOM.copyBtn.textContent = t.copyBtn;
        DOM.resetBtn.textContent = t.resetBtn;

        DOM.songSearch.placeholder = t.songPlaceholder;
        DOM.outlineSearch.placeholder = t.outlinePlaceholder;
        DOM.talkTitle.placeholder = t.talkTitlePlaceholder;
        DOM.speaker.placeholder = t.speakerPlaceholder;
        DOM.congregationSearch.placeholder = t.congregationPlaceholder;
        DOM.nextOutlineSearch.placeholder = t.outlinePlaceholder;
        DOM.nextTalkTitle.placeholder = t.nextTalkTitlePlaceholder;

        Array.from(DOM.prayerConfirm.options).forEach((opt) => {
            opt.textContent = opt.value === "Có" ? t.yesOption : t.noOption;
        });
        Array.from(DOM.imagesConfirm.options).forEach((opt) => {
            opt.textContent = opt.value === "Có" ? t.yesOption : t.noOption;
        });

        // Refresh displayed song / outline titles if a standard item is selected
        if (DOM.songNumber.value) {
            const matchedSong = songs.find((s) => s.number === DOM.songNumber.value);
            if (matchedSong) {
                const title = currentLanguage === "vi" ? matchedSong.title_vi : matchedSong.title_en;
                DOM.songSearch.value = `${matchedSong.number} - ${title}`;
            }
        }
        const currentOutlines = currentLanguage === "vi" ? outlines : outlines_en;
        if (DOM.outlineNumber.value) {
            const matched = currentOutlines.find((o) => o.number === DOM.outlineNumber.value);
            if (matched) {
                DOM.outlineSearch.value = `${matched.number} - ${matched.title}`;
                DOM.talkTitle.value = matched.title;
            }
        }
        if (DOM.nextOutlineNumber.value) {
            const matchedNext = currentOutlines.find((o) => o.number === DOM.nextOutlineNumber.value);
            if (matchedNext) {
                DOM.nextOutlineSearch.value = `${matchedNext.number} - ${matchedNext.title}`;
                DOM.nextTalkTitle.value = matchedNext.title;
            }
        }

        generateMessage();
    }

    function toggleLanguage() {
        currentLanguage = currentLanguage === "vi" ? "en" : "vi";
        document.documentElement.lang = currentLanguage;
        updateLanguageUI();
    }

    function generateMessage() {
        const t = translations[currentLanguage];

        const date = formatDate(DOM.date.value);
        const songNum = DOM.songNumber.value.trim();
        const songObj = songs.find((s) => s.number === songNum);
        const songTitle = songObj
            ? (currentLanguage === "vi" ? songObj.title_vi : songObj.title_en)
            : "";

        let songLineValue = "";
        if (songNum && songTitle) {
            songLineValue = `${songNum} - "${songTitle}"`;
        } else if (DOM.songSearch.value.trim()) {
            songLineValue = DOM.songSearch.value.trim();
        }

        const speaker = DOM.speaker.value.trim();
        const congregation = DOM.congregationSearch.value.trim();
        let speakerLineValue = speaker;
        if (speaker && congregation) {
            speakerLineValue = `${speaker} – ${congregation}`;
        } else if (congregation) {
            speakerLineValue = congregation;
        }

        const outlineNum = DOM.outlineNumber.value.trim();
        const talkTitle = DOM.talkTitle.value.trim();
        let talkLineValue = "";
        if (outlineNum && talkTitle) {
            talkLineValue = `${outlineNum} - "${talkTitle}"`;
        } else if (talkTitle) {
            talkLineValue = `"${talkTitle}"`;
        } else if (outlineNum) {
            talkLineValue = outlineNum;
        }

        const prayerConfirm = DOM.prayerConfirm.value;
        const prayerEmoji = prayerConfirm === "Có" ? "✅" : "❌";
        const prayerText = prayerConfirm === "Có" ? t.yesOption : t.noOption;

        const imagesLine = DOM.imagesConfirm.value === "Có" ? t.imagesYes : t.imagesNo;

        const nextOutlineNum = DOM.nextOutlineNumber.value.trim();
        const nextTalkTitle = DOM.nextTalkTitle.value.trim();
        let nextTalkLineValue = "";
        if (nextOutlineNum && nextTalkTitle) {
            nextTalkLineValue = `${nextOutlineNum} - "${nextTalkTitle}"`;
        } else if (nextTalkTitle) {
            nextTalkLineValue = `"${nextTalkTitle}"`;
        } else if (nextOutlineNum) {
            nextTalkLineValue = nextOutlineNum;
        }

        const lines = [
            t.greeting,
            "",
            `${t.meetingHeader}${date ? " " + date : ""}`,
            `${t.songPrefix}${songLineValue ? " " + songLineValue : ""}`,
            `${t.speakerPrefix}${speakerLineValue ? " " + speakerLineValue : ""}`,
            `${t.talkPrefix}${talkLineValue ? " " + talkLineValue : ""}`,
            "",
            t.notesHeader,
            `${t.closingPrayerPrefix} ${prayerText} ${prayerEmoji}`,
            imagesLine,
        ];

        if (nextTalkLineValue) {
            lines.push("", t.nextWeekHeader, `${t.talkPrefix} ${nextTalkLineValue}`);
        }

        lines.push("", t.thanks);

        DOM.preview.textContent = lines.join("\n");
    }

    function copyToClipboard() {
        const text = DOM.preview.textContent;
        const t = translations[currentLanguage];

        navigator.clipboard.writeText(text).then(() => {
            DOM.copyBtn.textContent = t.copiedBtn;
            DOM.copyBtn.classList.add("copied");
            showToast(t.copySuccess);

            clearTimeout(copyBtnTimer);
            copyBtnTimer = setTimeout(() => {
                DOM.copyBtn.textContent = translations[currentLanguage].copyBtn;
                DOM.copyBtn.classList.remove("copied");
            }, 1800);
        }).catch((err) => {
            console.error("Copy failed:", err);
            showToast(t.copyError);
        });
    }

    function resetForm() {
        DOM.date.value = getUpcomingSaturday();
        DOM.songSearch.value = "";
        DOM.songNumber.value = "";
        DOM.outlineSearch.value = "";
        DOM.outlineNumber.value = "";
        DOM.talkTitle.value = "";
        DOM.speaker.value = "";
        DOM.congregationSearch.value = "";
        DOM.prayerConfirm.value = "Có";
        DOM.imagesConfirm.value = "Không";
        DOM.nextOutlineSearch.value = "";
        DOM.nextOutlineNumber.value = "";
        DOM.nextTalkTitle.value = "";

        generateMessage();
        showToast(translations[currentLanguage].resetSuccess);
    }

    // Searchable Combobox helper
    function setupCombobox({ input, dropdown, getItems, onSelect, onRawInput }) {
        let activeIndex = -1;
        let currentFiltered = [];

        function close() {
            dropdown.classList.remove("open");
            input.setAttribute("aria-expanded", "false");
            activeIndex = -1;
        }

        function render(query) {
            const normQuery = normalizeText(query.trim());
            const items = getItems();
            currentFiltered = normQuery
                ? items.filter((item) => normalizeText(item.searchText).includes(normQuery))
                : items;

            dropdown.innerHTML = "";
            activeIndex = -1;

            if (currentFiltered.length === 0) {
                const empty = document.createElement("div");
                empty.className = "combobox-empty";
                empty.textContent = translations[currentLanguage].noMatches;
                dropdown.appendChild(empty);
            } else {
                currentFiltered.slice(0, 60).forEach((item, idx) => {
                    const div = document.createElement("div");
                    div.className = "combobox-option";
                    div.setAttribute("role", "option");
                    div.textContent = item.label;
                    div.addEventListener("mousedown", (e) => {
                        e.preventDefault();
                        onSelect(item);
                        close();
                        generateMessage();
                    });
                    div.dataset.index = idx;
                    dropdown.appendChild(div);
                });
            }

            dropdown.classList.add("open");
            input.setAttribute("aria-expanded", "true");
        }

        function updateActive(options) {
            options.forEach((opt, i) => {
                opt.classList.toggle("active", i === activeIndex);
            });
            if (activeIndex >= 0 && options[activeIndex]) {
                options[activeIndex].scrollIntoView({ block: "nearest" });
            }
        }

        input.addEventListener("focus", () => render(input.value));
        input.addEventListener("input", () => {
            if (onRawInput) onRawInput(input.value);
            render(input.value);
            generateMessage();
        });
        input.addEventListener("blur", () => {
            setTimeout(close, 120);
        });
        input.addEventListener("keydown", (e) => {
            if (!dropdown.classList.contains("open")) return;
            const options = dropdown.querySelectorAll(".combobox-option");
            if (options.length === 0) return;

            if (e.key === "ArrowDown") {
                e.preventDefault();
                activeIndex = (activeIndex + 1) % options.length;
                updateActive(options);
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                activeIndex = (activeIndex - 1 + options.length) % options.length;
                updateActive(options);
            } else if (e.key === "Enter" && activeIndex >= 0) {
                e.preventDefault();
                const chosen = currentFiltered[activeIndex];
                if (chosen) {
                    onSelect(chosen);
                    close();
                    generateMessage();
                }
            } else if (e.key === "Escape") {
                close();
            }
        });
    }

    async function loadData() {
        try {
            const [outlinesRes, outlinesEnRes, congregationsRes, songsRes] = await Promise.all([
                fetch("outlines.json"),
                fetch("outlines_en.json"),
                fetch("congregations.json"),
                fetch("songs.json"),
            ]);

            const [outlinesData, outlinesEnData, congregationsData, songsData] = await Promise.all([
                outlinesRes.json(),
                outlinesEnRes.json(),
                congregationsRes.json(),
                songsRes.json(),
            ]);

            outlines = outlinesData.outlines || [];
            outlines_en = outlinesEnData.outlines || [];
            congregations = congregationsData.congregations || [];
            songs = songsData.songs || [];
        } catch (error) {
            console.error("Error loading data:", error);
        }
    }

    function attachEvents() {
        DOM.themeBtn.addEventListener("click", toggleTheme);
        DOM.langBtn.addEventListener("click", toggleLanguage);
        DOM.copyBtn.addEventListener("click", copyToClipboard);
        DOM.resetBtn.addEventListener("click", resetForm);

        // Live preview on standard inputs
        [DOM.date, DOM.talkTitle, DOM.speaker, DOM.nextTalkTitle].forEach((el) => {
            el.addEventListener("input", generateMessage);
        });
        [DOM.date, DOM.prayerConfirm, DOM.imagesConfirm].forEach((el) => {
            el.addEventListener("change", generateMessage);
        });

        // Searchable comboboxes
        setupCombobox({
            input: DOM.songSearch,
            dropdown: DOM.songDropdown,
            getItems: () =>
                songs.map((s) => {
                    const title = currentLanguage === "vi" ? s.title_vi : s.title_en;
                    return {
                        value: s.number,
                        label: `${s.number.padStart(3, "0")} - ${title}`,
                        display: `${s.number} - ${title}`,
                        searchText: `${s.number} ${s.title_vi} ${s.title_en}`,
                    };
                }),
            onSelect: (item) => {
                DOM.songNumber.value = item.value;
                DOM.songSearch.value = item.display;
            },
            onRawInput: (val) => {
                const trimmed = val.trim();
                const exact = songs.find((s) => s.number === trimmed);
                DOM.songNumber.value = exact ? exact.number : "";
            },
        });

        setupCombobox({
            input: DOM.outlineSearch,
            dropdown: DOM.outlineDropdown,
            getItems: () => {
                const list = currentLanguage === "vi" ? outlines : outlines_en;
                return list.map((o) => ({
                    value: o.number,
                    title: o.title,
                    label: `${o.number.padStart(3, "0")} - ${o.title}`,
                    display: `${o.number} - ${o.title}`,
                    searchText: `${o.number} ${o.title}`,
                }));
            },
            onSelect: (item) => {
                DOM.outlineNumber.value = item.value;
                DOM.outlineSearch.value = item.display;
                DOM.talkTitle.value = item.title;
            },
            onRawInput: (val) => {
                const match = val.trim().match(/^(\d+)/);
                DOM.outlineNumber.value = match ? match[1] : "";
            },
        });

        setupCombobox({
            input: DOM.nextOutlineSearch,
            dropdown: DOM.nextOutlineDropdown,
            getItems: () => {
                const list = currentLanguage === "vi" ? outlines : outlines_en;
                return list.map((o) => ({
                    value: o.number,
                    title: o.title,
                    label: `${o.number.padStart(3, "0")} - ${o.title}`,
                    display: `${o.number} - ${o.title}`,
                    searchText: `${o.number} ${o.title}`,
                }));
            },
            onSelect: (item) => {
                DOM.nextOutlineNumber.value = item.value;
                DOM.nextOutlineSearch.value = item.display;
                DOM.nextTalkTitle.value = item.title;
            },
            onRawInput: (val) => {
                const match = val.trim().match(/^(\d+)/);
                DOM.nextOutlineNumber.value = match ? match[1] : "";
            },
        });

        setupCombobox({
            input: DOM.congregationSearch,
            dropdown: DOM.congregationDropdown,
            getItems: () =>
                congregations.map((c) => ({
                    value: c.name,
                    label: c.name,
                    searchText: c.name,
                })),
            onSelect: (item) => {
                DOM.congregationSearch.value = item.value;
            },
        });
    }

    function init() {
        applyTheme(currentTheme);
        DOM.date.value = getUpcomingSaturday();
        updateLanguageUI();
        attachEvents();
        loadData();
    }

    return {
        init,
    };
})();

document.addEventListener("DOMContentLoaded", App.init);
