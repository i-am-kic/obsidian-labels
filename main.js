'use strict';

var obsidian = require('obsidian');

class LevelMarkPlugin extends obsidian.Plugin {

    onload() {
        console.log("LevelMarkPlugin loaded");

        // 設定参照型
        const LEVELMARK_SETTINGS = {
            attention: { symbol: '!', maxLevel: 5, classPrefix: 'level' },
            reference: { symbol: '&', maxLevel: 5, classPrefix: 'ref' },
            progress:  { symbol: '^', maxLevel: 5, classPrefix: 'task' }
        };

        this.registerMarkdownPostProcessor((element, _context) => {
            const paragraphs = element.querySelectorAll('p');

            paragraphs.forEach(p => {
                const text = p.textContent || '';

                // 設定を順に参照して判定
                for (const key in LEVELMARK_SETTINGS) {
                    const setting = LEVELMARK_SETTINGS[key];
                    // 記号を正規表現でエスケープ
                    const escapedSymbol = setting.symbol.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    //const regex = new RegExp(`^(${escapedSymbol}{1,${setting.maxLevel}})\\s*(.+)`);
		    const regex = new RegExp(`^\\s*(${escapedSymbol}{1,${setting.maxLevel}})\\s*(.+)`);
                    const match = text.match(regex);

                    if (match) {
                        const span = document.createElement('span');
                        span.className = `obsidian-label ${setting.classPrefix}-${match[1].length}`;
                        span.textContent = match[2]; // 記号を除いた本文
                        p.replaceWith(span);
                        return; // マッチしたら次の段落へ
                    }
                }
            });
        });
    }

    onunload() {
        console.log("LevelMarkPlugin unloaded");
    }
}

module.exports = LevelMarkPlugin;
