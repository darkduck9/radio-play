(function () {
    const translations = {
        'zh-CN': {
            'language.label': '语言',
            'home.radioSearch': '搜索 iHeart 电台',
            'home.leftBackground': '左背景色',
            'home.leftRadius': '左圆角',
            'home.leftOpacity': '左透明度',
            'home.leftWidth': '左区域宽度',
            'home.rightBackground': '右背景色',
            'home.rightRadius': '右圆角',
            'home.rightOpacity': '右透明度',
            'home.rightWidth': '右区域宽度',
            'home.panelBackground': '背景色',
            'home.panelRadius': '圆角',
            'home.panelOpacity': '透明度',
            'home.pageBackground': '网页背景色',
            'home.pageOpacity': '网页透明度',
            'home.accentColor': '强调色',
            'home.themeColor': '标题/状态栏颜色',
            'home.syncColors': '标题栏与网页背景色一致',
            'home.apiInfo': 'iHeartRadio/BBC 实时封面（需要代理）',
            'home.defaultPlayer': '默认播放方式',
            'home.newTab': '新标签页',
            'home.sleepTimer': '定时关闭',
            'home.nextPage': '下一页',
            'home.about': '关于',
            'home.backgroundPosition': '背景图位置',
            'home.top': '顶部',
            'home.center': '居中',
            'home.bottom': '底部',
            'home.backgroundBlur': '背景模糊',
            'home.micaBlur': '云母模糊',
            'home.m3uInputTitle': '输入 M3U 链接或内容',
            'home.cancel': '取消',
            'home.chooseOnlineImage': '选择在线图片',
            'home.chooseLocalImage': '选择本地图片',
            'home.clearBackground': '清除背景图',
            'home.editSpan': '修改文字',
            'home.toggleTavr': '切换 TAVR 显示',
            'home.backup': '备份数据',
            'home.chooseBackup': '选择备份文件',
            'home.restore': '恢复数据',
            'home.previousPage': '上一页',
            'home.urlPlaceholder': '粘贴链接或文本',
            'home.parseM3u': '解析 M3U',
            'home.exportM3u': '导出 M3U',
            'home.importM3u': '导入 M3U',
            'home.addOne': '添加单个',
            'home.saveOne': '保存单个',
            'home.subscribe': '订阅',
            'home.station': '电台',
            'home.closeTimerTitle': '设置关闭时间（分钟）',
            'home.time': '时间：',
            'home.startTimer': '开始计时',
            'home.cancelTimer': '取消计时',
            'home.remaining': '剩余时间：',
            'home.customStations': '自定义电台',
            'home.emptyStations': '暂无电台',
            'home.addGroupToHome': '将“{groupName}”整个分组添加到主页电台',
            'home.groupAdded': '已将 {count} 个电台添加到主页',
            'home.groupEmpty': '该分组没有可添加的电台',
            'home.linkText': '链接/文本：',
            'home.iheartFrameTitle': 'iHeart 电台搜索',
            'tracks.bbcTitle': 'BBC 电台 - 最近播放',
            'tracks.iheartTitle': 'iHeartRadio - 最近播放',
            'tracks.start': '开始：',
            'tracks.end': '结束：',
            'lyrics.title': '歌词',
            'lyrics.loading': '歌词加载中…',
            'lyrics.missingTrack': '缺少 trackId 参数',
            'lyrics.loadFailed': '歌词加载失败：',
            'lyrics.none': '暂无歌词',
            'iheart.close': '关闭 iHeart 搜索',
            'iheart.heading': '电台搜索',
            'iheart.tagline': '在 iHeartRadio 中查找电台',
            'iheart.searchPlaceholder': '输入关键词搜索电台',
            'iheart.search': '搜索',
            'iheart.pasteTitle': '手动粘贴 API JSON',
            'iheart.jsonPlaceholder': '粘贴 iHeart Catalog API 返回的 JSON 文本',
            'iheart.parseJson': '解析 JSON',
            'iheart.add': '添加',
            'iheart.saving': '保存中…',
            'iheart.added': '已添加',
            'iheart.retry': '重试',
            'iheart.noStations': '没有找到电台。',
            'iheart.noMatches': '没有找到相关电台。',
            'iheart.bestMatch': '最佳匹配',
            'iheart.otherResults': '其他结果',
            'iheart.searching': '正在搜索…',
            'iheart.searchCount': '找到 {count} 个电台 · 关键词“{query}”',
            'iheart.parsedCount': '已从 JSON 解析出 {count} 个电台',
            'iheart.requestFailed': '请求失败：{error}',
            'iheart.fetchFailed': '无法获取电台数据。',
            'iheart.invalidPastedJson': '粘贴内容不是有效的 JSON。',
            'iheart.searchFailed': '搜索失败，请稍后重试。',
            'iheart.invalidJson': 'JSON 格式无效。',
            'station.sort': '调整电台顺序',
            'station.pageSize': '每页显示',
            'station.page': '第 {page} 页',
            'station.uncategorized': '未分类',
            'station.deleteName': '删除{name}电台',
            'station.pagesLabel': '页码；右键或长按显示全部页码',
            'station.cancel': '取消',
            'station.save': '保存',
            'station.close': '关闭',
            'station.duplicateTitle': '无法保存：存在重复的电台 ID',
            'station.duplicateIntro': '以下电台的 ID 重复，请修改后再保存：',
            'station.duplicateOutro': '请修改电台 ID 后再尝试保存。',
            'station.confirm': '确定',
            'player.onAir': '直播中（东欧时间）：',
            'player.onAirEnd': '直播结束（东欧时间）：',
            'player.unsupportedFormat': '只有 m3u8 能触发播放；其他格式请在自定义电台中创建按钮播放。',
            'player.unrecoverable': '不可恢复的错误（{details}），停止加载',
            'player.networkRetry': '网络错误，正在尝试重新加载',
            'player.offline': '当前离线，等待网络重新连接…',
            'player.networkRetryFailed': '网络错误（{details}），无法重新加载',
            'player.networkReconnectFailed': '网络错误（{details}），无法重新连接',
            'player.reconnected': '网络已重新连接，正在重新加载媒体'
        },
        en: {
            'language.label': 'Language',
            'home.radioSearch': 'Search iHeart stations',
            'home.leftBackground': 'Left background',
            'home.leftRadius': 'Left corner radius',
            'home.leftOpacity': 'Left opacity',
            'home.leftWidth': 'Left panel width',
            'home.rightBackground': 'Right background',
            'home.rightRadius': 'Right corner radius',
            'home.rightOpacity': 'Right opacity',
            'home.rightWidth': 'Right panel width',
            'home.panelBackground': 'Panel background',
            'home.panelRadius': 'Corner radius',
            'home.panelOpacity': 'Opacity',
            'home.pageBackground': 'Page background',
            'home.pageOpacity': 'Page opacity',
            'home.accentColor': 'Accent color',
            'home.themeColor': 'Title/status bar color',
            'home.syncColors': 'Match title bar to page background',
            'home.apiInfo': 'iHeartRadio/BBC live artwork (proxy required)',
            'home.defaultPlayer': 'Default playback method',
            'home.newTab': 'New tab',
            'home.sleepTimer': 'Sleep timer',
            'home.nextPage': 'Next page',
            'home.about': 'About',
            'home.backgroundPosition': 'Background position',
            'home.top': 'Top',
            'home.center': 'Center',
            'home.bottom': 'Bottom',
            'home.backgroundBlur': 'Background blur',
            'home.micaBlur': 'Mica blur',
            'home.m3uInputTitle': 'Enter an M3U URL or content',
            'home.cancel': 'Cancel',
            'home.chooseOnlineImage': 'Choose online image',
            'home.chooseLocalImage': 'Choose local image',
            'home.clearBackground': 'Clear background image',
            'home.editSpan': 'Edit text',
            'home.toggleTavr': 'Toggle TAVR display',
            'home.backup': 'Back up data',
            'home.chooseBackup': 'Choose backup file',
            'home.restore': 'Restore data',
            'home.previousPage': 'Previous page',
            'home.urlPlaceholder': 'Paste a URL or text',
            'home.parseM3u': 'Parse M3U',
            'home.exportM3u': 'Export M3U',
            'home.importM3u': 'Import M3U',
            'home.addOne': 'Add one',
            'home.saveOne': 'Save one',
            'home.subscribe': 'Subscribe',
            'home.station': 'Station',
            'home.closeTimerTitle': 'Set sleep timer (minutes)',
            'home.time': 'Time:',
            'home.startTimer': 'Start timer',
            'home.cancelTimer': 'Cancel timer',
            'home.remaining': 'Time remaining:',
            'home.customStations': 'Custom stations',
            'home.emptyStations': 'No stations yet',
            'home.addGroupToHome': 'Add the entire "{groupName}" group to home stations',
            'home.groupAdded': 'Added {count} stations to home',
            'home.groupEmpty': 'This group has no stations to add',
            'home.linkText': 'URL/text:',
            'home.iheartFrameTitle': 'iHeart station search',
            'tracks.bbcTitle': 'BBC Radio - Recent tracks',
            'tracks.iheartTitle': 'iHeartRadio - Recent tracks',
            'tracks.start': 'Start: ',
            'tracks.end': 'End: ',
            'lyrics.title': 'Lyrics',
            'lyrics.loading': 'Loading lyrics…',
            'lyrics.missingTrack': 'Missing trackId parameter',
            'lyrics.loadFailed': 'Could not load lyrics: ',
            'lyrics.none': 'No lyrics available',
            'iheart.close': 'Close iHeart search',
            'iheart.heading': 'Station finder',
            'iheart.tagline': 'Find stations on iHeartRadio',
            'iheart.searchPlaceholder': 'Search stations by keyword',
            'iheart.search': 'Search',
            'iheart.pasteTitle': 'Paste API JSON manually',
            'iheart.jsonPlaceholder': 'Paste JSON returned by the iHeart Catalog API',
            'iheart.parseJson': 'Parse JSON',
            'iheart.add': 'Add',
            'iheart.saving': 'Saving…',
            'iheart.added': 'Added',
            'iheart.retry': 'Retry',
            'iheart.noStations': 'No stations found.',
            'iheart.noMatches': 'No matching stations found.',
            'iheart.bestMatch': 'Best match',
            'iheart.otherResults': 'Other results',
            'iheart.searching': 'Searching…',
            'iheart.searchCount': 'Found {count} stations · query "{query}"',
            'iheart.parsedCount': 'Parsed {count} stations from JSON',
            'iheart.requestFailed': 'Request failed: {error}',
            'iheart.fetchFailed': 'Could not retrieve station data.',
            'iheart.invalidPastedJson': 'The pasted content is not valid JSON.',
            'iheart.searchFailed': 'Search failed. Please try again later.',
            'iheart.invalidJson': 'Invalid JSON.',
            'station.sort': 'Reorder stations',
            'station.pageSize': 'Stations per page',
            'station.page': 'Page {page}',
            'station.uncategorized': 'Uncategorized',
            'station.deleteName': 'Delete {name} station',
            'station.pagesLabel': 'Pages; right-click or long-press to show all pages',
            'station.cancel': 'Cancel',
            'station.save': 'Save',
            'station.close': 'Close',
            'station.duplicateTitle': 'Cannot save: duplicate station IDs',
            'station.duplicateIntro': 'These stations have duplicate IDs. Fix them before saving:',
            'station.duplicateOutro': 'Update the station IDs and try again.',
            'station.confirm': 'OK',
            'player.onAir': 'ON AIR (EEST): ',
            'player.onAirEnd': 'ON AIR (EEST) End: ',
            'player.unsupportedFormat': 'Only m3u8 streams can be played here. Add a custom station button for other formats.',
            'player.unrecoverable': 'Unrecoverable error ({details}); stopping playback',
            'player.networkRetry': 'Network error; retrying media load',
            'player.offline': 'Offline; waiting for the network to reconnect…',
            'player.networkRetryFailed': 'Network error ({details}); could not reload',
            'player.networkReconnectFailed': 'Network error ({details}); could not reconnect',
            'player.reconnected': 'Network reconnected; reloading media'
        }
    };

    const storageKey = 'radioPlayLanguage';
    const savedLanguage = localStorage.getItem(storageKey);
    const browserLanguage = navigator.language.toLowerCase().startsWith('zh') ? 'zh-CN' : 'en';
    let language = savedLanguage && translations[savedLanguage] ? savedLanguage : browserLanguage;

    function t(key, values) {
        const template = translations[language][key] ?? translations['zh-CN'][key] ?? key;
        return template.replace(/\{(\w+)\}/g, (_, name) => values?.[name] ?? '');
    }

    function applyTranslations(root) {
        const scope = root || document;
        if (scope.matches?.('[data-i18n]')) {
            scope.textContent = t(scope.dataset.i18n);
        }
        scope.querySelectorAll?.('[data-i18n]').forEach(element => {
            element.textContent = t(element.dataset.i18n);
        });
        scope.querySelectorAll?.('[data-i18n-placeholder]').forEach(element => {
            element.placeholder = t(element.dataset.i18nPlaceholder);
        });
        scope.querySelectorAll?.('[data-i18n-title]').forEach(element => {
            element.title = t(element.dataset.i18nTitle);
        });
        scope.querySelectorAll?.('[data-i18n-aria-label]').forEach(element => {
            element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
        });
        scope.querySelectorAll?.('[data-language-content]').forEach(element => {
            element.hidden = element.dataset.languageContent !== language;
        });
        document.documentElement.lang = language;
        document.querySelectorAll('[data-language-choice]').forEach(choice => {
            choice.setAttribute('aria-pressed', String(choice.dataset.languageChoice === language));
        });
    }

    function setLanguage(nextLanguage) {
        if (!translations[nextLanguage] || nextLanguage === language) return;
        language = nextLanguage;
        localStorage.setItem(storageKey, language);
        applyTranslations();
        document.dispatchEvent(new CustomEvent('languagechange', { detail: { language } }));
    }

    document.addEventListener('click', event => {
        const choice = event.target.closest?.('[data-language-choice]');
        if (choice) setLanguage(choice.dataset.languageChoice);
    }, true);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => applyTranslations());
    } else {
        applyTranslations();
    }

    window.I18n = { t, apply: applyTranslations, getLanguage: () => language, setLanguage };
})();
