# ASCII 海蛞蝓

视觉与技术方向参考：
- https://github.com/stackedlol/ascii-sharks — Canvas 字符栅格、柔性身体与明暗层次。
- https://github.com/michikusa404/ascii-kanji-sharks — 依据字符密度表达生物形体。

已阅读项目公开说明及 stackedlol/ascii-sharks 的 renderer.ts、world.ts 和 ascii-kanji-sharks 的 main.js，借鉴分层渲染与链式跟随原则。本版本独立实现了海蛞蝓轮廓、弹簧鳃丝、自由游动和字符采样，没有复制上述项目的源文件或素材。
ASCII 是默认且唯一的当前字符模式；没有光标趋近或缩鳃防御。
