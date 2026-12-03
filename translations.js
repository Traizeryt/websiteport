(() => {
    const languages = [
        ['en', 'en', 'English'],
        ['fr', 'fr', 'Français'],
        ['ar', 'ar', 'العربية'],
        ['zh', 'zh-CN', '中文'],
        ['ru', 'ru', 'Русский'],
        ['pt-BR', 'pt-BR', 'Português (Brasil)'],
        ['it', 'it', 'Italiano'],
        ['es', 'es', 'Español'],
        ['de', 'de', 'Deutsch'],
        ['ja', 'ja', '日本語'],
        ['ko', 'ko', '한국어'],
    ];
    const localeNames = {
        en: 'en',
        fr: 'fr',
        ar: 'ar',
        zh: 'zh-CN',
        ru: 'ru',
        'pt-BR': 'pt-BR',
        it: 'it',
        es: 'es',
        de: 'de',
        ja: 'ja',
        ko: 'ko',
    };
    const fixedText = {
        fr: { Language: 'Langue', release: 'Publication', tag: 'Tag', commit: 'Commit', push: 'Push', Images: 'Images', Image: 'Image', Details: 'Détails', Repo: 'Dépôt', Update: 'Mise à jour', by: 'par', 'Loading recent activity…': "Chargement de l'activité récente…" },
        ar: { Language: 'اللغة', release: 'إصدار', tag: 'علامة', commit: 'Commit', push: 'Push', Images: 'الصور', Image: 'صورة', Details: 'التفاصيل', Repo: 'مستودع', Update: 'تحديث', by: 'بواسطة', 'Loading recent activity…': 'جارٍ تحميل النشاط الأخير…' },
        zh: { Language: '语言', release: '发布', tag: '标签', commit: '提交', push: '推送', Images: '图片', Image: '图片', Details: '详情', Repo: '仓库', Update: '更新', by: '由', 'Loading recent activity…': '正在加载最近的活动…' },
        ru: { Language: 'Язык', release: 'Релиз', tag: 'Тег', commit: 'Коммит', push: 'Push', Images: 'Изображения', Image: 'Изображение', Details: 'Подробности', Repo: 'Репозиторий', Update: 'Обновление', by: 'от', 'Loading recent activity…': 'Загрузка последних действий…' },
        'pt-BR': { Language: 'Idioma', release: 'Lançamento', tag: 'Tag', commit: 'Commit', push: 'Push', Images: 'Imagens', Image: 'Imagem', Details: 'Detalhes', Repo: 'Repositório', Update: 'Atualização', by: 'por', 'Loading recent activity…': 'Carregando atividade recente…' },
        it: { Language: 'Lingua', release: 'Release', tag: 'Tag', commit: 'Commit', push: 'Push', Images: 'Immagini', Image: 'Immagine', Details: 'Dettagli', Repo: 'Repository', Update: 'Aggiornamento', by: 'di', 'Loading recent activity…': 'Caricamento delle attività recenti…' },
        es: { Language: 'Idioma', release: 'Lanzamiento', tag: 'Etiqueta', commit: 'Commit', push: 'Push', Images: 'Imágenes', Image: 'Imagen', Details: 'Detalles', Repo: 'Repositorio', Update: 'Actualización', by: 'por', 'Loading recent activity…': 'Cargando actividad reciente…' },
        de: { Language: 'Sprache', release: 'Release', tag: 'Tag', commit: 'Commit', push: 'Push', Images: 'Bilder', Image: 'Bild', Details: 'Details', Repo: 'Repository', Update: 'Änderung', by: 'von', 'Loading recent activity…': 'Letzte Aktivitäten werden geladen…' },
        ja: { Language: '言語', release: 'リリース', tag: 'タグ', commit: 'コミット', push: 'Push', Images: '画像', Image: '画像', Details: '詳細', Repo: 'リポジトリ', Update: '更新', by: '投稿者', 'Loading recent activity…': '最近のアクティビティを読み込み中…' },
        ko: { Language: '언어', release: '릴리스', tag: '태그', commit: '커밋', push: 'Push', Images: '이미지', Image: '이미지', Details: '세부 정보', Repo: '저장소', Update: '업데이트', by: '작성자', 'Loading recent activity…': '최근 활동 불러오는 중…' },
    };
    const text = { en: {} };
    let locale = 'en';
    const translate = (source) => (text[locale] && text[locale][source]) || (fixedText[locale] && fixedText[locale][source]) || source;

    async function loadLocale(nextLocale) {
        if (nextLocale === 'en' || Object.prototype.hasOwnProperty.call(text, nextLocale)) return;
        const response = await fetch(`translations/${encodeURIComponent(nextLocale)}.json`, { cache: 'force-cache' });
        if (!response.ok) throw new Error(`Translation file returned HTTP ${response.status}`);
        const translations = await response.json();
        if (!translations || typeof translations !== 'object' || Array.isArray(translations)) {
            throw new Error('Translation file has an unsupported format');
        }
        text[nextLocale] = translations;
    }

    function originalText(node) {
        if (!Object.prototype.hasOwnProperty.call(node, '__bwOriginalText')) {
            node.__bwOriginalText = node.nodeValue;
        }
        return node.__bwOriginalText;
    }

    function applyStaticTranslations() {
        const documentElement = document.documentElement;
        documentElement.lang = localeNames[locale] || 'en';
        documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
        const pageTitle = document.querySelector('title');
        if (pageTitle) {
            const original = pageTitle.dataset.bwOriginal || pageTitle.textContent;
            pageTitle.dataset.bwOriginal = original;
            pageTitle.textContent = translate(original);
        }

        document.querySelectorAll('p').forEach((element) => {
            if (element.querySelector('a')) return;
            if (!Object.prototype.hasOwnProperty.call(element, '__bwOriginalHTML')) {
                element.__bwOriginalHTML = element.innerHTML;
                element.__bwOriginalText = element.textContent.replace(/\s+/g, ' ').trim();
            }
            element.innerHTML = element.__bwOriginalHTML;
            const localized = translate(element.__bwOriginalText);
            if (localized !== element.__bwOriginalText) element.textContent = localized;
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (node.parentElement.closest('.bw-language-switcher')) continue;
            const source = originalText(node).replace(/\s+/g, ' ').trim();
            if (!source) continue;
            const localized = translate(source);
            if (localized === source) continue;
            const leading = originalText(node).match(/^\s*/)[0];
            const trailing = originalText(node).match(/\s*$/)[0];
            node.nodeValue = `${leading}${localized}${trailing}`;
        }

        document.querySelectorAll('[title], [aria-label], [placeholder]').forEach((element) => {
            if (element.closest('.bw-language-switcher')) return;
            ['title', 'aria-label', 'placeholder'].forEach((attribute) => {
                if (!element.hasAttribute(attribute)) return;
                const key = `__bwOriginal_${attribute}`;
                if (!Object.prototype.hasOwnProperty.call(element, key)) {
                    element[key] = element.getAttribute(attribute);
                }
                element.setAttribute(attribute, translate(element[key]));
            });
        });
        document.querySelectorAll('meta[content]').forEach((element) => {
            if (!Object.prototype.hasOwnProperty.call(element, '__bwOriginalContent')) {
                element.__bwOriginalContent = element.getAttribute('content');
            }
            element.setAttribute('content', translate(element.__bwOriginalContent));
        });
    }

    function addLanguageSelector() {
        const submit = [...document.querySelectorAll('button')]
            .find((button) => button.textContent.replace(/\s+/g, ' ').trim().toUpperCase() === 'SUBMIT YOUR REPO');
        if (!submit || document.getElementById('buildwatch-language')) return;

        const host = submit.parentElement;
        host.classList.add('bw-language-host');
        const label = document.createElement('label');
        label.className = 'bw-language-switcher';
        label.htmlFor = 'buildwatch-language';
        label.textContent = translate('Language');

        const select = document.createElement('select');
        select.id = 'buildwatch-language';
        select.setAttribute('aria-label', translate('Language'));
        languages.forEach(([key, , name]) => {
            const option = document.createElement('option');
            option.value = key;
            option.textContent = name;
            select.appendChild(option);
        });
        select.value = locale;
        select.addEventListener('change', async () => {
            const requestedLocale = select.value;
            try {
                await loadLocale(requestedLocale);
                locale = requestedLocale;
                label.firstChild.nodeValue = translate('Language');
                select.setAttribute('aria-label', translate('Language'));
                applyStaticTranslations();
                window.dispatchEvent(new CustomEvent('buildwatch-language-change'));
                try {
                    window.localStorage.setItem('buildwatch-language', locale);
                } catch (error) {
                    console.error('Unable to save the selected BuildWatch language:', error);
                }
            } catch (error) {
                console.error(`Unable to load BuildWatch translations for ${requestedLocale}:`, error);
                select.value = locale;
            }
        });
        label.appendChild(select);
        host.appendChild(label);
    }

    window.BuildwatchI18n = {
        currentLocale: () => locale,
        localeName: () => localeNames[locale] || 'en',
        text: translate,
        project: (project) => {
            const localized = { ...project };
            ['desc', 'details'].forEach((field) => {
                if (typeof localized[field] === 'string') localized[field] = translate(localized[field]);
            });
            ['pros', 'cons'].forEach((field) => {
                if (Array.isArray(localized[field])) localized[field] = localized[field].map(translate);
            });
            return localized;
        },
        applyStaticTranslations,
    };

    window.BuildwatchI18nReady = (async () => {
        let savedLocale = 'en';
        try {
            savedLocale = window.localStorage.getItem('buildwatch-language') || 'en';
        } catch (error) {
            console.error('Unable to read the saved BuildWatch language:', error);
        }
        if (!languages.some(([key]) => key === savedLocale)) savedLocale = 'en';
        try {
            await loadLocale(savedLocale);
            locale = savedLocale;
        } catch (error) {
            console.error(`Unable to load saved BuildWatch translations for ${savedLocale}:`, error);
        }
        addLanguageSelector();
        applyStaticTranslations();
    })();
})();
