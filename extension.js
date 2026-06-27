// Name: Fangame Tools
// ID: FangameTools
// Description: Fangame tools and shader utilities
// License: MIT
(function (Scratch) {
  "use strict";
  if (!Scratch.extensions.unsandboxed) {
    //for those who use the version from pen-group's site
    alert("Shaded Stamps must be ran unsandboxed!");
    throw new Error("Shaded Stamps must run unsandboxed");
  }
  Scratch.translate.setup({
    zh: {
      basic: '基础',
      manage: '管理',
      compilation: '编译',
      configuration: '配置',
      uniform: '全局变量',
      blending: '混合',
      setting: '设置',
      notRecommended: '不推荐使用',
      openSite: '打开额外资源',
      openShaderEditor: '着色器编辑器',
      openAboutMenu: '关于额外版本',
      setStageShaderAlt: '将[shader]运用于屏幕',
      setSpriteShader: '将[shader]运用于自己',
      setSpriteSkinShader: '将[shader]运用于自己的纹理',
      setExtraShader: '将[shader]运用于[target]扩展',
      setBlend: '将[blendMode]混合运用于自己',
      getDescrepency: '舞台的[dimension]缩放倍增',
      setSetting: '将[setting]设置为[value]',
      clearShader: '清除屏幕的着色器',
      clearSpriteShader: '清除自己的着色器',
      importNewShader: '导入名字为[name],顶点为[vert],片元为[frag]的着色器',
      importShaderFromPPS: '从.pps文件中导入名字为[name],文件为[file]的着色器',
      deleteShader: '删除[shader]',
      defaultShader: '默认的glsl版本为[ver]的[type]着色器',
      getShaderSourceCode: '[shader]的[type]着色器的源代码',
      getAllShaders: '作品中的着色器',
      getUsingStageShaders: '使用中的屏幕的着色器',
      getUsingSpriteShaders: '使用中的自己的着色器',
      compileShaderForSprite: '编译运用于角色的[shader]',
      'shaderCompiledForSprites': '已编译运用于角色的[shader]?',
      supportsWEBGL_TWO: '支持glsl3.0?',
      getCostumeTexture: '[name]的纹理',
      getTextTexture: '文本为[text],字体为[font],颜色为[color]的纹理',
      setModificationTarget: '将[shader]的第[num]项设为全局变量修改对象',
      setTextureInShader: '将[shader]中的纹理[uniformName]设为[texture]',
      setNumberInShader: '将[shader]中的数字[uniformName]设为[number]',
      setVec2InShader: '将[shader]中的二维向量[uniformName]设为[numberX][numberY]',
      setVec3InShader: '将[shader]中的三维向量[uniformName]设为[numberX][numberY][numberZ]',
      setVec4InShader: '将[shader]中的四维向量[uniformName]设为[numberX][numberY][numberZ][numberW]',
      setMatrixInShaderArray: '将[shader]中的矩阵[uniformName]设为[array]',
      setArrayNumberInShader: '将[shader]中的数字数组[uniformName]的第[item]项设为[number]',
      setArrayVec2InShader: '将[shader]中的二维向量数组[uniformName]的第[item]项设为[numberX][numberY]',
      setArrayVec3InShader: '将[shader]中的三维向量数组[uniformName]的第[item]项设为[numberX][numberY][numberZ]',
      setArrayVec4InShader: '将[shader]中的四维向量数组[uniformName]的第[item]项设为[numberX][numberY][numberZ][numberW]',
      setArrayMatrixInShaderArray: '将[shader]中的矩阵数组[uniformName]的第[item]项设为[array]',
      pen: '画笔',
      simple3D: '简单3d',
      videoSensing: '视频侦测',
      width: '宽度',
      height: '高度',
      autoReRender: '自动重新渲染',
      compatibilityMode: '兼容模式',
      multiRender: '多重渲染',
      performanceMode: '性能模式(测试)',
      applyScratchEffects: '运用scratch特效',
      on: '开启',
      off: '关闭',
      vertex: '顶点',
      fragment: '片元',
      _default: '默认',
      additive: '加法',
      subtractive: '差值',
      multiply: '正片叠底',
      invert: '反色',
      disable: '禁用',
      "usefulExtensions": "Useful Extensions",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "close": "Close",
      "penPlusDocumentation": "Pen+ Documentation"},    en: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Shader editor",
      "addDefaultShaders": "Add default shaders",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "About Extension",
      "effects": "Effects",
      "effectiveChangeNumber": "change [variable] effect by [value]",
      "effectiveSetNumber": "set [variable] effect to [value]",
      "effectiveSetOption": "set [variable] effect to [value]",
      "effectiveClear": "clear graphic effects",
      "screenEffectiveSetNumber": "set screen [variable] effect to [value]",
      "screenEffectiveChangeNumber": "change screen [variable] effect by [value]",
      "screenEffectiveSetOption": "set screen [variable] option to [value]",
      "screenEffectiveClear": "clear screen graphic effects",
      "screenEffectiveIncludeBorder": "set screen effects affect border [state]",
      "setEffectCenter": "set effects center offset x:[x] y:[y]",
      "getEffectCenterX": "effects center x",
      "getEffectCenterY": "effects center y",
      "setStretch": "set stretch to x:[x] y:[y]",
      "changeStretch": "change stretch by x:[dx] y:[dy]",
      "setStretchX": "set stretch x to [x]",
      "setStretchY": "set stretch y to [y]",
      "changeStretchX": "change stretch x by [dx]",
      "changeStretchY": "change stretch y by [dy]",
      "getStretchX": "x stretch",
      "getStretchY": "y stretch",
      "camera": "Camera",
      "attacks": "Attacks",
      "importBox": "import box x:[x] y:[y] dir:[dir]",
      "boxOffsetGoTo": "Box Offset go to x:[x] y:[y] dir:[d]",
      "getBoxX": "box x",
      "getBoxY": "box y",
      "getBoxDirection": "box direction",
      "setCameraX": "set camera x to [x]",
      "setCameraY": "set camera y to [y]",
      "setCameraDirection": "set camera direction to [dir]",
      "setCameraZoom": "set camera zoom to [zoom] %",
      "setCameraRotationMethod": "set camera rotation method to [method]",
      "setCameraBackgroundColor": "set camera background color to [color]",
      "ignoreCamera": "ignore camera [part]",
      "stageToWorldX": "stage to world x [x]",
      "stageToWorldY": "stage to world y [y]",
      "getCameraX": "camera x",
      "getCameraY": "camera y",
      "getCameraDirection": "camera direction",
      "getCameraZoom": "camera zoom",
      "cameraRotationNormal": "camera rotation",
      "cameraRotationStretch": "shader stretch rotation",
      "cameraRotationCut": "canvas cut rotation",
      "cameraIgnoreNone": "none",
      "cameraIgnoreAll": "all",
      "cameraIgnoreX": "camera x",
      "cameraIgnoreY": "camera y",
      "cameraIgnoreDirection": "camera direction",
      "cameraIgnoreZoom": "camera zoom",
      "basic": "Basic",
      "setStageShader": "use [shader] on the screen",
      "setStageShaderAlt": "use [shader] on the screen",
      "setStageShaderAtLayer": "use [shader] on the screen at layer [layer]",
      "setSpriteShader": "use [shader] on myself",
      "setSpriteShaderProtection": "turn shader protection [state] on myself",
      "setExtraShader": "use [shader] on the extension [target]",
      "clearShader": "clear shader on the screen",
      "clearSpriteShader": "clear shader on myself",
      "setRectClipbox": "set rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIRectClipbox": "set inverse rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setOvalClipbox": "set oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIOvalClipbox": "set inverse oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setTriangleClipbox": "set triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "setITriangleClipbox": "set inverse triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "getRectClipbox": "rect clipping [prop]",
      "getIRectClipbox": "inverse rect clipping [prop]",
      "getOvalClipbox": "oval clipping [prop]",
      "getIOvalClipbox": "inverse oval clipping [prop]",
      "getTriangleClipbox": "triangle clipping [prop]",
      "getITriangleClipbox": "inverse triangle clipping [prop]",
      "clearClipbox": "clear clipping on myself",
      "setStableBorderBlur": "set built-in border blur [state]",
      "setStageSize": "set stage size width:[width] height:[height]",
      "setStableBorderBlurSettings": "border blur darken:[darken] blur:[blur] direction:[direction]",
      "setStableBorderBlurOldControls": "border blur controls main offset x:[x] y:[y] blur offset x:[bx] y:[by] scale x:[sx] y:[sy]",
      "setStableBorderBlurDistance": "border blur sample distance from center:[distance]",
      "setStableBorderBlurBorder": "border blur separator width:[width] opacity:[opacity] color:[color]",
      "manage": "Manage",
      "getAllShaders": "shaders in project",
      "getUsingStageShaders": "shaders on the screen in use",
      "getUsingSpriteShaders": "shaders on myself in use",
      "importNewShader": "import new shader: name:[name] vertex:[vert] fragment:[frag]",
      "importShaderFromPPS": "import shader from .pps file: name:[name] file:[file]",
      "deleteShader": "delete [shader]",
      "configuration": "Configuration",
      "supportsWEBGL_TWO": "supports GLSL 3.0?",
      "defaultShader": "default glsl version [ver] [type] shader",
      "getShaderSourceCode": "get source code of [type] shader for [shader]",
      "getDescrepency": "scale multiplier of the [dimension]",
      "getCostumeTexture": "texture from costume [name]",
      "getTextTexture": "texture from text [text] font [font] color [color]",
      "uniform": "Uniform",
      "setModificationTarget": "set uniform modification target to item [num] of [shader]",
      "setTextureInShader": "set texture [uniformName] in [shader] to [texture]",
      "setNumberInShader": "set number [uniformName] in [shader] to [number]",
      "setVec2InShader": "set vector 2 [uniformName] in [shader] to [numberX] [numberY]",
      "setVec3InShader": "set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setVec4InShader": "set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setMatrixInShaderArray": "set matrix [uniformName] in [shader] to [array]",
      "setArrayNumberInShader": "set item [item] in number array [uniformName] in [shader] to [number]",
      "setArrayVec2InShader": "set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY]",
      "setArrayVec3InShader": "set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setArrayVec4InShader": "set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setArrayMatrixInShaderArray": "set item [item] in matrix array [uniformName] in [shader] to [array]",
      "compilation": "Compilation",
      "compileShaderForSprite": "compile [shader] for sprite use",
      "shaderCompiledForSprites": "is [shader] compiled for sprite use?",
      "blending": "Blending",
      "setBlend": "use [blendMode] blending on myself",
      "setting": "Setting",
      "setSetting": "turn [setting] [value]",
      "notRecommended": "Not Recommended",
      "setShaderFPSLimit": "set shader auto-render FPS limit to [fps]",
      "getShaderFPSLimit": "shader auto-render FPS limit",
      "setSpriteSkinShader": "use [shader] on skin of myself",
      "usefulExtensions": "Useful Extensions",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial",
      "tutorialBasic": "Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite. Use it for moving fog, smoke, menu backgrounds or atmosphere behind the battle.",
      "tutorialUniforms": "9. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "6. Border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "8. Settings",
      "tutorialSettingsText": "auto re-render redraws shaders when shader uniforms/settings change. It does not automatically follow sprite movement; use a loop for moving shader effects. Multi render allows multiple screen passes.",
      "tutorialTips": "Tips",
      "tutorialTipsText": "If a sprite shader does not work, compile it for sprite use first. If the project lags, lower the shader FPS limit.",
      "close": "Close",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Credits",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
      "creditCameraDT": "Camera controls based on Camera V1 by DT",
      "creditEffectiveOAC": "Effects based on Effective by ObviousAlexC",
      "penPlusDocumentation": "Pen+ Documentation"},
    pl: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Edytor shaderów",
      "addDefaultShaders": "Dodaj domyślne shadery",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "O rozszerzeniu",
      "basic": "Podstawowe",
      "setStageShader": "użyj [shader] na ekranie",
      "setStageShaderAlt": "użyj [shader] na ekranie",
      "setStageShaderAtLayer": "użyj [shader] na ekranie na warstwie [layer]",
      "setSpriteShader": "użyj [shader] na mnie",
      "setSpriteShaderProtection": "przełącz ochronę przed shaderami [state] na mnie",
      "setExtraShader": "użyj [shader] na rozszerzeniu [target]",
      "clearShader": "wyczyść shader na ekranie",
      "clearSpriteShader": "wyczyść shader na mnie",
      "setRectClipbox": "ustaw prostokątne przycinanie x:[x] y:[y] szer:[w] wys:[h] kier:[dir]",
      "setIRectClipbox": "ustaw odwrotne prostokątne przycinanie x:[x] y:[y] szer:[w] wys:[h] kier:[dir]",
      "setOvalClipbox": "ustaw owalne przycinanie x:[x] y:[y] szer:[w] wys:[h] kier:[dir]",
      "setIOvalClipbox": "ustaw odwrotne owalne przycinanie x:[x] y:[y] szer:[w] wys:[h] kier:[dir]",
      "setTriangleClipbox": "ustaw trójkątne przycinanie x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] kier:[dir]",
      "setITriangleClipbox": "ustaw odwrotne trójkątne przycinanie x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] kier:[dir]",
      "getRectClipbox": "prostokątne przycinanie [prop]",
      "getIRectClipbox": "odwrotne prostokątne przycinanie [prop]",
      "getOvalClipbox": "owalne przycinanie [prop]",
      "getIOvalClipbox": "odwrotne owalne przycinanie [prop]",
      "getTriangleClipbox": "trójkątne przycinanie [prop]",
      "getITriangleClipbox": "odwrotne trójkątne przycinanie [prop]",
      "clearClipbox": "wyczyść przycinanie na mnie",
      "setStableBorderBlur": "ustaw wbudowany blur obramowania [state]",
      "setStageSize": "ustaw rozmiar sceny szer:[width] wys:[height]",
      "setStableBorderBlurSettings": "blur obramowania przyciemnienie:[darken] blur:[blur] kierunek:[direction]",
      "setStableBorderBlurOldControls": "border blur controls offset głównego ekranu x:[x] y:[y] offset bluru x:[bx] y:[by] skala x:[sx] y:[sy]",
      "setStableBorderBlurDistance": "border blur odległość próbkowania od środka:[distance]",
      "setStableBorderBlurBorder": "border blur separator grubość:[width] krycie:[opacity] kolor:[color]",
      "manage": "Zarządzanie",
      "getAllShaders": "shadery w projekcie",
      "getUsingStageShaders": "używane shadery na ekranie",
      "getUsingSpriteShaders": "używane shadery na mnie",
      "importNewShader": "importuj nowy shader: nazwa:[name] vertex:[vert] fragment:[frag]",
      "importShaderFromPPS": "importuj shader z pliku .pps: nazwa:[name] plik:[file]",
      "deleteShader": "usuń [shader]",
      "configuration": "Konfiguracja",
      "supportsWEBGL_TWO": "obsługuje GLSL 3.0?",
      "defaultShader": "domyślny shader glsl wersja [ver] [type]",
      "getShaderSourceCode": "kod źródłowy shadera [type] dla [shader]",
      "getDescrepency": "mnożnik skali [dimension]",
      "getCostumeTexture": "tekstura z kostiumu [name]",
      "getTextTexture": "tekstura z tekstu [text] font [font] kolor [color]",
      "uniform": "Uniformy",
      "setModificationTarget": "ustaw cel modyfikacji uniformów na element [num] shadera [shader]",
      "setTextureInShader": "ustaw teksturę [uniformName] w [shader] na [texture]",
      "setNumberInShader": "ustaw liczbę [uniformName] w [shader] na [number]",
      "setVec2InShader": "ustaw wektor 2 [uniformName] w [shader] na [numberX] [numberY]",
      "setVec3InShader": "ustaw wektor 3 [uniformName] w [shader] na [numberX] [numberY] [numberZ]",
      "setVec4InShader": "ustaw wektor 4 [uniformName] w [shader] na [numberX] [numberY] [numberZ] [numberW]",
      "setMatrixInShaderArray": "ustaw macierz [uniformName] w [shader] na [array]",
      "setArrayNumberInShader": "ustaw element [item] tablicy liczb [uniformName] w [shader] na [number]",
      "setArrayVec2InShader": "ustaw element [item] tablicy wektorów 2 [uniformName] w [shader] na [numberX] [numberY]",
      "setArrayVec3InShader": "ustaw element [item] tablicy wektorów 3 [uniformName] w [shader] na [numberX] [numberY] [numberZ]",
      "setArrayVec4InShader": "ustaw element [item] tablicy wektorów 4 [uniformName] w [shader] na [numberX] [numberY] [numberZ] [numberW]",
      "setArrayMatrixInShaderArray": "ustaw element [item] tablicy macierzy [uniformName] w [shader] na [array]",
      "compilation": "Kompilacja",
      "compileShaderForSprite": "skompiluj [shader] do użycia na duszku",
      "shaderCompiledForSprites": "czy [shader] jest skompilowany dla duszków?",
      "blending": "Mieszanie",
      "setBlend": "użyj trybu mieszania [blendMode] na mnie",
      "setting": "Ustawienia",
      "setSetting": "przełącz [setting] na [value]",
      "notRecommended": "Niezalecane",
      "setShaderFPSLimit": "ustaw limit FPS auto-renderu shaderów na [fps]",
      "getShaderFPSLimit": "limit FPS auto-renderu shaderów",
      "setSpriteSkinShader": "użyj [shader] na skórce mnie",
      "usefulExtensions": "Przydatne rozszerzenia",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial shaderów",
      "tutorialBasic": "Podstawowy workflow",
      "tutorialBasicText": "Otwórz Edytor shaderów albo zaimportuj shader .pps, potem wybierz go z menu shaderów.",
      "tutorialScreen": "2. Shadery ekranu",
      "tutorialScreenText": "Shadery ekranu działają na wyrenderowany obraz sceny. Użyj bloku „użyj [shader] na ekranie”. Można nakładać kilka shaderów.",
      "tutorialDefaultScreen": "Domyślne shadery ekranu",
      "tutorialDefaultScreenText": "Kliknij Dodaj domyślne shadery, żeby dodać wbudowane PPS-y tak jak przy ręcznym imporcie. rgb + bloom i screen offset są do ekranu.",
      "tutorialSprite": "3. Shadery duszków",
      "tutorialSpriteText": "Shadery duszków działają tylko na wybranym duszku. Skompiluj shader raz, potem użyj go na duszku. Są dobre do animowanych teł na dużych duszkach tła.",
      "tutorialSpriteDefault": "Wbudowany shader bg smoke jest przykładem shadera tła. Dodaj domyślne, skompiluj bg smoke do użycia na duszku, potem użyj go na dużym duszku tła. Używaj go do mgły, dymu, tła menu albo klimatu za walką.",
      "tutorialUniforms": "9. Uniformy",
      "tutorialUniformsText": "Uniformy to ustawienia shaderów. Używaj bloków uniformów, żeby zmieniać wartości w trakcie projektu.",
      "tutorialBorder": "6. Border blur",
      "tutorialBorderText": "Border blur tworzy rozmyte obramowanie wokół głównego ekranu. Szerokość białego separatora kontroluje czystą linię ramki.",
      "tutorialFps": "Limit FPS auto-renderu",
      "tutorialFpsText": "Auto-render shaderów jest domyślnie limitowany, żeby uniknąć lagów przy wysokim FPS TurboWarp.",
      "tutorialSettings": "8. Ustawienia",
      "tutorialSettingsText": "auto re-render odświeża shadery po zmianie uniformów/ustawień. Nie śledzi automatycznie ruchu duszka; do ruchomych efektów użyj pętli.",
      "tutorialTips": "Porady",
      "tutorialTipsText": "Jeśli shader duszka nie działa, najpierw skompiluj go do użycia na duszku. Jeśli projekt laguje, obniż limit FPS shaderów.",
      "close": "Zamknij",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Autorzy",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
      "creditCameraDT": "Camera controls based on Camera V1 by DT",
      "creditEffectiveOAC": "Effects based on Effective by ObviousAlexC",
      "penPlusDocumentation": "Pen+ Documentation"},
    es: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Editor de shaders",
      "addDefaultShaders": "Añadir shaders predeterminados",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "Acerca de la extensión",
      "basic": "Básico",
      "setStageShader": "use [shader] on the screen",
      "setStageShaderAlt": "use [shader] on the screen",
      "setSpriteShader": "use [shader] on myself",
      "setExtraShader": "use [shader] on the extension [target]",
      "clearShader": "clear shader on the screen",
      "clearSpriteShader": "clear shader on myself",
      "setRectClipbox": "set rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIRectClipbox": "set inverse rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setOvalClipbox": "set oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIOvalClipbox": "set inverse oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setTriangleClipbox": "set triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "setITriangleClipbox": "set inverse triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "getRectClipbox": "rect clipping [prop]",
      "getIRectClipbox": "inverse rect clipping [prop]",
      "getOvalClipbox": "oval clipping [prop]",
      "getIOvalClipbox": "inverse oval clipping [prop]",
      "getTriangleClipbox": "triangle clipping [prop]",
      "getITriangleClipbox": "inverse triangle clipping [prop]",
      "clearClipbox": "clear clipping on myself",
      "setStableBorderBlur": "set built-in border blur [state]",
      "setStageSize": "set stage size width:[width] height:[height]",
      "setStableBorderBlurSettings": "border blur darken:[darken] blur:[blur] direction:[direction]",
      "setStableBorderBlurOldControls": "border blur controls main offset x:[x] y:[y] blur offset x:[bx] y:[by] scale x:[sx] y:[sy]",
      "setStableBorderBlurDistance": "border blur sample distance from center:[distance]",
      "setStableBorderBlurBorder": "border blur separator width:[width] opacity:[opacity] color:[color]",
      "manage": "Gestionar",
      "getAllShaders": "shaders in project",
      "getUsingStageShaders": "shaders on the screen in use",
      "getUsingSpriteShaders": "shaders on myself in use",
      "importNewShader": "import new shader: name:[name] vertex:[vert] fragment:[frag]",
      "importShaderFromPPS": "import shader from .pps file: name:[name] file:[file]",
      "deleteShader": "delete [shader]",
      "configuration": "Configuración",
      "supportsWEBGL_TWO": "supports GLSL 3.0?",
      "defaultShader": "default glsl version [ver] [type] shader",
      "getShaderSourceCode": "get source code of [type] shader for [shader]",
      "getDescrepency": "scale multiplier of the [dimension]",
      "getCostumeTexture": "texture from costume [name]",
      "getTextTexture": "texture from text [text] font [font] color [color]",
      "uniform": "Uniforme",
      "setModificationTarget": "set uniform modification target to item [num] of [shader]",
      "setTextureInShader": "set texture [uniformName] in [shader] to [texture]",
      "setNumberInShader": "set number [uniformName] in [shader] to [number]",
      "setVec2InShader": "set vector 2 [uniformName] in [shader] to [numberX] [numberY]",
      "setVec3InShader": "set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setVec4InShader": "set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setMatrixInShaderArray": "set matrix [uniformName] in [shader] to [array]",
      "setArrayNumberInShader": "set item [item] in number array [uniformName] in [shader] to [number]",
      "setArrayVec2InShader": "set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY]",
      "setArrayVec3InShader": "set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setArrayVec4InShader": "set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setArrayMatrixInShaderArray": "set item [item] in matrix array [uniformName] in [shader] to [array]",
      "compilation": "Compilación",
      "compileShaderForSprite": "compile [shader] for sprite use",
      "shaderCompiledForSprites": "is [shader] compiled for sprite use?",
      "blending": "Mezcla",
      "setBlend": "use [blendMode] blending on myself",
      "setting": "Ajustes",
      "setSetting": "turn [setting] [value]",
      "notRecommended": "No recomendado",
      "setShaderFPSLimit": "set shader auto-render FPS limit to [fps]",
      "getShaderFPSLimit": "shader auto-render FPS limit",
      "setSpriteSkinShader": "use [shader] on skin of myself",
      "usefulExtensions": "Extensiones útiles",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial de shaders",
      "tutorialBasic": "Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite. Use it for moving fog, smoke, menu backgrounds or atmosphere behind the battle.",
      "tutorialUniforms": "9. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "6. Border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "8. Settings",
      "tutorialSettingsText": "auto re-render redraws shaders when shader uniforms/settings change. It does not automatically follow sprite movement; use a loop for moving shader effects. Multi render allows multiple screen passes.",
      "tutorialTips": "Tips",
      "tutorialTipsText": "If a sprite shader does not work, compile it for sprite use first. If the project lags, lower the shader FPS limit.",
      "close": "Cerrar",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Créditos",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
      "penPlusDocumentation": "Pen+ Documentation"},
    pt: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Editor de shaders",
      "addDefaultShaders": "Adicionar shaders padrão",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "Sobre a extensão",
      "basic": "Básico",
      "setStageShader": "use [shader] on the screen",
      "setStageShaderAlt": "use [shader] on the screen",
      "setSpriteShader": "use [shader] on myself",
      "setExtraShader": "use [shader] on the extension [target]",
      "clearShader": "clear shader on the screen",
      "clearSpriteShader": "clear shader on myself",
      "setRectClipbox": "set rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIRectClipbox": "set inverse rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setOvalClipbox": "set oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIOvalClipbox": "set inverse oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setTriangleClipbox": "set triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "setITriangleClipbox": "set inverse triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "getRectClipbox": "rect clipping [prop]",
      "getIRectClipbox": "inverse rect clipping [prop]",
      "getOvalClipbox": "oval clipping [prop]",
      "getIOvalClipbox": "inverse oval clipping [prop]",
      "getTriangleClipbox": "triangle clipping [prop]",
      "getITriangleClipbox": "inverse triangle clipping [prop]",
      "clearClipbox": "clear clipping on myself",
      "setStableBorderBlur": "set built-in border blur [state]",
      "setStageSize": "set stage size width:[width] height:[height]",
      "setStableBorderBlurSettings": "border blur darken:[darken] blur:[blur] direction:[direction]",
      "setStableBorderBlurOldControls": "border blur controls main offset x:[x] y:[y] blur offset x:[bx] y:[by] scale x:[sx] y:[sy]",
      "setStableBorderBlurDistance": "border blur sample distance from center:[distance]",
      "setStableBorderBlurBorder": "border blur separator width:[width] opacity:[opacity] color:[color]",
      "manage": "Gerenciar",
      "getAllShaders": "shaders in project",
      "getUsingStageShaders": "shaders on the screen in use",
      "getUsingSpriteShaders": "shaders on myself in use",
      "importNewShader": "import new shader: name:[name] vertex:[vert] fragment:[frag]",
      "importShaderFromPPS": "import shader from .pps file: name:[name] file:[file]",
      "deleteShader": "delete [shader]",
      "configuration": "Configuração",
      "supportsWEBGL_TWO": "supports GLSL 3.0?",
      "defaultShader": "default glsl version [ver] [type] shader",
      "getShaderSourceCode": "get source code of [type] shader for [shader]",
      "getDescrepency": "scale multiplier of the [dimension]",
      "getCostumeTexture": "texture from costume [name]",
      "getTextTexture": "texture from text [text] font [font] color [color]",
      "uniform": "Uniforme",
      "setModificationTarget": "set uniform modification target to item [num] of [shader]",
      "setTextureInShader": "set texture [uniformName] in [shader] to [texture]",
      "setNumberInShader": "set number [uniformName] in [shader] to [number]",
      "setVec2InShader": "set vector 2 [uniformName] in [shader] to [numberX] [numberY]",
      "setVec3InShader": "set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setVec4InShader": "set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setMatrixInShaderArray": "set matrix [uniformName] in [shader] to [array]",
      "setArrayNumberInShader": "set item [item] in number array [uniformName] in [shader] to [number]",
      "setArrayVec2InShader": "set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY]",
      "setArrayVec3InShader": "set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setArrayVec4InShader": "set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setArrayMatrixInShaderArray": "set item [item] in matrix array [uniformName] in [shader] to [array]",
      "compilation": "Compilação",
      "compileShaderForSprite": "compile [shader] for sprite use",
      "shaderCompiledForSprites": "is [shader] compiled for sprite use?",
      "blending": "Mistura",
      "setBlend": "use [blendMode] blending on myself",
      "setting": "Configuração",
      "setSetting": "turn [setting] [value]",
      "notRecommended": "Não recomendado",
      "setShaderFPSLimit": "set shader auto-render FPS limit to [fps]",
      "getShaderFPSLimit": "shader auto-render FPS limit",
      "setSpriteSkinShader": "use [shader] on skin of myself",
      "usefulExtensions": "Extensões úteis",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial de shaders",
      "tutorialBasic": "Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite. Use it for moving fog, smoke, menu backgrounds or atmosphere behind the battle.",
      "tutorialUniforms": "9. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "6. Border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "8. Settings",
      "tutorialSettingsText": "auto re-render redraws shaders when shader uniforms/settings change. It does not automatically follow sprite movement; use a loop for moving shader effects. Multi render allows multiple screen passes.",
      "tutorialTips": "Tips",
      "tutorialTipsText": "If a sprite shader does not work, compile it for sprite use first. If the project lags, lower the shader FPS limit.",
      "close": "Fechar",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Créditos",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
      "penPlusDocumentation": "Pen+ Documentation"},
    ru: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Редактор шейдеров",
      "addDefaultShaders": "Добавить стандартные шейдеры",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "О расширении",
      "basic": "Основное",
      "setStageShader": "use [shader] on the screen",
      "setStageShaderAlt": "use [shader] on the screen",
      "setSpriteShader": "use [shader] on myself",
      "setExtraShader": "use [shader] on the extension [target]",
      "clearShader": "clear shader on the screen",
      "clearSpriteShader": "clear shader on myself",
      "setRectClipbox": "set rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIRectClipbox": "set inverse rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setOvalClipbox": "set oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setIOvalClipbox": "set inverse oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]",
      "setTriangleClipbox": "set triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "setITriangleClipbox": "set inverse triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]",
      "getRectClipbox": "rect clipping [prop]",
      "getIRectClipbox": "inverse rect clipping [prop]",
      "getOvalClipbox": "oval clipping [prop]",
      "getIOvalClipbox": "inverse oval clipping [prop]",
      "getTriangleClipbox": "triangle clipping [prop]",
      "getITriangleClipbox": "inverse triangle clipping [prop]",
      "clearClipbox": "clear clipping on myself",
      "setStableBorderBlur": "set built-in border blur [state]",
      "setStageSize": "set stage size width:[width] height:[height]",
      "setStableBorderBlurSettings": "border blur darken:[darken] blur:[blur] direction:[direction]",
      "setStableBorderBlurOldControls": "border blur controls main offset x:[x] y:[y] blur offset x:[bx] y:[by] scale x:[sx] y:[sy]",
      "setStableBorderBlurDistance": "border blur sample distance from center:[distance]",
      "setStableBorderBlurBorder": "border blur separator width:[width] opacity:[opacity] color:[color]",
      "manage": "Управление",
      "getAllShaders": "shaders in project",
      "getUsingStageShaders": "shaders on the screen in use",
      "getUsingSpriteShaders": "shaders on myself in use",
      "importNewShader": "import new shader: name:[name] vertex:[vert] fragment:[frag]",
      "importShaderFromPPS": "import shader from .pps file: name:[name] file:[file]",
      "deleteShader": "delete [shader]",
      "configuration": "Конфигурация",
      "supportsWEBGL_TWO": "supports GLSL 3.0?",
      "defaultShader": "default glsl version [ver] [type] shader",
      "getShaderSourceCode": "get source code of [type] shader for [shader]",
      "getDescrepency": "scale multiplier of the [dimension]",
      "getCostumeTexture": "texture from costume [name]",
      "getTextTexture": "texture from text [text] font [font] color [color]",
      "uniform": "Юниформы",
      "setModificationTarget": "set uniform modification target to item [num] of [shader]",
      "setTextureInShader": "set texture [uniformName] in [shader] to [texture]",
      "setNumberInShader": "set number [uniformName] in [shader] to [number]",
      "setVec2InShader": "set vector 2 [uniformName] in [shader] to [numberX] [numberY]",
      "setVec3InShader": "set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setVec4InShader": "set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setMatrixInShaderArray": "set matrix [uniformName] in [shader] to [array]",
      "setArrayNumberInShader": "set item [item] in number array [uniformName] in [shader] to [number]",
      "setArrayVec2InShader": "set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY]",
      "setArrayVec3InShader": "set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ]",
      "setArrayVec4InShader": "set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]",
      "setArrayMatrixInShaderArray": "set item [item] in matrix array [uniformName] in [shader] to [array]",
      "compilation": "Компиляция",
      "compileShaderForSprite": "compile [shader] for sprite use",
      "shaderCompiledForSprites": "is [shader] compiled for sprite use?",
      "blending": "Смешивание",
      "setBlend": "use [blendMode] blending on myself",
      "setting": "Настройки",
      "setSetting": "turn [setting] [value]",
      "notRecommended": "Не рекомендуется",
      "setShaderFPSLimit": "set shader auto-render FPS limit to [fps]",
      "getShaderFPSLimit": "shader auto-render FPS limit",
      "setSpriteSkinShader": "use [shader] on skin of myself",
      "usefulExtensions": "Полезные расширения",
      "tutorialTitle": "Undertale Fangame Tools — учебник по шейдерам",
      "tutorialBasic": "Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite. Use it for moving fog, smoke, menu backgrounds or atmosphere behind the battle.",
      "tutorialUniforms": "9. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "6. Border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "8. Settings",
      "tutorialSettingsText": "auto re-render redraws shaders when shader uniforms/settings change. It does not automatically follow sprite movement; use a loop for moving shader effects. Multi render allows multiple screen passes.",
      "tutorialTips": "Tips",
      "tutorialTipsText": "If a sprite shader does not work, compile it for sprite use first. If the project lags, lower the shader FPS limit.",
      "close": "Закрыть",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Авторы",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
      "penPlusDocumentation": "Pen+ Documentation"}
  });
  const vm = Scratch.vm;
  const runtime = vm.runtime;
  const renderer = runtime.renderer;
  const gl = renderer._gl;
  const twgl = renderer.exports.twgl;
  const GL_POS_FINDER = /gl_Position\s*=[\w\s\d[\]|&^%$#@!+=\-*\/,._()]*;/gm;
  const GL_POS_VAR = /vec4\s*a_position;/gm;
  const isWebGL2 = twgl.isWebGL2(gl);
  const TRIANGLES_PER_BUFFER = 10000;

  // Post AIO-compatible default Scratch shaders with clipping support.
class SM {
    static EFFECT_INFO = {
      color: {
        uniformName: "u_color",
        mask: 1 << 0,
        converter: (x) => (x / 200) % 1,
        shapeChanges: false
      },
      fisheye: {
        uniformName: "u_fisheye",
        mask: 1 << 1,
        converter: (x) => Math.max(0, (x + 100) / 100),
        shapeChanges: true
      },
      whirl: {
        uniformName: "u_whirl",
        mask: 1 << 2,
        converter: (x) => (-x * Math.PI) / 180,
        shapeChanges: true
      },
      pixelate: {
        uniformName: "u_pixelate",
        mask: 1 << 3,
        converter: (x) => Math.abs(x) / 10,
        shapeChanges: true
      },
      mosaic: {
        uniformName: "u_mosaic",
        mask: 1 << 4,
        converter: (x) => {
          x = Math.round((Math.abs(x) + 10) / 10);
          return Math.max(1, Math.min(x, 512));
        },
        shapeChanges: true
      },
      brightness: {
        uniformName: "u_brightness",
        mask: 1 << 5,
        converter: (x) => Math.max(-100, Math.min(x, 100)) / 100,
        shapeChanges: false
      },
      ghost: {
        uniformName: "u_ghost",
        mask: 1 << 6,
        converter: (x) => 1 - Math.max(0, Math.min(x, 100)) / 100,
        shapeChanges: false
      }
    };
    static EFFECTS = Object.keys(SM.EFFECT_INFO);
    static DRAW_MODE = {
      default: "default",
      straightAlpha: "straightAlpha",
      silhouette: "silhouette",
      colorMask: "colorMask",
      line: "line",
      background: "background"
    };
  }
  const ftLiquifyShaderUniforms = `
uniform highp float u_liquify;
uniform highp float u_liquifySeed;
uniform highp float u_liquifyScale;
`;
  const ftLiquifyShaderFunctions = `
highp vec2 fangameToolsLiquifyField(highp vec2 p, highp float phase) {
  return vec2(
    sin(p.y * 1.37 + phase) + 0.5 * sin((p.x + p.y) * 0.73 - phase * 1.31),
    cos(p.x * 1.21 - phase * 1.07) + 0.5 * cos((p.x - p.y) * 0.81 + phase * 0.67)
  ) / 1.5;
}

highp vec2 fangameToolsApplyLiquify(highp vec2 uv, highp vec2 skinSize) {
  if (abs(u_liquify) <= 0.00001) return uv;

  highp float seedBase = floor(u_liquifySeed);
  highp float seedMix = smoothstep(0.0, 1.0, fract(u_liquifySeed));
  highp float scale = max(u_liquifyScale, 0.0001);
  highp vec2 wavePos = uv * scale;
  highp float phaseA = seedBase * 1.61803398875 + 0.37;
  highp float phaseB = (seedBase + 1.0) * 1.61803398875 + 0.37;

  highp vec2 warpA = fangameToolsLiquifyField(wavePos, phaseA);
  highp vec2 warpB = fangameToolsLiquifyField(wavePos, phaseB);

  highp vec2 warp = mix(warpA, warpB, seedMix);
  return uv + (warp * vec2(u_liquify)) / max(skinSize, vec2(1.0));
}
`;
  const frag =
`precision mediump float;

uniform bool r_clip0;
uniform vec2 r_clip1;
uniform vec2 r_clip2;
uniform float r_clipDir;

uniform bool ir_clip0;
uniform vec2 ir_clip1;
uniform vec2 ir_clip2;
uniform float ir_clipDir;

uniform bool o_clip0;
uniform vec2 o_clip1;
uniform vec2 o_clip2;
uniform float o_clipDir;

uniform bool io_clip0;
uniform vec2 io_clip1;
uniform vec2 io_clip2;
uniform float io_clipDir;

uniform bool t_clip0;
uniform vec2 t_clip1;
uniform vec2 t_clip2;
uniform vec2 t_clip3;
uniform float t_clipDir;

uniform bool it_clip0;
uniform vec2 it_clip1;
uniform vec2 it_clip2;
uniform vec2 it_clip3;
uniform float it_clipDir;

uniform vec2 spritePos;
uniform vec2 spriteTexwh;
uniform vec2 spriteRCenter;
uniform vec2 spriteSize;
uniform float spriteDir;

#ifdef DRAW_MODE_silhouette
uniform vec4 u_silhouetteColor;
#else
# ifdef ENABLE_color
uniform float u_color;
# endif
# ifdef ENABLE_brightness
uniform float u_brightness;
# endif
#endif

#ifdef DRAW_MODE_colorMask
uniform vec3 u_colorMask;
uniform float u_colorMaskTolerance;
#endif

#ifdef ENABLE_fisheye
uniform float u_fisheye;
#endif
#ifdef ENABLE_whirl
uniform float u_whirl;
#endif
#ifdef ENABLE_pixelate
uniform float u_pixelate;
#endif
uniform vec2 u_skinSize;
#ifdef ENABLE_mosaic
uniform float u_mosaic;
#endif
#ifdef ENABLE_ghost
uniform float u_ghost;
#endif

uniform float u_waveAmpX;
uniform float u_waveAmpY;
uniform float u_waveSizeX;
uniform float u_waveSizeY;
uniform float u_waveProgress;
uniform float u_saturation;
uniform float u_posterize;
uniform float u_contrast;
uniform float u_chromatic;
uniform float u_sepia;
uniform float u_red_e;
uniform float u_green_e;
uniform float u_blue_e;
uniform float u_unfocus;
uniform float u_blur;
uniform bool u_oldColor;
uniform bool u_repeat;
uniform bool u_stretchyWaves;
uniform float u_jumbleX;
uniform float u_jumbleY;
uniform float u_jumbleSeed;
uniform float u_effectCenterX;
uniform float u_effectCenterY;
uniform float u_stretchX;
uniform float u_stretchY;
uniform float u_sliceLeft;
uniform float u_sliceRight;
uniform float u_sliceTop;
uniform float u_sliceBottom;
uniform float u_outline;
uniform float u_outlineSize;
uniform float u_outlineColor;
uniform float u_outlineBrightness;
${ftLiquifyShaderUniforms}

#ifdef DRAW_MODE_line
varying vec4 v_lineColor;
varying float v_lineThickness;
varying float v_lineLength;
#endif

#ifdef DRAW_MODE_background
uniform vec4 u_backgroundColor;
#endif

uniform sampler2D u_skin;

#ifndef DRAW_MODE_background
varying vec2 v_texCoord;
#endif

#if !(defined(DRAW_MODE_line) || defined(DRAW_MODE_background))
varying highp vec2 v_fangameClipPosition;
#endif

const float epsilon = 1e-3;

#if !defined(DRAW_MODE_silhouette)

vec3 convertRGB2HSV(vec3 rgb)
{
  const vec4 hueOffsets = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  vec4 temp1 = rgb.b > rgb.g ? vec4(rgb.bg, hueOffsets.wz) : vec4(rgb.gb, hueOffsets.xy);
  vec4 temp2 = rgb.r > temp1.x ? vec4(rgb.r, temp1.yzx) : vec4(temp1.xyw, rgb.r);
  float m = min(temp2.y, temp2.w);
  float C = temp2.x - m;
  float V = temp2.x;
  return vec3(abs(temp2.z + (temp2.w - temp2.y) / (6.0 * C + epsilon)), C / (temp2.x + epsilon), V);
}
vec3 convertHue2RGB(float hue)
{
  float r = abs(hue * 6.0 - 3.0) - 1.0;
  float g = 2.0 - abs(hue * 6.0 - 2.0);
  float b = 2.0 - abs(hue * 6.0 - 4.0);
  return clamp(vec3(r, g, b), 0.0, 1.0);
}

vec3 convertHSV2RGB(vec3 hsv)
{
  vec3 rgb = convertHue2RGB(hsv.x);
  float c = hsv.z * hsv.y;
  return rgb * c + hsv.z - c;
}
#endif

const vec2 kCenter = vec2(0.5, 0.5);

highp vec2 ftEffectCostumeOffsetUV() {
  // UV effects keep their normal center.
  // The block simulates moving the costume artwork around the gray costume-center point,
  // so the texture is sampled from a shifted place after the effect math.
  return vec2(u_effectCenterX, -u_effectCenterY) / max(u_skinSize, vec2(1.0));
}

highp vec4 ftEffectiveRandomRange(float lowR, float highR, vec2 coordinates, float seed)
{
  lowp float r = (coordinates.x * 50.25313532) + (coordinates.y * 21.5453) + seed;
  highp float randomizer = r * r / max(seed, epsilon) / 5398932.234523;
  return mod(vec4(
    fract(sin(mod(randomizer * 91.3458, 1440.0)) * 47453.5453),
    fract(sin(mod(randomizer * 80.3458, 1440.0)) * 48456.5453),
    fract(sin(mod(randomizer * 95.3458, 1440.0)) * 42457.5453),
    fract(sin(mod(randomizer * 85.3458, 1440.0)) * 47553.5453)
  ) - lowR, highR - lowR);
}

highp float ftSliceRemapAxis(highp float uv, highp float stretchPercent, highp float sizePx, highp float startPx, highp float endPx) {
  highp float safeSize = max(sizePx, 1.0);
  highp float inStart = clamp(startPx / safeSize, 0.0, 1.0);
  highp float inEnd = clamp(endPx / safeSize, 0.0, 1.0 - inStart);
  highp float outStart = inStart / max(abs(stretchPercent) / 100.0, 0.0001);
  highp float outEnd = inEnd / max(abs(stretchPercent) / 100.0, 0.0001);

  if (outStart <= epsilon && outEnd <= epsilon) return uv;

  highp float outTotal = outStart + outEnd;
  if (outTotal >= 1.0) {
    highp float norm = 1.0 / max(outTotal, epsilon);
    outStart *= norm;
    outEnd *= norm;
  }

  if (uv <= outStart) {
    return outStart <= epsilon ? 0.0 : clamp((uv / outStart) * inStart, 0.0, inStart);
  }

  if (uv >= 1.0 - outEnd) {
    return outEnd <= epsilon ? 1.0 : 1.0 - clamp(((1.0 - uv) / outEnd) * inEnd, 0.0, inEnd);
  }

  highp float outMid = max(1.0 - outStart - outEnd, epsilon);
  highp float inMid = max(1.0 - inStart - inEnd, epsilon);
  return inStart + ((uv - outStart) / outMid) * inMid;
}

highp vec2 ftApplyStretchSliceUV(highp vec2 uv) {
  if (u_sliceLeft > 0.0 || u_sliceRight > 0.0) {
    uv.x = ftSliceRemapAxis(uv.x, u_stretchX, u_skinSize.x, u_sliceLeft, u_sliceRight);
  }
  if (u_sliceTop > 0.0 || u_sliceBottom > 0.0) {
    uv.y = ftSliceRemapAxis(uv.y, u_stretchY, u_skinSize.y, u_sliceTop, u_sliceBottom);
  }
  return uv;
}
${ftLiquifyShaderFunctions}

bool ftUVOutside(highp vec2 uv) {
  return uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0;
}

highp vec4 ftSampleEffective(highp vec2 uv) {
  highp vec2 sampleUV = ftApplyStretchSliceUV(uv);
  if (u_repeat) return texture2D(u_skin, fract(sampleUV));
  if (ftUVOutside(sampleUV)) return vec4(0.0);
  return texture2D(u_skin, sampleUV);
}

highp float ftSampleOutlineAlpha(highp vec2 uv) {
  highp vec2 sampleUV = ftApplyStretchSliceUV(uv);
  if (u_repeat) return texture2D(u_skin, fract(sampleUV)).a;
  if (ftUVOutside(sampleUV)) return 0.0;
  return texture2D(u_skin, sampleUV).a;
}

#ifndef DRAW_MODE_silhouette
highp vec3 ftOutlineRGB() {
  highp float hue = mod(u_outlineColor / 200.0, 1.0);
  if (hue < 0.0) hue += 1.0;
  highp float value = clamp(u_outlineBrightness / 100.0, 0.0, 2.0);
  return clamp(convertHSV2RGB(vec3(hue, 1.0, min(value, 1.0))) * max(value, 0.0), 0.0, 1.0);
}

void ftApplyOutline(inout highp vec4 color, highp vec2 uv) {
  highp float outlineStrength = clamp(u_outline / 100.0, 0.0, 1.0);
  highp float outlineRadius = clamp(u_outlineSize, 0.0, 32.0);
  if (outlineStrength <= 0.0 || outlineRadius <= 0.0) return;

  highp vec2 pixel = 1.0 / max(u_skinSize, vec2(1.0));
  highp float baseAlpha = clamp(color.a, 0.0, 1.0);
  highp float neighborAlpha = 0.0;

  for (int i = 1; i <= 32; i++) {
    highp float r = float(i);
    if (r > outlineRadius) break;
    highp vec2 stepUV = pixel * r;
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2( stepUV.x, 0.0)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2(-stepUV.x, 0.0)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2(0.0,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2(0.0, -stepUV.y)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2( stepUV.x,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2( stepUV.x, -stepUV.y)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2(-stepUV.x,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, ftSampleOutlineAlpha(uv + vec2(-stepUV.x, -stepUV.y)));
  }

  highp float outlineAlpha = neighborAlpha * (1.0 - baseAlpha) * outlineStrength;
  if (outlineAlpha <= 0.0) return;

  highp vec3 outlinePremul = ftOutlineRGB() * outlineAlpha;
  color.rgb = color.rgb + outlinePremul * (1.0 - color.a);
  color.a = min(1.0, color.a + outlineAlpha * (1.0 - color.a));
}
#endif

void main()
{
  #if !(defined(DRAW_MODE_line) || defined(DRAW_MODE_background))
  vec2 ftClipTexcoord = v_texCoord;
  vec2 texcoord0 = v_texCoord;

  if (u_waveAmpX != 0.0) {
    if (u_stretchyWaves) texcoord0.x += sin(u_waveProgress + texcoord0.x * u_waveSizeX) * u_waveAmpX;
    else texcoord0.y += sin(u_waveProgress + texcoord0.x * u_waveSizeX) * u_waveAmpX;
  }

  if (u_waveAmpY != 0.0) {
    if (u_stretchyWaves) texcoord0.y += sin(u_waveProgress + texcoord0.y * u_waveSizeY) * u_waveAmpY;
    else texcoord0.x += sin(u_waveProgress + texcoord0.y * u_waveSizeY) * u_waveAmpY;
  }

  if (u_jumbleX != 0.0 || u_jumbleY != 0.0) {
    vec2 costumePixel = floor(texcoord0 * u_skinSize);
    vec4 jumbleCoords = ftEffectiveRandomRange(0.0, 1.0, costumePixel, u_jumbleSeed);
    vec2 offsets = vec2(u_jumbleX / 100.0, u_jumbleY / 100.0);
    texcoord0.x = mix(texcoord0.x, jumbleCoords.x, offsets.x);
    texcoord0.y = mix(texcoord0.y, jumbleCoords.y, offsets.y);
  }

  bool ftOutlineActive = u_outline > 0.0 && u_outlineSize > 0.0;
  if (!u_repeat && ftUVOutside(texcoord0) && !ftOutlineActive) discard;

  #ifdef ENABLE_mosaic
  texcoord0 = fract(u_mosaic * texcoord0);
  #endif

  #ifdef ENABLE_pixelate
  {
    vec2 pixelTexelSize = u_skinSize / u_pixelate;
    texcoord0 = (floor(texcoord0 * pixelTexelSize) + kCenter) / pixelTexelSize;
  }
  #endif

  #ifdef ENABLE_whirl
  {
    const float kRadius = 0.5;
    vec2 offset = texcoord0 - kCenter;
    float offsetMagnitude = length(offset);
    float whirlFactor = max(1.0 - (offsetMagnitude / kRadius), 0.0);
    float whirlActual = u_whirl * whirlFactor * whirlFactor;
    float sinWhirl = sin(whirlActual);
    float cosWhirl = cos(whirlActual);
    mat2 rotationMatrix = mat2(cosWhirl, -sinWhirl, sinWhirl, cosWhirl);

    texcoord0 = rotationMatrix * offset + kCenter;
  }
  #endif

  #ifdef ENABLE_fisheye
  {
    vec2 vec = (texcoord0 - kCenter) / kCenter;
    float vecLength = length(vec);
    if (vecLength > epsilon) {
      float r = pow(min(vecLength, 1.0), u_fisheye) * max(1.0, vecLength);
      vec2 unit = vec / vecLength;
      texcoord0 = kCenter + r * unit * kCenter;
    }
  }
  #endif

  bool ftHasCenteredUVEffect =
    false
    #ifdef ENABLE_mosaic
    || (u_mosaic > 0.0)
    #endif
    #ifdef ENABLE_pixelate
    || (u_pixelate > 0.0)
    #endif
    #ifdef ENABLE_whirl
    || (u_whirl != 0.0)
    #endif
    #ifdef ENABLE_fisheye
    || (u_fisheye != 0.0)
    #endif
  ;

  if (ftHasCenteredUVEffect) {
    texcoord0 -= ftEffectCostumeOffsetUV();
  }

  if (abs(u_liquify) > epsilon) {
    texcoord0 = fangameToolsApplyLiquify(texcoord0, u_skinSize);
  }

  vec2 sampleCoord = ftApplyStretchSliceUV(texcoord0);
  if (u_repeat) {
    gl_FragColor = texture2D(u_skin, fract(sampleCoord));
  } else if (ftUVOutside(sampleCoord)) {
    gl_FragColor = vec4(0.0);
  } else {
    gl_FragColor = texture2D(u_skin, sampleCoord);
  }

  if (u_chromatic > 0.0) {
    vec4 left = ftSampleEffective(texcoord0 - vec2(u_chromatic / 800.0, 0.0));
    vec4 right = ftSampleEffective(texcoord0 + vec2(u_chromatic / 800.0, 0.0));
    gl_FragColor.xyz = vec3(left.x, gl_FragColor.y, right.z);
    gl_FragColor.w = (left.w + gl_FragColor.w + right.w) * 0.33333;
  }

  if (u_unfocus > 0.0) {
    float blurDist = u_unfocus / 1000.0;
    for (int i = 0; i < 4; i++) {
      float curDist = blurDist * float(i);
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(0.0, curDist));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(0.0, -curDist));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(curDist, 0.0));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-curDist, 0.0));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(curDist, curDist));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(curDist, -curDist));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-curDist, -curDist));
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-curDist, curDist));
    }
    gl_FragColor /= 33.0;
  }

  if (u_blur > 0.0) {
    vec2 pixelTexelSize = 1.0 / max(u_skinSize, vec2(1.0));
    float divider = 1.0;
    float unfocused = u_unfocus > 0.0 ? 1.0 / u_unfocus : 1.0;
    float dividerStep = 8.0 * unfocused;
    for (int i = 0; i < 128; i++) {
      if (float(i) >= u_blur) break;
      vec2 blurStep = pixelTexelSize * float(i);
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(0.0, blurStep.y)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(0.0, -blurStep.y)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(blurStep.x, 0.0)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-blurStep.x, 0.0)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(blurStep.x, blurStep.y)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(blurStep.x, -blurStep.y)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-blurStep.x, -blurStep.y)) * unfocused;
      gl_FragColor += ftSampleEffective(texcoord0 + vec2(-blurStep.x, blurStep.y)) * unfocused;
      divider += dividerStep;
    }
    gl_FragColor /= divider;
  }

  // Clipboxes are stage-space masks. Use the final sprite vertex position from
  // the vertex shader, not UV/effects-center/stretch remapped coordinates.
  vec2 pos = v_fangameClipPosition;

  if (r_clip0)
  {
    vec2 center = (r_clip1 + r_clip2) / 2.0;
    float cosv = cos(radians(r_clipDir + 90.0)), sinv = sin(radians(r_clipDir + 90.0));
    vec2 rpos;
    rpos.x = (pos.x - center.x) * cosv - (pos.y - center.y) * sinv;
    rpos.y = (pos.x - center.x) * sinv + (pos.y - center.y) * cosv;
    rpos += center;
    if (rpos.x < r_clip1.x || rpos.x > r_clip2.x || rpos.y < r_clip1.y || rpos.y > r_clip2.y) discard;
  }
  if (ir_clip0)
  {
    vec2 center = (ir_clip1 + ir_clip2) / 2.0;
    float cosv = cos(radians(ir_clipDir + 90.0)), sinv = sin(radians(ir_clipDir + 90.0));
    vec2 rpos;
    rpos.x = (pos.x - center.x) * cosv - (pos.y - center.y) * sinv;
    rpos.y = (pos.x - center.x) * sinv + (pos.y - center.y) * cosv;
    rpos += center;
    if (rpos.x >= ir_clip1.x && rpos.x <= ir_clip2.x && rpos.y >= ir_clip1.y && rpos.y <= ir_clip2.y) discard;
  }

  if (o_clip0)
  {
    float cosv = cos(radians(90.0 - o_clipDir)), sinv = sin(radians(90.0 - o_clipDir));
    vec2 rpos;
    rpos.x = (pos.x - o_clip1.x) * cosv + (pos.y - o_clip1.y) * sinv;
    rpos.y = -(pos.x - o_clip1.x) * sinv + (pos.y - o_clip1.y) * cosv;
    if (((rpos.x * rpos.x) / (o_clip2.x * o_clip2.x) + (rpos.y * rpos.y) / (o_clip2.y * o_clip2.y)) > 1.0) discard;
  }
  if (io_clip0)
  {
    float cosv = cos(radians(90.0 - io_clipDir)), sinv = sin(radians(90.0 - io_clipDir));
    vec2 rpos;
    rpos.x = (pos.x - io_clip1.x) * cosv + (pos.y - io_clip1.y) * sinv;
    rpos.y = -(pos.x - io_clip1.x) * sinv + (pos.y - io_clip1.y) * cosv;
    if (((rpos.x * rpos.x) / (io_clip2.x * io_clip2.x) + (rpos.y * rpos.y) / (io_clip2.y * io_clip2.y)) <= 1.0) discard;
  }

  if (t_clip0)
  {
    vec2 center = (t_clip1 + t_clip2 + t_clip3) / 3.0;
    float cosv = cos(radians(90.0 - t_clipDir)), sinv = sin(radians(90.0 - t_clipDir));
    vec2 rpos;
    rpos.x = center.x + (pos.x - center.x) * cosv - (pos.y - center.y) * sinv;
    rpos.y = center.y + (pos.x - center.x) * sinv + (pos.y - center.y) * cosv;
    float areaABC = abs((t_clip1.x * (t_clip2.y - t_clip3.y) + t_clip2.x * (t_clip3.y - t_clip1.y) + t_clip3.x * (t_clip1.y - t_clip2.y)) / 2.0);
    float areaPAB = abs((rpos.x * (t_clip1.y - t_clip2.y) + t_clip1.x * (t_clip2.y - rpos.y) + t_clip2.x * (rpos.y - t_clip1.y)) / 2.0);
    float areaPBC = abs((rpos.x * (t_clip2.y - t_clip3.y) + t_clip2.x * (t_clip3.y - rpos.y) + t_clip3.x * (rpos.y - t_clip2.y)) / 2.0);
    float areaPCA = abs((rpos.x * (t_clip3.y - t_clip1.y) + t_clip3.x * (t_clip1.y - rpos.y) + t_clip1.x * (rpos.y - t_clip3.y)) / 2.0);
    if (abs(areaABC - areaPAB - areaPBC - areaPCA) > epsilon) discard;
  }
  if (it_clip0)
  {
    vec2 center = (it_clip1 + it_clip2 + it_clip3) / 3.0;
    float cosv = cos(radians(it_clipDir + 90.0)), sinv = sin(radians(it_clipDir + 90.0));
    vec2 rpos;
    rpos.x = center.x + (pos.x - center.x) * cosv - (pos.y - center.y) * sinv;
    rpos.y = center.y + (pos.x - center.x) * sinv + (pos.y - center.y) * cosv;
    float areaABC = abs((it_clip1.x * (it_clip2.y - it_clip3.y) + it_clip2.x * (it_clip3.y - it_clip1.y) + it_clip3.x * (it_clip1.y - it_clip2.y)) / 2.0);
    float areaPAB = abs((rpos.x * (it_clip1.y - it_clip2.y) + it_clip1.x * (it_clip2.y - rpos.y) + it_clip2.x * (rpos.y - it_clip1.y)) / 2.0);
    float areaPBC = abs((rpos.x * (it_clip2.y - it_clip3.y) + it_clip2.x * (it_clip3.y - rpos.y) + it_clip3.x * (rpos.y - it_clip2.y)) / 2.0);
    float areaPCA = abs((rpos.x * (it_clip3.y - it_clip1.y) + it_clip3.x * (it_clip1.y - rpos.y) + it_clip1.x * (rpos.y - it_clip3.y)) / 2.0);
    if (abs(areaABC - areaPAB - areaPBC - areaPCA) <= epsilon) discard;
  }

  #ifndef DRAW_MODE_silhouette
  gl_FragColor.rgb = clamp(gl_FragColor.rgb / (gl_FragColor.a + epsilon), 0.0, 1.0);

  #ifdef ENABLE_color
  {
    vec3 hsv = convertRGB2HSV(gl_FragColor.xyz);

    if (u_oldColor) {
      const float minLightness = 0.11 / 2.0;
      const float minSaturation = 0.09;
      if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);
      else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);
    }

    hsv.x = mod(hsv.x + u_color, 1.0);
    if (hsv.x < 0.0) hsv.x += 1.0;

    gl_FragColor.rgb = convertHSV2RGB(hsv);
  }
  #endif

  gl_FragColor.rgb *= vec3(u_red_e / 100.0, u_green_e / 100.0, u_blue_e / 100.0);

  #ifdef ENABLE_brightness
  if (u_oldColor) gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(u_brightness), vec3(0), vec3(1));
  else {
    vec3 hsv = convertRGB2HSV(gl_FragColor.xyz);
    hsv.z += u_brightness;
    gl_FragColor.rgb = convertHSV2RGB(hsv);
  }
  #endif

  if (u_saturation != 0.0) {
    vec3 hsv = convertRGB2HSV(gl_FragColor.xyz);
    hsv.y += u_saturation / 100.0;
    gl_FragColor.rgb = convertHSV2RGB(hsv);
  }

  if (u_posterize != 100.0) {
    vec3 hsv = convertRGB2HSV(gl_FragColor.xyz);
    float blend = 1.0 / max(u_posterize, 1.0);
    hsv.y = ceil(hsv.y * u_posterize) * blend;
    hsv.z = ceil(hsv.z * u_posterize) * blend;
    gl_FragColor.rgb = convertHSV2RGB(hsv);
  }

  if (u_contrast != 100.0) {
    gl_FragColor.rgb = (gl_FragColor.rgb - 0.5) * (u_contrast / 100.0) + 0.5;
  }

  if (u_sepia >= 0.0) {
    float brightest = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(brightest, brightest * 0.75, brightest * 0.5), u_sepia / 100.0);
  }

  gl_FragColor.rgb *= gl_FragColor.a + epsilon;

  ftApplyOutline(gl_FragColor, texcoord0);

  #endif

  #ifdef ENABLE_ghost
  gl_FragColor *= u_ghost;
  #endif

  #ifdef DRAW_MODE_silhouette
  if (gl_FragColor.a == 0.0) discard;
  gl_FragColor = u_silhouetteColor;
  #else

  #ifdef DRAW_MODE_colorMask
  vec3 maskDistance = abs(gl_FragColor.rgb - u_colorMask);
  vec3 colorMaskTolerance = vec3(u_colorMaskTolerance, u_colorMaskTolerance, u_colorMaskTolerance);
  if (any(greaterThan(maskDistance, colorMaskTolerance))) discard;
  #endif
  #endif

  #ifdef DRAW_MODE_straightAlpha
  gl_FragColor.rgb /= gl_FragColor.a + epsilon;
  #endif

  #endif

  #ifdef DRAW_MODE_line

  float d = ((v_texCoord.x - clamp(v_texCoord.x, 0.0, v_lineLength)) * 0.5) + 0.5;
  float line = distance(vec2(0.5), vec2(d, v_texCoord.y)) * 2.0;
  line -= ((v_lineThickness - 1.0) * 0.5);

  gl_FragColor = v_lineColor * clamp(1.0 - line, 0.0, 1.0);
  #endif

  #ifdef DRAW_MODE_background
  gl_FragColor = u_backgroundColor;
  #endif
}`, vert =
`precision mediump float;

#ifdef DRAW_MODE_line
uniform vec2 u_stageSize;
attribute vec2 a_lineThicknessAndLength;
attribute vec4 a_penPoints;
attribute vec4 a_lineColor;

varying vec4 v_lineColor;
varying float v_lineThickness;
varying float v_lineLength;
varying vec4 v_penPoints;

const float epsilon = 1e-3;
#endif

#if !(defined(DRAW_MODE_line) || defined(DRAW_MODE_background))
uniform mat4 u_projectionMatrix;
uniform mat4 u_modelMatrix;
uniform float u_skewX;
uniform float u_skewY;
uniform float u_waveAmpX;
uniform float u_waveAmpY;
uniform bool u_repeat;
uniform float u_flipX;
uniform float u_flipY;
uniform float u_flipZ;
uniform float u_effectCenterX;
uniform float u_effectCenterY;
uniform float u_stretchX;
uniform float u_stretchY;
uniform float u_outline;
uniform float u_outlineSize;
uniform vec2 u_skinSize;
attribute vec2 a_texCoord;
#endif

attribute vec2 a_position;

varying vec2 v_texCoord;

#if !(defined(DRAW_MODE_line) || defined(DRAW_MODE_background))
varying highp vec2 v_fangameClipPosition;
#endif

void main() {
  #ifdef DRAW_MODE_line
  vec2 position = a_position;
  float expandedRadius = (a_lineThicknessAndLength.x * 0.5) + 1.4142135623730951;

  v_texCoord.x = mix(0.0, a_lineThicknessAndLength.y + (expandedRadius * 2.0), a_position.x) - expandedRadius;
  v_texCoord.y = ((a_position.y - 0.5) * expandedRadius) + 0.5;

  position.x *= a_lineThicknessAndLength.y + (2.0 * expandedRadius);
  position.y *= 2.0 * expandedRadius;

  position -= expandedRadius;

  vec2 pointDiff = a_penPoints.zw;

  pointDiff.x = (abs(pointDiff.x) < epsilon && abs(pointDiff.y) < epsilon) ? epsilon : pointDiff.x;
  vec2 normalized = pointDiff / max(a_lineThicknessAndLength.y, epsilon);
  position = mat2(normalized.x, normalized.y, -normalized.y, normalized.x) * position;

  position += a_penPoints.xy;

  position *= 2.0 / u_stageSize;
  gl_Position = vec4(position, 0, 1);

  v_lineColor = a_lineColor;
  v_lineThickness = a_lineThicknessAndLength.x;
  v_lineLength = a_lineThicknessAndLength.y;
  v_penPoints = a_penPoints;
  #elif defined(DRAW_MODE_background)
  gl_Position = vec4(a_position * 2.0, 0, 1);
  #else
  vec4 fangameEffectivePosition = vec4(a_position, 0, 0);
  v_texCoord = a_texCoord;

  if (u_outline > 0.0 && u_outlineSize > 0.0 && !u_repeat) {
    vec2 fangameOutlineScale = vec2(1.0) + (vec2(2.0 * clamp(u_outlineSize, 0.0, 32.0)) / max(u_skinSize, vec2(1.0)));
    fangameEffectivePosition.xy *= fangameOutlineScale;
    v_texCoord = ((v_texCoord - 0.5) * fangameOutlineScale) + 0.5;
  }

  // a_position is already relative to the costume editor's gray center.
  // Moving artwork inside the costume editor still changes the natural pivot.
  // This block adds an extra Scratch-pixel pivot offset on top of that.
  // Block center offset for Effects uses Scratch-style stage units.
  // Keep this raw so skew/flip/other Effects visibly pivot around the requested point.
  vec2 fangameEffectCenter = vec2(u_effectCenterX, u_effectCenterY);

  // Real Stretch is applied later by Scratch's rendered scale. For that one compensation
  // we use a proportional local value, so Stretch keeps feeling like Scratch/costume units.
  vec2 fangameStretchCenter = vec2(u_effectCenterX, u_effectCenterY) / max(u_skinSize, vec2(1.0));
  vec2 fangameStretchScale = max(abs(vec2(u_stretchX, u_stretchY)) / 100.0, vec2(0.0001));
  fangameEffectivePosition.xy += (1.0 / fangameStretchScale - 1.0) * fangameStretchCenter;

  fangameEffectivePosition.xy -= fangameEffectCenter;

  if ((u_waveAmpX != 0.0 || u_waveAmpY != 0.0) && !u_repeat) {
    float highest = abs(max(abs(u_waveAmpX), abs(u_waveAmpY)) * 2.0) + 1.0;
    fangameEffectivePosition.xyz *= highest;
    v_texCoord = ((v_texCoord - 0.5) * highest) + 0.5;
  }

  if (u_skewX != 0.0 || u_skewY != 0.0) {
    fangameEffectivePosition = mat4(
      1, u_skewY / 100.0, 0, 0,
      u_skewX / 100.0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    ) * fangameEffectivePosition;
  }

  if (u_flipX != 0.0 || u_flipY != 0.0) {
    mat4 mulMat = mat4(
      1, 0, 0, 0,
      0, 1, 0, 0,
      0, 0, 1, 0,
      0, 0, 0, 1
    );

    if (u_flipX != 0.0) {
      float radiansX = u_flipX / 31.8309526858;
      mulMat = mat4(
        cos(radiansX), 0, 0, sin(radiansX),
        0, 1, 0, 0,
        0, 0, 1, 0,
        sin(radiansX), 0, 0, cos(radiansX)
      ) * mulMat;
    }

    if (u_flipY != 0.0) {
      float radiansY = u_flipY / 31.8309526858;
      mulMat = mat4(
        1, 0, 0, 0,
        0, cos(radiansY), 0, sin(radiansY),
        0, 0, 1, 0,
        0, sin(radiansY), 0, cos(radiansY)
      ) * mulMat;
    }

    fangameEffectivePosition = fangameEffectivePosition * mulMat;
  }

  fangameEffectivePosition.xy += fangameEffectCenter;

  fangameEffectivePosition.w = (fangameEffectivePosition.w * u_flipZ * 0.01) + 1.0;
  vec4 fangameStagePosition = u_modelMatrix * fangameEffectivePosition;
  v_fangameClipPosition = fangameStagePosition.xy;
  gl_Position = u_projectionMatrix * fangameStagePosition;
  #endif
}`;


  const defaultVertexShader100 = "//Base Variables\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n \nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\n\nvarying highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Vertex Shader\nvoid main() {\ngl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\nv_color = a_color;\nv_texCoord = a_texCoord;\n}";
  const defaultFragmentShader100 = "//Base Variables\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\n\nvarying highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Fragment Shader\nvoid main() {\ngl_FragColor = texture2D(u_skin,v_texCoord);\n}";
  const defaultVertexShader300 = "#version 300 es\n//Base Variables\nin highp vec4 a_position;\nin highp vec4 a_color;\nin highp vec2 a_texCoord;\n \nout highp vec4 v_color;\nout highp vec2 v_texCoord;\n\nout highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Vertex Shader\nvoid main() {\ngl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\nv_color = a_color;\nv_texCoord = a_texCoord;\n}";
  const defaultFragmentShader300 = "#version 300 es\n//Base Variables\nin highp vec4 v_color;\nin highp vec2 v_texCoord;\n\nin highp float v_depth;\nout highp vec4 fragColor;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Fragment Shader\nvoid main() {\nfragColor = texture(u_skin,v_texCoord);\n}";
  const scratchEffectsShaderPrefix = "uniform highp float u_fisheye;\nuniform highp float u_whirl;\nuniform highp float u_pixelate;\nuniform highp vec2 u_skinSize;\nuniform highp float u_mosaic;\nuniform highp float u_ghost;\nuniform highp float u_brightness;\nuniform highp float u_color;\nuniform highp float u_effectCenterX;\nuniform highp float u_effectCenterY;\nconst highp vec2 scratch3_kCenter = vec2(0.5, 0.5);\nconst highp float scratch3_epsilon = 1e-3;\nhighp vec2 scratch3_effectCostumeOffsetUV() {\n  return vec2(u_effectCenterX, -u_effectCenterY) / max(u_skinSize, vec2(1.0));\n}\nhighp vec2 scratch3_uv_replacement = vec2(0,0);\nhighp vec3 scratch3_convertRGB2HSV(highp vec3 rgb)\n{\n  const highp vec4 hueOffsets = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);\n  highp vec4 temp1 = rgb.b > rgb.g ? vec4(rgb.bg, hueOffsets.wz) : vec4(rgb.gb, hueOffsets.xy);\n  highp vec4 temp2 = rgb.r > temp1.x ? vec4(rgb.r, temp1.yzx) : vec4(temp1.xyw, rgb.r);\n  highp float m = min(temp2.y, temp2.w);\n  highp float C = temp2.x - m;\n  highp float V = temp2.x;\n  return vec3(\n    abs(temp2.z + (temp2.w - temp2.y) / (6.0 * C + scratch3_epsilon)),\n    C / (temp2.x + scratch3_epsilon),\n    V);\n}\nhighp vec3 scratch3_convertHue2RGB(highp float hue)\n{\n  highp float r = abs(hue * 6.0 - 3.0) - 1.0;\n  highp float g = 2.0 - abs(hue * 6.0 - 2.0);\n  highp float b = 2.0 - abs(hue * 6.0 - 4.0);\n  return clamp(vec3(r, g, b), 0.0, 1.0);\n}\nhighp vec3 scratch3_convertHSV2RGB(highp vec3 hsv)\n{\n  highp vec3 rgb = scratch3_convertHue2RGB(hsv.x);\n  highp float c = hsv.z * hsv.y;\n  return rgb * c + hsv.z - c;\n}\nhighp vec2 scratch3_apply_UV_Effects(highp vec2 scratch3_input_uv) {\n  bool hasCenteredEffect = false;\n  if (u_mosaic > 0.0) {\n    scratch3_input_uv = fract(u_mosaic * scratch3_input_uv);\n    hasCenteredEffect = true;\n  }\n  if (u_pixelate > 0.0) {\n    highp vec2 pixelTexelSize = u_skinSize / u_pixelate;\n    scratch3_input_uv = (floor(scratch3_input_uv * pixelTexelSize) + scratch3_kCenter) / pixelTexelSize;\n    hasCenteredEffect = true;\n  }\n  if (u_whirl != 0.0) {\n    const highp float kRadius = 0.5;\n    highp vec2 offset = scratch3_input_uv - scratch3_kCenter;\n    highp float offsetMagnitude = length(offset);\n    highp float whirlFactor = max(1.0 - (offsetMagnitude / kRadius), 0.0);\n    highp float whirlActual = u_whirl * whirlFactor * whirlFactor;\n    highp float sinWhirl = sin(whirlActual);\n    highp float cosWhirl = cos(whirlActual);\n    highp mat2 rotationMatrix = mat2(\n      cosWhirl, -sinWhirl,\n      sinWhirl, cosWhirl\n    );\n    scratch3_input_uv = rotationMatrix * offset + scratch3_kCenter;\n    hasCenteredEffect = true;\n  }\n  if (u_fisheye != 0.0) {\n    highp vec2 vec = (scratch3_input_uv - scratch3_kCenter) / scratch3_kCenter;\n    highp float vecLength = length(vec);\n    if (vecLength > scratch3_epsilon) {\n      highp float r = pow(min(vecLength, 1.0), u_fisheye) * max(1.0, vecLength);\n      highp vec2 unit = vec / vecLength;\n      scratch3_input_uv = scratch3_kCenter + r * unit * scratch3_kCenter;\n    }\n    hasCenteredEffect = true;\n  }\n  if (hasCenteredEffect) scratch3_input_uv -= scratch3_effectCostumeOffsetUV();\n  return scratch3_input_uv;\n}\nhighp vec4 scratch3_apply_color_Effects(highp vec4 scratch3_input_color) {\n  scratch3_input_color.rgb = clamp(scratch3_input_color.rgb / (scratch3_input_color.a + scratch3_epsilon), 0.0, 1.0);\n  {\n    highp vec3 hsv = scratch3_convertRGB2HSV(scratch3_input_color.xyz);\n    const highp float minLightness = 0.11 / 2.0;\n    const highp float minSaturation = 0.09;\n    if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);\n    else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);\n    hsv.x = mod(hsv.x + u_color, 1.0);\n    if (hsv.x < 0.0) hsv.x += 1.0;\n    scratch3_input_color.rgb = scratch3_convertHSV2RGB(hsv);\n  }\n  scratch3_input_color.rgb = clamp(scratch3_input_color.rgb + vec3(u_brightness), vec3(0), vec3(1));\n  scratch3_input_color.rgb *= scratch3_input_color.a + scratch3_epsilon;\n  scratch3_input_color *= u_ghost;\n  return scratch3_input_color;\n}"
  const clippingShaderPrefixCore = `
uniform bool sc_r0; uniform highp vec2 sc_r1; uniform highp vec2 sc_r2; uniform highp float sc_rdir;
uniform bool sc_ir0; uniform highp vec2 sc_ir1; uniform highp vec2 sc_ir2; uniform highp float sc_irdir;
uniform bool sc_o0; uniform highp vec2 sc_o1; uniform highp vec2 sc_o2; uniform highp float sc_odir;
uniform bool sc_io0; uniform highp vec2 sc_io1; uniform highp vec2 sc_io2; uniform highp float sc_iodir;
uniform bool sc_t0; uniform highp vec2 sc_t1; uniform highp vec2 sc_t2; uniform highp vec2 sc_t3; uniform highp float sc_tdir;
uniform bool sc_it0; uniform highp vec2 sc_it1; uniform highp vec2 sc_it2; uniform highp vec2 sc_it3; uniform highp float sc_itdir;
uniform highp vec2 sc_spos; uniform highp vec2 sc_stexwh; uniform highp vec2 sc_scenter; uniform highp vec2 sc_ssize; uniform highp float sc_sdir;
const highp float sc_eps = 1e-3;
highp vec2 sc_rot(highp vec2 p, highp vec2 c, highp float deg) { highp float co = cos(radians(deg)); highp float si = sin(radians(deg)); highp vec2 d = p - c; return vec2(c.x + d.x * co - d.y * si, c.y + d.x * si + d.y * co); }
highp vec2 sc_sprite_pos(highp vec2 uv) { highp vec2 tpos = vec2(sc_spos.x - sc_stexwh.x / 2.0 + uv.x * sc_stexwh.x, sc_spos.y + sc_stexwh.y / 2.0 - uv.y * sc_stexwh.y); highp vec2 rcfix = vec2(sc_stexwh.x / 2.0 - sc_scenter.x * sc_ssize.x / 100.0, sc_scenter.y * sc_ssize.y / 100.0 - sc_stexwh.y / 2.0); highp vec2 dxy = tpos - sc_spos + rcfix; highp float co = cos(radians(sc_sdir - 90.0)); highp float si = sin(radians(sc_sdir - 90.0)); return vec2(sc_spos.x + (dxy.x * co + dxy.y * si), sc_spos.y + (-dxy.x * si + dxy.y * co)); }
bool sc_in_rect(highp vec2 p, highp vec2 mn, highp vec2 mx, highp float dir) { highp vec2 c = (mn + mx) / 2.0; highp vec2 rp = sc_rot(p, c, dir + 90.0); return rp.x >= mn.x && rp.x <= mx.x && rp.y >= mn.y && rp.y <= mx.y; }
bool sc_in_oval(highp vec2 p, highp vec2 c, highp vec2 r, highp float dir) { highp vec2 rp = sc_rot(p, c, 90.0 - dir) - c; highp vec2 sr = max(abs(r), vec2(sc_eps)); return ((rp.x * rp.x) / (sr.x * sr.x) + (rp.y * rp.y) / (sr.y * sr.y)) <= 1.0; }
bool sc_in_tri(highp vec2 p, highp vec2 a, highp vec2 b, highp vec2 c, highp float dir) { highp vec2 cen = (a + b + c) / 3.0; highp vec2 rp = sc_rot(p, cen, 90.0 - dir); highp float abc = abs((a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y)) / 2.0); highp float pab = abs((rp.x * (a.y - b.y) + a.x * (b.y - rp.y) + b.x * (rp.y - a.y)) / 2.0); highp float pbc = abs((rp.x * (b.y - c.y) + b.x * (c.y - rp.y) + c.x * (rp.y - b.y)) / 2.0); highp float pca = abs((rp.x * (c.y - a.y) + c.x * (a.y - rp.y) + a.x * (rp.y - c.y)) / 2.0); return abs(abc - pab - pbc - pca) <= sc_eps; }
void sc_clip_at_pos(highp vec2 p) { if (sc_r0 && !sc_in_rect(p, sc_r1, sc_r2, sc_rdir)) discard; if (sc_ir0 && sc_in_rect(p, sc_ir1, sc_ir2, sc_irdir)) discard; if (sc_o0 && !sc_in_oval(p, sc_o1, sc_o2, sc_odir)) discard; if (sc_io0 && sc_in_oval(p, sc_io1, sc_io2, sc_iodir)) discard; if (sc_t0 && !sc_in_tri(p, sc_t1, sc_t2, sc_t3, sc_tdir)) discard; if (sc_it0 && sc_in_tri(p, sc_it1, sc_it2, sc_it3, sc_itdir)) discard; }
void sc_clip_uv_fallback(highp vec2 uv) { sc_clip_at_pos(sc_sprite_pos(uv)); }
void sc_clip(highp vec2 uv) { sc_clip_at_pos(fangameToolsStageClipPosition); }
`;

  function addShaderPrefix(source, prefix) {
    if (source.includes("#version 300 es")) return "#version 300 es\n" + prefix + source.replace("#version 300 es", "");
    return prefix + source;
  }
  function addClippingShaderPrefix(source) {
    const varyingDecl = source.includes("#version 300 es")
      ? "in highp vec2 fangameToolsStageClipPosition;\n"
      : "varying highp vec2 fangameToolsStageClipPosition;\n";
    return addShaderPrefix(source, varyingDecl + clippingShaderPrefixCore);
  }
  function injectClippingCall(source, uvExpression) {
    return source.replace(/void\s+(?:main|fragment)\s*\(\s*\)\s*\{/, match => `${match}\n  sc_clip(${uvExpression});`);
  }

  //Pen+ Addon API
  let penPlus;
  if (!Scratch.vm.runtime.ext_obviousalexc_penPlus) {
    penPlus = {
      _handlePMvsEM(variableName) {
        switch (variableName) {
          case "--menu-bar-background":
            return Scratch.extensions.isElectraMod
              ? "var(--menu-bar-background, hsla(244, 23%, 48%, 1))"
              : "var(--menu-bar-background, #009CCC)";

          case "--ui-modal-overlay":
            return Scratch.extensions.isElectraMod
              ? "var(--ui-modal-overlay, hsla(244, 23%, 48%, 0.9))"
              : "var(--ui-modal-overlay, hsla(194, 100%, 65%, 0.9))";

          default:
            break;
        }
      },
      
      _setupTheme() {
        //Use a predefined pen+ theme if packaged
        if (typeof scaffolding !== "undefined") {
          this._menuBarBackground = "#0FBD8C";
          this._defaultBackgroundColor = "white";
          this._textColor = "black";
          this._buttonShadow = "hsla(0, 0%, 0%, 0.15)";
          this.fade = "#0FBD8CDD";
          this._shadowBorder = "hsla(0, 100%, 100%, 0.25)";
          return;
        }

        //Also if this looks bad it's due to prettier
        //I support friendly competition!
        this._menuBarBackground = Scratch.extensions.isPenguinMod
          ? //This is penguinmod blue
            this._handlePMvsEM("--menu-bar-background")
          : //Turbowarp
            "var(--menu-bar-background)";

        //Of course due to the GUI version differences I need to conduct some checks on these
        this._defaultBackgroundColor = Scratch.extensions.isPenguinMod
          ? //Wierd old turbowarp vm thingy right here
            document.body.getAttribute("theme") == "dark"
            ? "var(--ui-primary)"
            : "white"
          : //New accent stuff me likey.
            "var(--ui-modal-background)";

        //But in general its fine
        this._textColor = Scratch.extensions.isPenguinMod
          ? document.body.getAttribute("theme") == "dark"
            ? "white"
            : "black"
          : //Again with the accents. Me likey
            "var(--ui-modal-foreground)";

        this._buttonShadow = Scratch.extensions.isPenguinMod
          ? "hsla(0, 0%, 0%, 0.15)"
          : "var(--ui-black-transparent)";

        this.fade = this._handlePMvsEM("--ui-modal-overlay");

        this._shadowBorder = Scratch.extensions.isPenguinMod
          ? "hsla(0, 100%, 100%, 0.25)"
          : "var(--ui-white-transparent)";
      },
      
      animationKeyframes: {
        open: {
          IFRAME: [{ top: "100%", easing: "ease-out" }, { top: "10%" }],
          BG: [
            { filter: "opacity(0%)", easing: "ease-out" },
            { filter: "opacity(100%)" },
          ],
        },
        close: {
          IFRAME: [{ top: "10%", easing: "ease-in" }, { top: "-100%" }],
          BG: [
            { filter: "opacity(100%)", easing: "ease-in" },
            { filter: "opacity(0%)" },
          ],
        },
      },
      
      __determineHostName() {
        let returnedURL = "project";
        const splitURL = window.location.hostname.split(".");
        if (splitURL.length > 2) {
          returnedURL = splitURL[1].toLowerCase();
          if (this.urlHandleTypes[returnedURL]) {
            //IF WE DO HAVE TO DO SOME SPECIAL HANDLING!
            const handleType = this.urlHandleTypes[returnedURL].handle;
            switch (typeof handleType) {
              //If it is a number we get the split number.
              case "number":
                returnedURL = splitURL[handleType];
                break;

              //If it is a string use the string
              case "string":
                returnedURL = handleType;
                break;

              //If it is a function we run the function.
              case "function":
                returnedURL = handleType(window.location.href);
                break;
            }
          }
        } else {
          returnedURL = splitURL[0];
        }

        return returnedURL;
      },
      
      async openShaderEditor() {
        //Handle experimental versions
        const frameSource =
          "https://pen-group.github.io/penPlus-shader-editor/Source/" +
          (this.isExperimental ? "?experimental=true" : "");

        if (!(await Scratch.canEmbed(frameSource))) {
          return;
        }

        //Styling the background and IFrame
        const bgFade = document.createElement("div");
        bgFade.style.width = "100%";
        bgFade.style.height = "100%";

        bgFade.style.position = "absolute";
        bgFade.style.left = "0px";
        bgFade.style.top = "0px";

        bgFade.style.backgroundColor = this.fade;
        bgFade.style.filter = "opacity(100%)";

        bgFade.style.zIndex = "10000";

        document.body.appendChild(bgFade);

        this.IFrame = document.createElement("iframe");
        this.IFrame.style.backgroundColor = this._menuBarBackground;
        this.IFrame.style.width = "80%";
        this.IFrame.style.height = "80%";
        this.IFrame.style.borderRadius = "8px";
        this.IFrame.style.borderColor = this._shadowBorder;
        this.IFrame.style.borderWidth = "4px";
        this.IFrame.style.borderStyle = "solid";

        this.IFrame.style.position = "absolute";
        this.IFrame.style.left = "10%";
        this.IFrame.style.top = "10%";

        this.IFrame.style.zIndex = "10001";

        //Determine the Set up the initial variables
        this.IFrame.onload = () => {
          let hostname = this.__determineHostName();

          this.IFrame.contentWindow.postMessage(
            {
              type: "REGISTER_PARENT",
              exitButton: true,
              importText: `Import from ${hostname.replace(
                /\w\S*/g,
                function (txt) {
                  return (
                    txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
                  );
                }
              )}`,
              exportText: `Export to ${hostname.replace(/\w\S*/g, function (txt) {
                return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
              })}`,
            },
            //Target URL
            this.IFrame.src
          );
        };

        this.IFrame.closeIframe = () => {
          document.body.style.overflowY = "hidden";

          this.IFrame.animate(this.animationKeyframes.close.IFRAME, 1000);
          bgFade.animate(this.animationKeyframes.close.BG, 1000);

          //Can't get animationend to work.
          setTimeout(() => {
            document.body.removeChild(this.IFrame);
            document.body.removeChild(bgFade);
          }, 1000);
        };

        this.IFrame.src = frameSource;

        //Popup animation
        document.body.style.overflowY = "hidden";
        this.IFrame.animate(this.animationKeyframes.open.IFRAME, 1000);
        bgFade.animate(this.animationKeyframes.open.BG, 1000);

        //Add the IFrame to the body
        document.body.appendChild(this.IFrame);
      },
      
      _shaderManagerModal() {
        const bgFade = document.createElement("div");
        bgFade.style.width = "100%";
        bgFade.style.height = "100%";

        bgFade.style.position = "absolute";
        bgFade.style.left = "0px";
        bgFade.style.top = "0px";

        bgFade.style.backgroundColor = this.fade;

        bgFade.style.zIndex = "10001";

        document.body.appendChild(bgFade);

        const shaderManager = document.createElement("div");

        //Create our menu modal
        shaderManager.style.backgroundColor = this._menuBarBackground;
        shaderManager.style.width = "50%";
        shaderManager.style.height = "50%";
        shaderManager.style.position = "relative";
        shaderManager.style.top = "50%";
        shaderManager.style.left = "50%";
        shaderManager.style.borderRadius = "8px";
        shaderManager.style.borderColor = this._shadowBorder;
        shaderManager.style.borderWidth = "4px";
        shaderManager.style.borderStyle = "solid";
        shaderManager.style.aspectRatio = "5/3";
        shaderManager.style.transform = "translate(-50%,25%)";
        shaderManager.style.zIndex = "10002";

        //!DONT FORGET THIS IS HERE
        shaderManager.style.textAlign = "center";

        shaderManager.style.color = "#ffffff";

        document.body.appendChild(shaderManager);

        //This is the text that shows up on-top of the modal
        const topText = document.createElement("div");

        topText.style.width = "100%";
        topText.style.height = "48px";
        topText.style.top = "0px";
        topText.style.left = "0px";
        topText.style.position = "absolute";
        topText.style.transform = "translate(0%,12px)";

        topText.style.fontSize = "24px";

        topText.textContent = "Shader Manager";

        shaderManager.appendChild(topText);

        //Then we have the inner panel. Where most of the ui goes
        const shaderPanel = document.createElement("div");

        shaderPanel.style.backgroundColor = this._defaultBackgroundColor;
        shaderPanel.style.width = "100%";
        shaderPanel.style.height = "calc(100% - 48px)";
        shaderPanel.style.position = "absolute";
        shaderPanel.style.top = "48px";
        shaderPanel.style.left = "0%";
        shaderPanel.style.borderBottomLeftRadius = "4px";
        shaderPanel.style.borderBottomRightRadius = "4px";

        shaderManager.appendChild(shaderPanel);

        //The actual container no filter to avoid buggy things
        const closeMenu = document.createElement("div");

        closeMenu.style.width = "1.75rem";
        closeMenu.style.height = "1.75rem";
        closeMenu.style.backgroundColor = this._buttonShadow;
        closeMenu.style.position = "absolute";
        closeMenu.style.left = "calc(100% - 2rem)";
        closeMenu.style.top = "0.25rem";
        closeMenu.style.borderRadius = "50%";
        closeMenu.style.alignItems = "center";
        closeMenu.style.justifyContent = "center";
        closeMenu.style.display = "flex";
        closeMenu.style.cursor = "pointer";
        closeMenu.style.transition = "all 0.15s ease-out";
        closeMenu.style.transform = "translate(-50%,25%)";

        //Animation stuffs
        closeMenu.onmouseenter = () => {
          closeMenu.style.transform = "translate(-50%,25%) scale(1.1,1.1)";
        };

        //More animation
        closeMenu.onmouseleave = () => {
          closeMenu.style.transform = "translate(-50%,25%) scale(1,1)";
        };

        //Just the close button
        closeMenu.onclick = () => {
          document.body.removeChild(bgFade);
          document.body.removeChild(shaderManager);
        };

        shaderManager.appendChild(closeMenu);

        //The close button for the menu
        const xImage = document.createElement("img");
        xImage.src =
          "data:image/svg+xml;base64,PHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3LjQ4IDcuNDgiPjxkZWZzPjxzdHlsZT4uY2xzLTF7ZmlsbDpub25lO3N0cm9rZTojZmZmO3N0cm9rZS1saW5lY2FwOnJvdW5kO3N0cm9rZS1saW5lam9pbjpyb3VuZDtzdHJva2Utd2lkdGg6MnB4O308L3N0eWxlPjwvZGVmcz48dGl0bGU+aWNvbi0tYWRkPC90aXRsZT48bGluZSBjbGFzcz0iY2xzLTEiIHgxPSIzLjc0IiB5MT0iNi40OCIgeDI9IjMuNzQiIHkyPSIxIi8+PGxpbmUgY2xhc3M9ImNscy0xIiB4MT0iMSIgeTE9IjMuNzQiIHgyPSI2LjQ4IiB5Mj0iMy43NCIvPjwvc3ZnPg==";

        xImage.style.width = "0.75rem";
        xImage.style.height = "0.75rem";
        xImage.style.margin = "0.25rem";
        xImage.style.transform = "rotate(45deg)";

        closeMenu.appendChild(xImage);

        return {
          shaderPanel: shaderPanel,
          closeFunc: () => {
            document.body.removeChild(bgFade);
            document.body.removeChild(shaderManager);
          },
          resizeFunc: (width, height) => {
            shaderManager.style.aspectRatio = width + "/" + height;
            shaderManager.style.width = width > height ? "auto" : width + "%";
            shaderManager.style.height = height >= width ? "auto" : height + "%";
          },
          nameFunc: (name) => {
            topText.textContent = name;
          },
        };
      },
      
      openShaderManager(reason) {
        const { shaderPanel, closeFunc, resizeFunc } = this._shaderManagerModal();

        //Since I'm using a switch we do this.
        let menuSpecificVars = {};

        switch (reason) {
          case "save":
            //The neat background color. Using a filter to limit the amount of colouring operations
            menuSpecificVars.savePanel = document.createElement("div");

            menuSpecificVars.savePanel.style.width = "60%";
            menuSpecificVars.savePanel.style.height = "100%";
            menuSpecificVars.savePanel.style.backgroundColor =
              this._menuBarBackground;
            menuSpecificVars.savePanel.style.filter = "opacity(50%)";
            menuSpecificVars.savePanel.style.position = "absolute";

            shaderPanel.appendChild(menuSpecificVars.savePanel);

            //The actual container no filter to avoid buggy things
            menuSpecificVars.saveStuffHolder = document.createElement("div");

            menuSpecificVars.saveStuffHolder.style.width = "60%";
            menuSpecificVars.saveStuffHolder.style.height = "100%";
            menuSpecificVars.saveStuffHolder.style.backgroundColor = "#00000000";
            menuSpecificVars.saveStuffHolder.style.position = "absolute";

            shaderPanel.appendChild(menuSpecificVars.saveStuffHolder);

            //A whole lotta hub jubba for the input box. Though I want it to be supported natively even in a non GUI enviornment
            menuSpecificVars.shadername = document.createElement("input");
            menuSpecificVars.shadername.type = "text";
            menuSpecificVars.shadername.style.backgroundColor =
            this._defaultBackgroundColor;
            menuSpecificVars.shadername.style.fontSize = "1rem";
            menuSpecificVars.shadername.style.fontWeight = "bold";
            menuSpecificVars.shadername.style.borderRadius = "4px";
            menuSpecificVars.shadername.style.borderWidth = "1px";
            menuSpecificVars.shadername.style.borderStyle = "solid";
            menuSpecificVars.shadername.style.borderColor = "#404040";
            menuSpecificVars.shadername.style.color = "#ffffff";
            menuSpecificVars.shadername.style.position = "absolute";
            menuSpecificVars.shadername.style.top = "10%";
            menuSpecificVars.shadername.style.left = "50%";
            menuSpecificVars.shadername.style.transform = "translate(-50%,0%)";
            menuSpecificVars.shadername.style.height = "2rem";
            menuSpecificVars.shadername.style.color = this._textColor;
            menuSpecificVars.shadername.style.zIndex = "10005";
            menuSpecificVars.shadername.maxLength = 20;

            menuSpecificVars.shadername.placeholder = "Shader Name";

            //I dunno why prettier feels the need to do this. I feel like it makes it more unreadable.
            menuSpecificVars.saveStuffHolder.appendChild(
              menuSpecificVars.shadername
            );

            //Save Button
            menuSpecificVars.saveButton = document.createElement("button");

            menuSpecificVars.saveButton.innerText = "Save";
            menuSpecificVars.saveButton.style.cursor = "pointer";
            menuSpecificVars.saveButton.style.padding = "0.75rem 1rem";
            menuSpecificVars.saveButton.style.borderRadius = "0.25rem";
            menuSpecificVars.saveButton.style.boxSizing = "border-box";
            menuSpecificVars.saveButton.style.borderStyle = "solid";
            menuSpecificVars.saveButton.style.borderWidth = "0px";
            menuSpecificVars.saveButton.style.position = "absolute";
            menuSpecificVars.saveButton.style.top = "20%";
            menuSpecificVars.saveButton.style.left = "50%";
            menuSpecificVars.saveButton.style.backgroundColor =
              this._menuBarBackground;
            menuSpecificVars.saveButton.style.transform = "translate(-50%,0%)";

            menuSpecificVars.saveButton.onclick = () => {
              if (menuSpecificVars.shadername.value.length == 0) return;
              this.saveShader(menuSpecificVars.shadername.value, this.savingData);
              closeFunc();
            };

            menuSpecificVars.saveStuffHolder.appendChild(
              menuSpecificVars.saveButton
            );

            //A container containing already existing shaders and some text to accompony them.
            menuSpecificVars.existingShaderHolder = document.createElement("div");

            menuSpecificVars.existingShaderHolder.style.width = "40%";
            menuSpecificVars.existingShaderHolder.style.height = "100%";
            menuSpecificVars.existingShaderHolder.style.left = "60%";
            menuSpecificVars.existingShaderHolder.style.backgroundColor =
              "#00000000";
            menuSpecificVars.existingShaderHolder.style.position = "absolute";

            shaderPanel.appendChild(menuSpecificVars.existingShaderHolder);

            menuSpecificVars.existingText = document.createElement("div");

            menuSpecificVars.existingText.style.width = "100%";
            menuSpecificVars.existingText.style.height = "48px";
            menuSpecificVars.existingText.style.top = "0px";
            menuSpecificVars.existingText.style.left = "0px";
            menuSpecificVars.existingText.style.position = "absolute";
            menuSpecificVars.existingText.style.transform = "translate(0%,8px)";
            menuSpecificVars.existingText.style.color = this._textColor;

            menuSpecificVars.existingText.style.fontSize = "16px";

            menuSpecificVars.existingText.textContent = "Project Shaders";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingText
            );

            //The background for existing shaders
            menuSpecificVars.existingDivBackground =
              document.createElement("div");

            menuSpecificVars.existingDivBackground.style.backgroundColor =
              this._menuBarBackground;
            menuSpecificVars.existingDivBackground.style.width = "100%";
            menuSpecificVars.existingDivBackground.style.height =
              "calc(100% - 32px)";
            menuSpecificVars.existingDivBackground.style.position = "absolute";
            menuSpecificVars.existingDivBackground.style.top = "32px";
            menuSpecificVars.existingDivBackground.style.left = "0%";
            menuSpecificVars.existingDivBackground.style.filter = "opacity(25%)";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingDivBackground
            );

            //The container for existing shaders
            menuSpecificVars.existingDiv = document.createElement("div");

            menuSpecificVars.existingDiv.style.backgroundColor = "#00000000";
            menuSpecificVars.existingDiv.style.width = "100%";
            menuSpecificVars.existingDiv.style.height = "calc(100% - 32px)";
            menuSpecificVars.existingDiv.style.position = "absolute";
            menuSpecificVars.existingDiv.style.top = "32px";
            menuSpecificVars.existingDiv.style.left = "0%";
            menuSpecificVars.existingDiv.style.overflowY = "auto";
            menuSpecificVars.existingDiv.style.overflowX = "hidden";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingDiv
            );

            Object.keys(this.shaders).forEach((shader) => {
              const shaderDiv = document.createElement("div");
              shaderDiv.style.width = "100%";
              shaderDiv.style.height = "48px";
              shaderDiv.style.color = "#ffffff";
              shaderDiv.style.marginBottom = "2px";
              shaderDiv.style.backgroundColor = this._menuBarBackground;

              shaderDiv.style.cursor = "pointer";

              shaderDiv.onclick = () => {
                this.saveShader(shader, this.savingData);
                closeFunc();
              };

              menuSpecificVars.existingDiv.appendChild(shaderDiv);

              const modifyDate = new Date(this.shaders[shader].modifyDate);

              const nameDiv = document.createElement("div");
              nameDiv.style.position = "absolute";
              nameDiv.style.width = "100%";
              nameDiv.style.height = "48px";
              nameDiv.style.transform = "translate(5%,5%)";
              nameDiv.style.textAlign = "left";
              nameDiv.innerText = `${shader}\nModified: ${modifyDate.getDate()}/${modifyDate.getMonth() + 1}/${modifyDate.getFullYear()} ${modifyDate.getHours() % 12 == 0 ? 12 : modifyDate.getHours() % 12}:${modifyDate.getMinutes()} ${modifyDate.getHours() > 11 ? "PM" : "AM"}`;

              shaderDiv.appendChild(nameDiv);
            });
            break;

          case "load":
            //Resize this manager to fit better
            resizeFunc(25, 30);
            //A container containing already existing shaders and some text to accompony them.
            menuSpecificVars.existingShaderHolder = document.createElement("div");

            menuSpecificVars.existingShaderHolder.style.width = "100%";
            menuSpecificVars.existingShaderHolder.style.height = "100%";
            menuSpecificVars.existingShaderHolder.style.left = "0%";
            menuSpecificVars.existingShaderHolder.style.backgroundColor =
              "#00000000";
            menuSpecificVars.existingShaderHolder.style.position = "absolute";

            shaderPanel.appendChild(menuSpecificVars.existingShaderHolder);

            menuSpecificVars.existingText = document.createElement("div");

            menuSpecificVars.existingText.style.width = "100%";
            menuSpecificVars.existingText.style.height = "48px";
            menuSpecificVars.existingText.style.top = "0px";
            menuSpecificVars.existingText.style.left = "0px";
            menuSpecificVars.existingText.style.position = "absolute";
            menuSpecificVars.existingText.style.transform = "translate(0%,8px)";
            menuSpecificVars.existingText.style.color = this._textColor;

            menuSpecificVars.existingText.style.fontSize = "16px";

            menuSpecificVars.existingText.textContent = "Project Shaders";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingText
            );

            //The background for existing shaders
            menuSpecificVars.existingDivBackground =
              document.createElement("div");

            menuSpecificVars.existingDivBackground.style.backgroundColor =
              this._menuBarBackground;
            menuSpecificVars.existingDivBackground.style.width = "100%";
            menuSpecificVars.existingDivBackground.style.height =
              "calc(100% - 32px)";
            menuSpecificVars.existingDivBackground.style.position = "absolute";
            menuSpecificVars.existingDivBackground.style.top = "32px";
            menuSpecificVars.existingDivBackground.style.left = "0%";
            menuSpecificVars.existingDivBackground.style.filter = "opacity(25%)";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingDivBackground
            );

            //The container for existing shaders
            menuSpecificVars.existingDiv = document.createElement("div");

            menuSpecificVars.existingDiv.style.backgroundColor = "#00000000";
            menuSpecificVars.existingDiv.style.width = "100%";
            menuSpecificVars.existingDiv.style.height = "calc(100% - 32px)";
            menuSpecificVars.existingDiv.style.position = "absolute";
            menuSpecificVars.existingDiv.style.top = "32px";
            menuSpecificVars.existingDiv.style.left = "0%";
            menuSpecificVars.existingDiv.style.overflowY = "auto";
            menuSpecificVars.existingDiv.style.overflowX = "hidden";

            menuSpecificVars.existingShaderHolder.appendChild(
              menuSpecificVars.existingDiv
            );

            Object.keys(this.shaders).forEach((shader) => {
              const shaderDiv = document.createElement("div");
              shaderDiv.style.width = "100%";
              shaderDiv.style.height = "48px";
              shaderDiv.style.color = "#ffffff";
              shaderDiv.style.marginBottom = "2px";
              shaderDiv.style.backgroundColor = this._menuBarBackground;

              shaderDiv.style.cursor = "pointer";

              shaderDiv.onclick = () => {
                this.IFrame.contentWindow.postMessage(
                  {
                    type: "DATA_LOAD",
                    projectData: this.shaders[shader].projectData.projectData,
                  },
                  this.IFrame.src
                );
                closeFunc();
              };

              menuSpecificVars.existingDiv.appendChild(shaderDiv);

              const modifyDate = new Date(this.shaders[shader].modifyDate);

              const nameDiv = document.createElement("div");
              nameDiv.style.position = "relative";
              nameDiv.style.width = "100%";
              nameDiv.style.height = "48px";
              nameDiv.style.top = "0px";
              nameDiv.style.left = "0px";
              nameDiv.style.transform = "translate(5%,5%)";
              nameDiv.style.textAlign = "left";
              nameDiv.innerText = `${shader}\nModified: ${modifyDate.getDate()}/${modifyDate.getMonth() + 1}/${modifyDate.getFullYear()} ${modifyDate.getHours() % 12 == 0 ? 12 : modifyDate.getHours() % 12}:${modifyDate.getMinutes()} ${modifyDate.getHours() > 11 ? "PM" : "AM"}`;

              shaderDiv.appendChild(nameDiv);
            });
            break;

          default:
            break;
        }
      },
      
      extensionVersion:"9.9.9.Shaded",
      
      currentFilter:gl.NEAREST,
      
      shaders:{},
      programs:{},
      
      events:{
        shaderSaved: [],
        editorClosed: [],
      },
      
      prefixes:{
        penPlusTextures: "",
        renderTextures: "",
      },
      
      _createAttributedatForShader(shaderName) {
        const shaderDat = this.programs[shaderName];
        //Make sure required info exists
        if (!shaderDat) return;
        if (!shaderDat.info) return;

        const createArray = (length) => {
          return Array.apply(null, Array(length)).map(() => {
            return 0;
          });
        };

        //Store info
        const activeAttributes = gl.getProgramParameter(shaderDat.info.program, gl.ACTIVE_ATTRIBUTES);

        const bufferInitilizer = {};
        const dataInitilizer = {};

        for (let attribID = 0; attribID < activeAttributes; attribID++) {
          const attribDat = gl.getActiveAttrib(shaderDat.info.program, attribID);
          const declaration = {
            type: "unknown",
            data:[],
            unitSize: 1
          };

          const name = attribDat.name.replaceAll(/\[\d*\]/g,"");

          switch (attribDat.type) {
            case gl.FLOAT:
              declaration.type = "float"
              break;

            case gl.FLOAT_VEC2:
              declaration.type = "vec2"
              declaration.unitSize = 2;
              break;

            case gl.FLOAT_VEC3:
              declaration.type = "vec3"
              declaration.unitSize = 3;
              break;

            case gl.FLOAT_VEC4:
              declaration.type = "vec4"
              declaration.unitSize = 4;
              break;

            default:
              break;
          }

          declaration.data = createArray(declaration.unitSize * 3);
          dataInitilizer[name] = new Float32Array(TRIANGLES_PER_BUFFER * declaration.unitSize * 3)

          bufferInitilizer[name] = {
            numComponents:declaration.unitSize,
            data:new Float32Array(TRIANGLES_PER_BUFFER * declaration.unitSize * 3)
          };
          this.programs[shaderName].attribDat[name] = declaration;
        }

        this.programs[shaderName].data = dataInitilizer;
        this.programs[shaderName].buffer = twgl.createBufferInfoFromArrays(
          gl,
          bufferInitilizer
        );

        this.programs[shaderName];

        //Get Active Uniforms
        const activeUniforms = gl.getProgramParameter(shaderDat.info.program, gl.ACTIVE_UNIFORMS);

        for (let uniformID = 0; uniformID < activeUniforms; uniformID++) {
          const uniformDef = gl.getActiveUniform(shaderDat.info.program, uniformID);

          const declaration = {
            type: "unknown",
            isArray: false,
            arrayLength: 0,
            arrayData: [],
            unitSize: 1
          };

          const name = uniformDef.name.replaceAll(/\[\d*\]/g,"");

          switch (uniformDef.type) {
            case gl.FLOAT:
              declaration.type = "float"
              break;

            case gl.INT:
              declaration.type = "int"
              break;

            case gl.FLOAT_VEC2:
              declaration.type = "vec2"
              declaration.unitSize = 2;
              break;

            case gl.FLOAT_VEC3:
              declaration.type = "vec3"
              declaration.unitSize = 3;
              break;

            case gl.FLOAT_VEC4:
              declaration.type = "vec4"
              declaration.unitSize = 4;
              break;

            case gl.FLOAT_MAT2:
              declaration.type = "mat2"
              declaration.unitSize = 4;
              break;

            case gl.FLOAT_MAT3:
              declaration.type = "mat3"
              declaration.unitSize = 9;
              break;

            case gl.FLOAT_MAT4:
              declaration.type = "mat4"
              declaration.unitSize = 16;
              break;

            case gl.SAMPLER_2D:
              declaration.type = "sampler2D"
              break;

            case gl.SAMPLER_3D:
              declaration.type = "sampler3D"
              break;

            case gl.SAMPLER_CUBE:
              declaration.type = "samplerCube"
              break;
            default:
              break;
          }

          if (uniformDef.name.includes("[")) {
            declaration.isArray = true;
            declaration.arrayLength = uniformDef.size;
            declaration.arrayData = createArray(declaration.arrayLength * declaration.unitSize);
          }

          this.programs[shaderName].uniformDec[name] = declaration;
          if (declaration.isArray) this.programs[shaderName].uniformDat[name] = this.programs[shaderName].uniformDec[name].arrayData;
        }
      },

      _parseProjectShaders() {
        Object.keys(this.shaders).forEach((shaderKey) => {
          let shader = this.shaders[shaderKey];
          //If we don't have webgl2 support. Don't
          if (shader.projectData.vertShader.includes("#version 300 es") && (!isWebGL2)) return;

          this.programs[shaderKey] = {
            info: twgl.createProgramInfo(gl, [
              shader.projectData.vertShader,
              shader.projectData.fragShader,
            ]),
            uniformDat: {},
            uniformDec: {},
            attribDat: {},
          };

          this._createAttributedatForShader(shaderKey);
        });
      },

      //So I can track and fix potentially extension breaking problems
      _updateRelevantInfo(oldInfo) {
        //pre 7.0.0B1 detection
        if (oldInfo.version == "6.5.3" || !oldInfo.version) {
          this.prefixes.penPlusTextures = "!";
          if (!Scratch.extensions.isPenguinMod)
            runtime.extensionStorage["OACShaded"].prefixes = this.prefixes;
          //console.log("Loaded patch for pre Version 7.0.0B1 texture prefixes");
        }
      },

      //Stolen from lily :3
      _setupExtensionStorage() {
        //Penguinmod saving support
        if (Scratch.extensions.isPenguinMod) {
          penPlus.serialize = () => {
            return JSON.stringify({
              shaders: penPlus.shaders,
              version: penPlus.extensionVersion,
              prefixes: penPlus.prefixes,
            });
          };

          penPlus.deserialize = (serialized) => {
            let deserializedData = JSON.parse(serialized);
            this.programs = {};
            if (deserializedData.version) {
              penPlus.shaders = deserializedData.shaders;
              penPlus.prefixes = deserializedData.prefixes;

              if (penPlus.extensionVersion != deserializedData.version) {
                penPlus._updateRelevantInfo(deserializedData);
              }
            } else {
              penPlus.shaders = deserializedData || {};
              penPlus._updateRelevantInfo(deserializedData);
            }
            penPlus._parseProjectShaders();
          };

          //Doing this to remedy the janky turbowarp saving system.
          penPlus.getShaders = () => {
            return penPlus.shaders;
          };
        } else {
          this.programs = {};
          let oldVersion = "6.5.3";
          if (!runtime.extensionStorage["OACShaded"]) {
            runtime.extensionStorage["OACShaded"] = Object.create(null);
            runtime.extensionStorage["OACShaded"].shaders = Object.create(null);
            runtime.extensionStorage["OACShaded"].version = oldVersion;
            runtime.extensionStorage["OACShaded"].prefixes = penPlus.prefixes;
          }

          if (
            penPlus.extensionVersion !=
            runtime.extensionStorage["OACShaded"].version
          ) {
            penPlus._updateRelevantInfo(runtime.extensionStorage["OACShaded"]);
            runtime.extensionStorage["OACShaded"].version =
              penPlus.extensionVersion;
          }

          //For some reason tw saving just doesn't work lol
          penPlus.shaders = runtime.extensionStorage["OACShaded"].shaders;
          penPlus.prefixes = runtime.extensionStorage["OACShaded"].prefixes;

          //Remedy for the turbowarp saving system being jank.
          penPlus.getShaders = () => {
            penPlus.shaders = runtime.extensionStorage["OACShaded"].shaders;
            return runtime.extensionStorage["OACShaded"].shaders;
          };
          //seems inconsistant. Should check on behavior of desired trait.
          penPlus._parseProjectShaders();
        }

        penPlus.savingData = {
          projectData: undefined,
          fragShader: undefined,
          vertShader: undefined,
        };
      },

      saveShader(name, data) {
        //Create data in the json object
        this.shaders[name] = {
          projectData: data,
          modifyDate: Date.now(),
        };

        //If we don't have webgl2 support. Don't
        if (data.vertShader.includes("#version 300 es") && (!isWebGL2)) return;

        this.programs[name] = {
          info: twgl.createProgramInfo(gl, [data.vertShader, data.fragShader]),
          uniformDat: {},
          uniformDec: {},
          attribDat: {},
        };

        //Dispatch events for addons to catch.
        this.dispatchEvent("shaderSaved", {
          projectData: data,
          vertexShader: data.vertShader,
          fragmentShader: data.fragShader,
          name: name,
        });

        this._createAttributedatForShader(name);
      },

      dispatchEvent(eventName, data) {
        if (!this.events[eventName]) return;
        this.events[eventName].forEach((eventFunction) => {
          eventFunction(data || {});
        });
      },
      
      addEventListener(eventName, eventFunction) {
        if (!this.events[eventName]) return;
        this.events[eventName].push(eventFunction);
      },
      
      deleteShader(name) {
        //Create data in the json object
        delete this.shaders[name];
        delete this.programs[name];
      },

      _locateTextureObject(name, util) {
        //Get the current target
        const curTarget = util.target;

        //Set current texture to null
        let currentTexture = null;

        //Hopefully it is in the costumes
        const costIndex = curTarget.getCostumeIndexByName(
          Scratch.Cast.toString(name)
        );
        if (costIndex >= 0) {
          const curCostume = curTarget.sprite.costumes[costIndex];

          currentTexture =
            renderer._allSkins[curCostume.skinId]._texture;

          if (!currentTexture) currentTexture = renderer._allSkins[curCostume.skinId].getTexture();
        }

        //If so edit the attributes of said texture.
        if (currentTexture) {
          //Set the filter mode
          gl.bindTexture(gl.TEXTURE_2D, currentTexture);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, this.currentFilter);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, this.currentFilter);
        }

        return currentTexture;
      },

      shaderMenu() {
        //!Pain.json
        return Object.keys(this.shaders).length == 0
          ? []
          : Object.keys(this.shaders);
      }
    }
  } else {
    console.log("Shaded : Pen+ detected! Starting to transform some addon to pen+ api.");
    penPlus = Scratch.vm.runtime.ext_obviousalexc_penPlus;
  }
  let reRenderInfo = twgl.createBufferInfoFromArrays(gl, {
    a_position:    { numComponents: 4, data: [
      -1, -1, 0, 1,
      1, -1, 0, 1,
      1, 1, 0, 1,
      -1, -1, 0, 1,
      1, 1, 0, 1,
      -1, 1, 0, 1
    ]},
    a_texCoord: { numComponents: 2, data: [
      0,1,
      1,1,
      1,0,
      0,1,
      1,0,
      0,0
    ]},
    a_color: { numComponents: 4, data: [
      1,1,1,1,
      1,1,1,1,
      1,1,1,1,
      1,1,1,1,
      1,1,1,1,
      1,1,1,1
    ]}
  });
  let reRenderInfoDirect = null;
  function getReRenderInfoDirect() {
    if (!reRenderInfoDirect) {
      reRenderInfoDirect = twgl.createBufferInfoFromArrays(gl, {
        a_position: { numComponents: 4, data: [
          -1, -1, 0, 1,
          1, -1, 0, 1,
          1, 1, 0, 1,
          -1, -1, 0, 1,
          1, 1, 0, 1,
          -1, 1, 0, 1
        ]},
        a_texCoord: { numComponents: 2, data: [
          0, 0,
          1, 0,
          1, 1,
          0, 0,
          1, 1,
          0, 1
        ]},
        a_color: { numComponents: 4, data: [
          1,1,1,1,
          1,1,1,1,
          1,1,1,1,
          1,1,1,1,
          1,1,1,1,
          1,1,1,1
        ]}
      });
    }
    return reRenderInfoDirect;
  }
  const stageBufferAttachments = [
    {
      format: gl.RGBA,
      type: gl.UNSIGNED_BYTE,
      min: gl.LINEAR,
      wrap: gl.CLAMP_TO_EDGE,
      premultiplyAlpha: true,
    },
    { format: gl.DEPTH_STENCIL },
  ];
  const stageBuffer = [
    twgl.createFramebufferInfo(gl, stageBufferAttachments),
    twgl.createFramebufferInfo(gl, stageBufferAttachments)
  ];
  // Dedicated local 2-buffer workspace for screen shaders when border blur is enabled.
  // This prevents screen shaders from using the whole border canvas as their working area.
  const screenShaderBuffer = [
    twgl.createFramebufferInfo(gl, stageBufferAttachments),
    twgl.createFramebufferInfo(gl, stageBufferAttachments)
  ];
  const borderLocalScreenPrograms = {};

  function makeBorderLocalFragCoordSource(fragmentSource) {
    if (!fragmentSource || fragmentSource.indexOf("gl_FragCoord") < 0) return fragmentSource;
    if (fragmentSource.indexOf("v_texCoord") < 0) return fragmentSource;

    const defineBlock = `
#ifndef FANGAME_TOOLS_BORDER_LOCAL_FRAGCOORD
#define FANGAME_TOOLS_BORDER_LOCAL_FRAGCOORD
highp vec4 fangameToolsLocalFragCoord() {
  // Border mode renders screen shaders into a framebuffer that is exactly the
  // main-screen size. v_texCoord is top-left oriented here, while gl_FragCoord
  // in normal screen shaders is bottom-left oriented, so flip Y.
  return vec4(vec2(v_texCoord.x, 1.0 - v_texCoord.y) * u_res, 0.0, 1.0);
}
#define gl_FragCoord fangameToolsLocalFragCoord()
#endif
`;

    // Do not put code before #version or precision statements. Insert the macro just
    // before the shader body so uniforms/varyings/precision stay in their legal place.
    const fragmentEntry = fragmentSource.indexOf("void fragment");
    const mainEntry = fragmentSource.indexOf("void main");
    let insertAt = -1;
    if (fragmentEntry >= 0 && mainEntry >= 0) insertAt = Math.min(fragmentEntry, mainEntry);
    else insertAt = Math.max(fragmentEntry, mainEntry);

    if (insertAt >= 0) {
      return fragmentSource.slice(0, insertAt) + defineBlock + "\n" + fragmentSource.slice(insertAt);
    }

    return fragmentSource;
  }

  function makeBorderLocalScreenShaderSource(shaderName, fragmentSource) {
    let source = makeBorderLocalFragCoordSource(fragmentSource);

    // Default "screen offset" style shaders use clip_x/clip_y as a top-left UI rectangle,
    // but the shader math uses bottom-left gl_FragCoord. In border-local rendering the image
    // orientation is fixed by local gl_FragCoord, so flip only the clip Y uniforms here.
    if (
      source &&
      source.indexOf("clip_x") >= 0 &&
      source.indexOf("clip_y") >= 0 &&
      source.indexOf("clip_height") >= 0 &&
      source.indexOf("inside_clip") >= 0 &&
      source.indexOf("FANGAME_TOOLS_BORDER_SCREEN_OFFSET_CLIP_Y") < 0
    ) {
      const defineBlock = `
#ifndef FANGAME_TOOLS_BORDER_SCREEN_OFFSET_CLIP_Y
#define FANGAME_TOOLS_BORDER_SCREEN_OFFSET_CLIP_Y
#define clip_y (1.0 - clip_y - clip_height)
#endif
`;
      const fragmentEntry = source.indexOf("void fragment");
      const mainEntry = source.indexOf("void main");
      let insertAt = -1;
      if (fragmentEntry >= 0 && mainEntry >= 0) insertAt = Math.min(fragmentEntry, mainEntry);
      else insertAt = Math.max(fragmentEntry, mainEntry);
      if (insertAt >= 0) {
        source = source.slice(0, insertAt) + defineBlock + "\n" + source.slice(insertAt);
      }
    }

    return source;
  }

  function makeBorderLocalSpriteFragCoordSource(fragmentSource) {
    if (!fragmentSource || fragmentSource.indexOf("gl_FragCoord") < 0) return fragmentSource;
    if (fragmentSource.indexOf("FANGAME_TOOLS_BORDER_LOCAL_SPRITE_FRAGCOORD") >= 0) return fragmentSource;

    const defineBlock = `
uniform highp vec2 u_borderMainScreenOffset;
#ifndef FANGAME_TOOLS_BORDER_LOCAL_SPRITE_FRAGCOORD
#define FANGAME_TOOLS_BORDER_LOCAL_SPRITE_FRAGCOORD
highp vec4 fangameToolsLocalSpriteFragCoord() {
  return vec4(gl_FragCoord.xy - u_borderMainScreenOffset, gl_FragCoord.zw);
}
#define gl_FragCoord fangameToolsLocalSpriteFragCoord()
#endif
`;

    const fragmentEntry = fragmentSource.indexOf("void fragment");
    const mainEntry = fragmentSource.indexOf("void main");
    let insertAt = -1;
    if (fragmentEntry >= 0 && mainEntry >= 0) insertAt = Math.min(fragmentEntry, mainEntry);
    else insertAt = Math.max(fragmentEntry, mainEntry);

    if (insertAt >= 0) {
      return fragmentSource.slice(0, insertAt) + defineBlock + "\n" + fragmentSource.slice(insertAt);
    }

    return fragmentSource;
  }

  function getBorderLocalScreenProgram(shaderName) {
    const shader = penPlus && penPlus.shaders ? penPlus.shaders[shaderName] : null;
    if (!shader || !shader.projectData) return null;

    const vert = shader.projectData.vertShader;
    const frag = makeBorderLocalScreenShaderSource(shaderName, shader.projectData.fragShader);
    const key = shaderName + "::" + (shader.modifyDate || 0) + "::mainScreenOnlyCoordsClipY";
    if (!borderLocalScreenPrograms[key]) {
      borderLocalScreenPrograms[key] = twgl.createProgramInfo(gl, [vert, frag]);
    }
    return borderLocalScreenPrograms[key];
  }



  function resetDrawableBlendState() {
    const gl = renderer._gl;
    gl.enable(gl.BLEND);
    gl.blendEquation(gl.FUNC_ADD);
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.colorMask(true, true, true, true);
  }

  function hexColorToRgb01(color, fallback) {
    const raw = String(color || "").trim();
    const match = /^#?([0-9a-fA-F]{6})$/.exec(raw);
    if (!match) return fallback || [1, 1, 1];
    const hex = match[1];
    return [
      parseInt(hex.slice(0, 2), 16) / 255,
      parseInt(hex.slice(2, 4), 16) / 255,
      parseInt(hex.slice(4, 6), 16) / 255
    ];
  }

  function resetPostProcessState() {
    const gl = renderer._gl;
    // Sprite blending modes are implemented by changing global WebGL blend state.
    // If the top sprite used additive/multiply/etc., that state leaked into screen shader
    // and border passes. Post-process passes must overwrite their framebuffer, not blend
    // with the previous pass, so force a clean state before every full-screen pass.
    gl.disable(gl.BLEND);
    gl.blendEquation(gl.FUNC_ADD);
    gl.blendFuncSeparate(gl.ONE, gl.ZERO, gl.ONE, gl.ZERO);
    gl.colorMask(true, true, true, true);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.DEPTH_TEST);
  }

  let oldDraw = renderer.draw;
  let oldDrawThese = renderer._drawThese;
  let currentFrameBuffer = null;
  let currentShader = null;
  let parentExtension = null;
  let shouldBeDirty = false;
  let multiRender = true;
  let allowDuplicateScreenShaders = false;
  let multiSpriteShaders = false;
  let performanceMode = false;
  let applyScratchEffects = true;
  let modificationTarget = null;
  let spriteDirection = null;
  let spriteShaders = {};
  let shaderProtectedSprites = {};
  let effectiveProtectedSprites = {};
  let recompiledShaders = {};
  let recompiledShadersBorderLocal = {};
  let skins = {};
  let textures = {};
  let textTextureCache = {};
  let renderShadersList = [];
  var renderLayerShaders = [];
  globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
  let renderSpriteShadersList = {};
  let blendList = {};
  let bufferInfo = {};
  let uniformOverrides = {};

  // Extra effects, based on Effective by ObviousAlexC.
  const ftEffectiveDefaultEffects = {
    u_color: "color",
    u_fisheye: "fisheye",
    u_whirl: "whirl",
    u_pixelate: "pixelate",
    u_mosaic: "mosaic",
    u_brightness: "brightness",
    u_ghost: "ghost"
  };

  const ftEffectiveDefaultValues = {
    u_saturation: 0,
    u_posterize: 100,
    u_contrast: 100,
    u_chromatic: 0,
    u_sepia: 0,
    u_red_e: 100,
    u_green_e: 100,
    u_blue_e: 100,
    u_waveAmpX: 0,
    u_waveAmpY: 0,
    u_waveSizeX: 3.1415962,
    u_waveSizeY: 3.1415962,
    u_waveProgress: 0,
    u_jumbleX: 0,
    u_jumbleY: 0,
    u_jumbleSeed: 1,
    u_blur: 0,
    u_unfocus: 0,
    u_skewX: 0,
    u_skewY: 0,
    u_flipX: 0,
    u_flipY: 0,
    u_flipZ: 25,
    u_effectCenterX: 0,
    u_effectCenterY: 0,
    u_stretchX: 100,
    u_stretchY: 100,
    u_liquify: 0,
    u_liquifySeed: 0,
    u_liquifyScale: 8,
    u_outline: 0,
    u_outlineSize: 2,
    u_outlineColor: 0,
    u_outlineBrightness: 100,
    u_oldColor: true,
    u_repeat: false,
    u_stretchyWaves: false
  };
  const ftEffectiveSpriteOnlyValues = {
    u_sliceLeft: 0,
    u_sliceRight: 0,
    u_sliceTop: 0,
    u_sliceBottom: 0
  };
  const ftEffectiveDefaultKeys = Object.keys(ftEffectiveDefaultValues);
  const ftEffectiveSpriteOnlyKeys = Object.keys(ftEffectiveSpriteOnlyValues);

  const ftScreenEffectiveValues = {
    u_color: 0,
    u_fisheye: 0,
    u_whirl: 0,
    u_pixelate: 0,
    u_mosaic: 0,
    u_brightness: 0,
    u_ghost: 0,
    ...ftEffectiveDefaultValues
  };
  let ftScreenEffectiveIncludeBorder = false;

  function ftResetScreenEffectiveValues() {
    ftScreenEffectiveValues.u_color = 0;
    ftScreenEffectiveValues.u_fisheye = 0;
    ftScreenEffectiveValues.u_whirl = 0;
    ftScreenEffectiveValues.u_pixelate = 0;
    ftScreenEffectiveValues.u_mosaic = 0;
    ftScreenEffectiveValues.u_brightness = 0;
    ftScreenEffectiveValues.u_ghost = 0;
    for (const key of ftEffectiveDefaultKeys) {
      ftScreenEffectiveValues[key] = ftEffectiveDefaultValues[key];
    }
  }

  function ftScreenEffectiveIsActive() {
    if (ftScreenEffectiveValues.u_color !== 0) return true;
    if (ftScreenEffectiveValues.u_fisheye !== 0) return true;
    if (ftScreenEffectiveValues.u_whirl !== 0) return true;
    if (ftScreenEffectiveValues.u_pixelate !== 0) return true;
    if (ftScreenEffectiveValues.u_mosaic !== 0) return true;
    if (ftScreenEffectiveValues.u_brightness !== 0) return true;
    if (ftScreenEffectiveValues.u_ghost !== 0) return true;
    for (const key of ftEffectiveDefaultKeys) {
      if (ftScreenEffectiveValues[key] !== ftEffectiveDefaultValues[key]) return true;
    }
    return false;
  }

  const ftEffectiveMaxRanges = {
    u_saturation: [-100, 100],
    u_posterize: [1, 100],
    u_contrast: [0, 200],
    u_chromatic: [0, 100],
    u_sepia: [0, 100],
    u_red_e: [0, 100],
    u_green_e: [0, 100],
    u_blue_e: [0, 100],
    u_waveAmpX: [-1, 1],
    u_waveAmpY: [-1, 1],
    u_waveSizeX: [-6.28318, 6.28318],
    u_waveSizeY: [-6.28318, 6.28318],
    u_waveProgress: [-Infinity, Infinity],
    u_jumbleX: [-100, 100],
    u_jumbleY: [-100, 100],
    u_jumbleSeed: [1, Infinity],
    u_blur: [0, 128],
    u_unfocus: [0, 100],
    u_skewX: [-100, 100],
    u_skewY: [-100, 100],
    u_flipX: [-Infinity, Infinity],
    u_flipY: [-Infinity, Infinity],
    u_flipZ: [0, 100],
    u_effectCenterX: [-Infinity, Infinity],
    u_effectCenterY: [-Infinity, Infinity],
    u_stretchX: [-Infinity, Infinity],
    u_stretchY: [-Infinity, Infinity],
    u_liquify: [-256, 256],
    u_liquifySeed: [-Infinity, Infinity],
    u_liquifyScale: [0.01, Infinity],
    u_outline: [0, 100],
    u_outlineSize: [0, 32],
    u_outlineColor: [-Infinity, Infinity],
    u_outlineBrightness: [0, 200],
    u_sliceLeft: [0, Infinity],
    u_sliceRight: [0, Infinity],
    u_sliceTop: [0, Infinity],
    u_sliceBottom: [0, Infinity]
  };

  const FT_EFFECTIVE_UNIFORMS_REF = Symbol("fangameTools.effectiveUniformsRef");
  const FT_EFFECTIVE_UNIFORMS_VERSION = Symbol("fangameTools.effectiveUniformsVersion");
  const FT_EFFECTIVE_UNIFORMS_SCHEMA_VERSION = 3;

  function ftEnsureEffectiveUniforms(drawable) {
    if (!drawable) return null;
    if (!drawable._uniforms) drawable._uniforms = {};
    if (
      drawable[FT_EFFECTIVE_UNIFORMS_REF] === drawable._uniforms &&
      drawable[FT_EFFECTIVE_UNIFORMS_VERSION] === FT_EFFECTIVE_UNIFORMS_SCHEMA_VERSION
    ) {
      return drawable._uniforms;
    }
    for (const key of ftEffectiveDefaultKeys) {
      if (drawable._uniforms[key] === undefined) drawable._uniforms[key] = ftEffectiveDefaultValues[key];
    }
    for (const key of ftEffectiveSpriteOnlyKeys) {
      if (drawable._uniforms[key] === undefined) drawable._uniforms[key] = ftEffectiveSpriteOnlyValues[key];
    }
    drawable[FT_EFFECTIVE_UNIFORMS_REF] = drawable._uniforms;
    drawable[FT_EFFECTIVE_UNIFORMS_VERSION] = FT_EFFECTIVE_UNIFORMS_SCHEMA_VERSION;
    return drawable._uniforms;
  }

  function ftEffectiveUniformObject(drawable) {
    return ftEnsureEffectiveUniforms(drawable) || {};
  }

  const FT_STRETCH_X = Symbol("fangameTools.stretchX");
  const FT_STRETCH_Y = Symbol("fangameTools.stretchY");
  const FT_STRETCH_PATCHED = Symbol("fangameTools.stretchPatched");
  function ftApplyStretchToDrawableUniforms(target) {
    const drawable = target && renderer._allDrawables[target.drawableID];
    if (!drawable) return;
    ftEnsureEffectiveUniforms(drawable);
    drawable._uniforms.u_stretchX = target[FT_STRETCH_X] === undefined ? 100 : target[FT_STRETCH_X];
    drawable._uniforms.u_stretchY = target[FT_STRETCH_Y] === undefined ? 100 : target[FT_STRETCH_Y];
  }

  function ftImplementStretchForTarget(target, originalTarget) {
    if (!target || target[FT_STRETCH_PATCHED]) {
      if (target) ftApplyStretchToDrawableUniforms(target);
      return;
    }

    target[FT_STRETCH_X] = originalTarget && originalTarget[FT_STRETCH_X] !== undefined ? originalTarget[FT_STRETCH_X] : 100;
    target[FT_STRETCH_Y] = originalTarget && originalTarget[FT_STRETCH_Y] !== undefined ? originalTarget[FT_STRETCH_Y] : 100;

    const originalGetRenderedDirectionAndScale = target._getRenderedDirectionAndScale;
    if (typeof originalGetRenderedDirectionAndScale === "function") {
      target._getRenderedDirectionAndScale = function () {
        const result = originalGetRenderedDirectionAndScale.call(this);
        result.scale[0] *= (this[FT_STRETCH_X] === undefined ? 100 : this[FT_STRETCH_X]) / 100;
        result.scale[1] *= (this[FT_STRETCH_Y] === undefined ? 100 : this[FT_STRETCH_Y]) / 100;
        return result;
      };
      target[FT_STRETCH_PATCHED] = true;
    }

    ftApplyStretchToDrawableUniforms(target);
  }

  function ftForceStretchVisualUpdate(target) {
    if (!target) return;
    ftImplementStretchForTarget(target);
    ftApplyStretchToDrawableUniforms(target);
    if (target.setDirection) target.setDirection(target.direction);
    else if (target.emitVisualChange) target.emitVisualChange();
    renderer.dirty = true;
    if (runtime.requestRedraw) runtime.requestRedraw();
  }

  function ftResetEffectiveEffects(target) {
    if (!target) return;
    if (target.clearEffects) target.clearEffects();
    ftImplementStretchForTarget(target);
    target[FT_STRETCH_X] = 100;
    target[FT_STRETCH_Y] = 100;
    const drawable = renderer._allDrawables[target.drawableID];
    drawable._uniforms = {
      ...(drawable._uniforms || {}),
      ...ftEffectiveDefaultValues,
      ...ftEffectiveSpriteOnlyValues
    };
    renderer.dirty = true;
    if (runtime.requestRedraw) runtime.requestRedraw();
  }

  if (!runtime.__fangameToolsEffectiveHooks) {
    runtime.__fangameToolsEffectiveHooks = true;
    runtime.on("targetWasCreated", (target, originalTarget) => {
      ftImplementStretchForTarget(target, originalTarget);
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      if (target.isOriginal) {
        drawable._uniforms = {
          ...(drawable._uniforms || {}),
          ...ftEffectiveDefaultValues,
          ...ftEffectiveSpriteOnlyValues
        };
      } else if (target.sprite && target.sprite.clones && target.sprite.clones[0]) {
        const sourceDrawable = renderer._allDrawables[target.sprite.clones[0].drawableID];
        drawable._uniforms = {
          ...(sourceDrawable && sourceDrawable._uniforms ? sourceDrawable._uniforms : {}),
          ...(drawable._uniforms || {})
        };
        ftEnsureEffectiveUniforms(drawable);
      }
    });
    runtime.on("PROJECT_START", () => {
      for (const target of runtime.targets || []) ftResetEffectiveEffects(target);
    });
    runtime.on("PROJECT_LOADED", () => {
      for (const target of runtime.targets || []) {
        ftImplementStretchForTarget(target);
        ftResetEffectiveEffects(target);
      }
    });
  }

  for (const target of runtime.targets || []) {
    ftImplementStretchForTarget(target);
  }

  // Camera controls, based on Camera V1 by DT.
  let ftCameraX = 0;
  let ftCameraY = 0;
  let ftCameraZoom = 100;
  let ftCameraDirection = 90;
  let ftCameraRotationMethod = "camera rotation";
  let ftCameraBG = "#000000";
  const ftCameraIgnoredDrawables = Object.create(null);

  // Undertale-style attack box transform.
  let ftBoxX = 0;
  let ftBoxY = 0;
  let ftBoxDirection = 90;
  let ftHelperX = 0;
  let ftHelperY = 0;
  let ftHelperDir = 90;
  let ftHelperSkinW = 100;
  let ftHelperSkinH = 100;
  let ftPrerenderClipActive = false;
  let ftPrerenderClipDrawableID = -1;
  let ftPrerenderClipLeft = 0;
  let ftPrerenderClipRight = 0;
  let ftPrerenderClipUp = 0;
  let ftPrerenderClipDown = 0;


  function ftBuildCameraProjection(x, y, zoom, direction, rotationMethod = ftCameraRotationMethod) {
    const scale = Math.max(0.0001, Scratch.Cast.toNumber(zoom) / 100);
    const w = Math.max(runtime.stageWidth / 2, 1);
    const h = Math.max(runtime.stageHeight / 2, 1);
    const camX = Scratch.Cast.toNumber(x);
    const camY = Scratch.Cast.toNumber(y);

    // "canvas cut rotation" uses the same projection math as normal camera rotation.
    // The render path clips it by first drawing a 90° camera view to a texture.
    const useRotation = true;
    let rot = useRotation ? (-Scratch.Cast.toNumber(direction) + 90) : 0;
    rot = (rot / 180) * Math.PI;

    let s = Math.sin(rot) * scale;
    let c = Math.cos(rot) * scale;

    // Camera rotation stays on the safe projection path here.
    // Screen-space rotation now uses only the explicit canvas-cut mode.

    return [
      c / w,
      -s / h,
      0,
      0,
      s / w,
      c / h,
      0,
      0,
      0,
      0,
      -1,
      0,
      (c * -camX + s * -camY) / w,
      (c * -camY - s * -camX) / h,
      0,
      1
    ];
  }

  function ftUpdateCamera() {
    renderer._projection = ftBuildCameraProjection(ftCameraX, ftCameraY, ftCameraZoom, ftCameraDirection);
    renderer.dirty = true;
    if (runtime.requestRedraw) runtime.requestRedraw();
  }

  function ftUpdateCameraBG(color = ftCameraBG) {
    ftCameraBG = Scratch.Cast.toString(color || "#000000");
    const rgb = Scratch.Cast.toRgbColorList(ftCameraBG);
    renderer.setBackgroundColor(rgb[0] / 255, rgb[1] / 255, rgb[2] / 255);
    renderer.dirty = true;
    if (runtime.requestRedraw) runtime.requestRedraw();
  }

  function ftBoxTransformPoint(localX, localY, localDir = 90) {
    const lx = Scratch.Cast.toNumber(localX);
    const ly = Scratch.Cast.toNumber(localY);
    const bd = Scratch.Cast.toNumber(ftBoxDirection);

    // Box Offset uses local coordinates inside the box.
    // The box direction rotates that local coordinate space around the box center.
    // Scratch's visible Y axis needs the opposite sign here, so positive local Y
    // stays visually correct when the box is rotated.
    const a = (bd - 90) * Math.PI / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);

    const bx = Scratch.Cast.toNumber(ftBoxX);
    const by = Scratch.Cast.toNumber(ftBoxY);

    return {
      x: bx + lx * c - ly * s,
      y: by - lx * s - ly * c,
      dir: Scratch.Cast.toNumber(localDir) + (bd - 90)
    };
  }

  function ftIgnoreSetForDrawable(drawableID) {
    return ftCameraIgnoredDrawables && ftCameraIgnoredDrawables[drawableID] ? ftCameraIgnoredDrawables[drawableID] : null;
  }

  function ftProjectionForDrawable(drawableID, fallbackProjection) {
    const ignore = ftIgnoreSetForDrawable(drawableID);
    if (!ignore) return fallbackProjection;

    const ignoreAll = !!ignore.all;
    const x = (ignoreAll || ignore.x) ? 0 : ftCameraX;
    const y = (ignoreAll || ignore.y) ? 0 : ftCameraY;
    const zoom = (ignoreAll || ignore.zoom) ? 100 : ftCameraZoom;
    const direction = (ignoreAll || ignore.direction) ? 90 : ftCameraDirection;
    const method = (ignoreAll || ignore.direction) ? "camera rotation" : ftCameraRotationMethod;
    return ftBuildCameraProjection(x, y, zoom, direction, method);
  }

  function ftRotatePoint(cx, cy, x, y, radians) {
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    return [
      cos * (x - cx) + sin * (y - cy) + cx,
      cos * (y - cy) - sin * (x - cx) + cy
    ];
  }

  function ftStageToWorldX(x, y = 0) {
    const zoom = Math.max(0.0001, Scratch.Cast.toNumber(ftCameraZoom) / 100);
    let worldX = Scratch.Cast.toNumber(x) / zoom + Scratch.Cast.toNumber(ftCameraX);
    let worldY = Scratch.Cast.toNumber(y) / zoom + Scratch.Cast.toNumber(ftCameraY);
    if (ftCameraRotationMethod !== "ignore rotation" && (Scratch.Cast.toNumber(ftCameraDirection) - 90) % 360 !== 0) {
      const rotated = ftRotatePoint(
        Scratch.Cast.toNumber(ftCameraX),
        Scratch.Cast.toNumber(ftCameraY),
        worldX,
        worldY,
        ((-Scratch.Cast.toNumber(ftCameraDirection) + 90) / 180) * Math.PI
      );
      worldX = rotated[0];
    }
    return worldX;
  }

  function ftStageToWorldY(y, x = 0) {
    const zoom = Math.max(0.0001, Scratch.Cast.toNumber(ftCameraZoom) / 100);
    let worldX = Scratch.Cast.toNumber(x) / zoom + Scratch.Cast.toNumber(ftCameraX);
    let worldY = Scratch.Cast.toNumber(y) / zoom + Scratch.Cast.toNumber(ftCameraY);
    if (ftCameraRotationMethod !== "ignore rotation" && (Scratch.Cast.toNumber(ftCameraDirection) - 90) % 360 !== 0) {
      const rotated = ftRotatePoint(
        Scratch.Cast.toNumber(ftCameraX),
        Scratch.Cast.toNumber(ftCameraY),
        worldX,
        worldY,
        ((-Scratch.Cast.toNumber(ftCameraDirection) + 90) / 180) * Math.PI
      );
      worldY = rotated[1];
    }
    return worldY;
  }

  if (!runtime.__fangameToolsCameraHooks) {
    runtime.__fangameToolsCameraHooks = true;
    runtime.on("STAGE_SIZE_CHANGED", () => ftUpdateCamera());
    runtime.on("RUNTIME_DISPOSED", () => {
      ftCameraX = 0;
      ftCameraY = 0;
      ftCameraZoom = 100;
      ftCameraDirection = 90;
      ftCameraRotationMethod = "camera rotation";
      ftCameraBG = "#000000";
      for (const id of Object.keys(ftCameraIgnoredDrawables)) delete ftCameraIgnoredDrawables[id];
      ftUpdateCamera();
      ftUpdateCameraBG(ftCameraBG);
      for (const drawable of Object.values(renderer._allDrawables || {})) ftEnsureEffectiveUniforms(drawable);
    });
  }

  // Shader auto-render FPS limiter.
  // TurboWarp can run projects at very high FPS (e.g. 250), but shader redraws should not
  // auto-loop that fast by default. 60 keeps animated shaders smooth without melting the GPU.
  let shaderFPSLimit = 60;
  let shaderAutoRenderTimer = null;

  function requestShaderAutoRender() {
    if (!parentExtension || !parentExtension.autoReRender) return;
    const fps = Math.max(1, Scratch.Cast ? Scratch.Cast.toNumber(shaderFPSLimit) : Number(shaderFPSLimit || 60));
    const delay = 1000 / fps;
    if (shaderAutoRenderTimer) return;
    shaderAutoRenderTimer = setTimeout(() => {
      shaderAutoRenderTimer = null;
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }, delay);
  }

  function clearShaderAutoRenderTimer() {
    if (shaderAutoRenderTimer) {
      clearTimeout(shaderAutoRenderTimer);
      shaderAutoRenderTimer = null;
    }
  }

  function deleteProgramInfoMap(programMap, deletedPrograms = new Set()) {
    if (!programMap) return deletedPrograms;
    for (const shaderName of Object.keys(programMap)) {
      const info = programMap[shaderName];
      const program = info && info.program;
      if (program && !deletedPrograms.has(program)) {
        deletedPrograms.add(program);
        try { gl.deleteProgram(program); } catch (_) {}
      }
    }
    return deletedPrograms;
  }

  function clearCachedTextTextures() {
    if (!textTextureCache) return;
    for (const key of Object.keys(textTextureCache)) {
      const texture = textTextureCache[key];
      if (texture) {
        try { gl.deleteTexture(texture); } catch (_) {}
      }
      delete textTextureCache[key];
    }
  }

  function destroyManagedSkin(drawableID) {
    const skinID = skins && skins[drawableID];
    if (!skinID) return;
    try {
      for (const target of runtime.targets || []) {
        const targetDrawable = renderer._allDrawables && renderer._allDrawables[target.drawableID];
        if (targetDrawable && targetDrawable.skin && targetDrawable.skin.id === skinID) {
          target.updateAllDrawableProperties();
        }
      }
      renderer.destroySkin(skinID);
    } catch (_) {
      // Best-effort cleanup: missing/deleted drawables should not crash stop/removal handlers.
    }
    delete skins[drawableID];
  }

  function clearDrawableShaderState(drawable) {
    if (!drawable) return;
    delete drawable.spriteShader;
    delete drawable.spriteShaders;
  }

  function validateShaderSource(shaderType, source) {
    const testShader = gl.createShader(shaderType);
    if (!testShader) return "Could not create WebGL shader.";
    try {
      gl.shaderSource(testShader, source || "");
      gl.compileShader(testShader);
      if (!gl.getShaderParameter(testShader, gl.COMPILE_STATUS)) {
        return gl.getShaderInfoLog(testShader) || "Shader failed to compile.";
      }
      return "";
    } finally {
      try { gl.deleteShader(testShader); } catch (_) {}
    }
  }

  function validateShaderPair(vertSource, fragSource) {
    return validateShaderSource(gl.VERTEX_SHADER, vertSource) ||
      validateShaderSource(gl.FRAGMENT_SHADER, fragSource);
  }

  function hasActiveSpriteShaders() {
    if (spriteShaders && Object.keys(spriteShaders).some(id => !!spriteShaders[id])) return true;
    const drawables = renderer && renderer._allDrawables ? renderer._allDrawables : {};
    for (const id of Object.keys(drawables)) {
      const drawable = drawables[id];
      if (!drawable) continue;
      if (drawable.spriteShader) return true;
      if (Array.isArray(drawable.spriteShaders) && drawable.spriteShaders.some(Boolean)) return true;
    }
    return false;
  }

  function isShaderProtectedDrawable(drawableID) {
    return !!(shaderProtectedSprites && shaderProtectedSprites[drawableID]);
  }

  function isEffectiveProtectedDrawable(drawableID) {
    return !!(effectiveProtectedSprites && effectiveProtectedSprites[drawableID]);
  }

  function hasShaderProtectedSprites() {
    if (!shaderProtectedSprites) return false;
    return Object.keys(shaderProtectedSprites).some(id => shaderProtectedSprites[id]);
  }

  function hasEffectiveProtectedSprites() {
    if (!effectiveProtectedSprites) return false;
    return Object.keys(effectiveProtectedSprites).some(id => effectiveProtectedSprites[id]);
  }

  function drawProtectedSprites(targetFramebuffer, filterFn) {
    const gl = renderer._gl;
    twgl.bindFramebufferInfo(gl, targetFramebuffer || null);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    resetDrawableBlendState();
    renderer._drawThese(renderer._drawList, 'default', renderer._projection, {
      framebufferWidth: gl.canvas.width,
      framebufferHeight: gl.canvas.height,
      skipPrivateSkins: renderer._snapshotCallbacks.length > 0,
      filter: filterFn
    });
    resetPostProcessState();
  }

  function drawShaderProtectedSprites(targetFramebuffer) {
    if (!hasShaderProtectedSprites()) return;
    drawProtectedSprites(
      targetFramebuffer,
      drawableID => isShaderProtectedDrawable(drawableID) && !isEffectiveProtectedDrawable(drawableID)
    );
  }

  function drawEffectiveProtectedSprites(targetFramebuffer) {
    if (!hasEffectiveProtectedSprites()) return;
    drawProtectedSprites(targetFramebuffer, drawableID => isEffectiveProtectedDrawable(drawableID));
  }


  // Built-in stable border blur post-process.
  // This is NOT a Pen+/user shader. It is rendered directly by Shaded's draw loop,
  // the same way the clipping patch is built into the renderer path.
  let stableBorderBlur = {
    enabled: false,
    windowSize: [640, 480],
    windowOffset: [0, 0],
    blurSize: 3,
    darken: 3,
    direction: 90,
    maskOffset: [0, 0],
    blurOffset: [0, 0],
    scale: [428, 571],
    mode: 1,
    sampleDistance: 1,
    borderWidth: 1,
    borderOpacity: 1,
    borderColor: [1, 1, 1]
  };
  let stableBorderBlurProgram = null;

  const stableBorderBlurVertex = `
attribute highp vec4 a_position;
attribute highp vec2 a_texCoord;
varying highp vec2 v_texCoord;
void main() {
  gl_Position = a_position;
  v_texCoord = a_texCoord;
}`;

  const stableBorderBlurFragment = `
precision mediump float;
uniform sampler2D u_skin;
uniform highp vec2 u_res;
uniform highp vec2 u_stageSize;
uniform highp vec2 u_windowSize;
uniform highp vec2 u_windowOffset;
uniform highp float u_blurSize;
uniform highp float u_darken;
uniform highp float u_direction;
uniform highp vec2 u_maskOffset;
uniform highp vec2 u_blurOffset;
uniform highp vec2 u_scale;
uniform highp float u_sampleDistance;
uniform highp float u_borderWidth;
uniform highp float u_borderOpacity;
uniform highp vec3 u_borderColor;
uniform highp vec2 u_borderScreenSize;
uniform highp vec4 u_borderMainRect;
varying highp vec2 v_texCoord;

highp vec2 rotate2d(highp vec2 p, highp float deg) {
  highp float a = radians(deg - 90.0);
  highp float ss = sin(a);
  highp float cc = cos(a);
  return vec2(p.y * ss + p.x * cc, p.y * cc - p.x * ss);
}

highp vec4 sampleSafe(highp vec2 uv) {
  return texture2D(u_skin, clamp(uv, vec2(0.0), vec2(1.0)));
}

highp vec4 blurSample(highp vec2 uv) {
  // Softer radial blur with fractional taps. This hides pixelation much better
  // than the old coarse grid because the taps are spread over several radii.
  highp float radius = max(u_blurSize, 0.0);
  highp vec2 px = vec2(1.0) / max(u_res, vec2(1.0));
  highp vec4 c = vec4(0.0);
  highp float w = 0.0;
  #define ADD_TAP(X, Y, WEIGHT) {     highp vec2 off = vec2(X, Y) * px * radius;     c += sampleSafe(uv + off) * (WEIGHT);     w += (WEIGHT);   }

  ADD_TAP(0.0, 0.0, 5.0);

  ADD_TAP( 0.60,  0.00, 2.2); ADD_TAP(-0.60,  0.00, 2.2);
  ADD_TAP( 0.00,  0.60, 2.2); ADD_TAP( 0.00, -0.60, 2.2);
  ADD_TAP( 0.45,  0.45, 2.0); ADD_TAP(-0.45,  0.45, 2.0);
  ADD_TAP( 0.45, -0.45, 2.0); ADD_TAP(-0.45, -0.45, 2.0);

  ADD_TAP( 1.20,  0.00, 1.6); ADD_TAP(-1.20,  0.00, 1.6);
  ADD_TAP( 0.00,  1.20, 1.6); ADD_TAP( 0.00, -1.20, 1.6);
  ADD_TAP( 0.90,  0.90, 1.45); ADD_TAP(-0.90,  0.90, 1.45);
  ADD_TAP( 0.90, -0.90, 1.45); ADD_TAP(-0.90, -0.90, 1.45);

  ADD_TAP( 1.80,  0.00, 1.0); ADD_TAP(-1.80,  0.00, 1.0);
  ADD_TAP( 0.00,  1.80, 1.0); ADD_TAP( 0.00, -1.80, 1.0);
  ADD_TAP( 1.35,  1.35, 0.95); ADD_TAP(-1.35,  1.35, 0.95);
  ADD_TAP( 1.35, -1.35, 0.95); ADD_TAP(-1.35, -1.35, 0.95);

  ADD_TAP( 2.50,  0.00, 0.65); ADD_TAP(-2.50,  0.00, 0.65);
  ADD_TAP( 0.00,  2.50, 0.65); ADD_TAP( 0.00, -2.50, 0.65);
  ADD_TAP( 1.85,  1.85, 0.55); ADD_TAP(-1.85,  1.85, 0.55);
  ADD_TAP( 1.85, -1.85, 0.55); ADD_TAP(-1.85, -1.85, 0.55);

  #undef ADD_TAP
  return c / max(w, 0.0001);
}

bool outsideStableWindow(highp vec2 screenPixel) {
  // Interpret window size/offset in Scratch stage units, then convert to the real framebuffer.
  // This keeps the effect alive after fullscreen / canvas scaling.
  highp vec2 safeStage = max(abs(u_stageSize), vec2(1.0));
  highp float sc = min(u_res.x / safeStage.x, u_res.y / safeStage.y);
  highp vec2 stageOnCanvas = safeStage * sc;
  highp vec2 stageOrigin = (u_res - stageOnCanvas) * 0.5;
  highp vec2 center = stageOrigin + stageOnCanvas * 0.5 + u_windowOffset * sc;
  highp vec2 halfWindow = max(u_windowSize * sc, vec2(1.0)) * 0.5;
  highp vec2 minP = center - halfWindow;
  highp vec2 maxP = center + halfWindow;
  return !(screenPixel.x >= minP.x && screenPixel.x <= maxP.x && screenPixel.y >= minP.y && screenPixel.y <= maxP.y);
}

highp vec2 oldMaskUV(highp vec2 screenUV) {
  // Port of the user's original mask math. Constants are intentionally kept the same.
  highp vec2 safeScale = max(abs(u_scale), vec2(0.0001));
  highp vec2 rotated = rotate2d(((-u_maskOffset / vec2(640.0, 480.0)) + (screenUV - vec2(0.5))) / safeScale, u_direction);
  rotated = (rotated * vec2(640.0, 480.0)) * vec2(1.0, 640.0 / 480.0);
  return vec2(0.5 - rotated.x, 0.5 - rotated.y);
}

bool outsideOldShaderMask(highp vec2 screenUV) {
  highp vec2 m = oldMaskUV(screenUV);
  return !(m.y >= 0.0 && m.y <= 1.0 && m.x >= 0.0 && m.x <= 1.0);
}

highp float oldMaskBorderAmount(highp vec2 maskUV) {
  if (u_borderWidth <= 0.0 || u_borderOpacity <= 0.0) return 0.0;

  // The separator must NOT draw over the blurred outside border.
  // It only occupies pixels on the inside edge of the main screen.
  bool inside = maskUV.x >= 0.0 && maskUV.x <= 1.0 && maskUV.y >= 0.0 && maskUV.y <= 1.0;
  if (!inside) return 0.0;

  // Pixel-even inner separator width.
  // Convert UV edge distance to real pixels per axis. Horizontal edges can look
  // a touch thinner after fullscreen scaling, so compensate only the top/bottom edge.
  highp vec2 pixelScale = max(abs(u_borderScreenSize), vec2(1.0));
  highp vec2 edgeDistUV = min(maskUV, 1.0 - maskUV);
  highp vec2 edgeDistPx = edgeDistUV * pixelScale;
  bool horizontalEdge = edgeDistPx.y <= edgeDistPx.x;
  highp float distPx = horizontalEdge ? edgeDistPx.y : edgeDistPx.x;
  highp float w = max(u_borderWidth, 0.0) + (horizontalEdge ? 0.35 : 0.0);

  return smoothstep(w + 0.75, max(w - 0.75, 0.0), distPx) * clamp(u_borderOpacity, 0.0, 1.0);
}

highp vec2 oldShaderSourceUV(highp vec2 screenUV) {
  // The old shader used 0.35 on Y, which pushed the copied/blurred image upward.
  // Keep the old-style mapping/rotation, but make the source symmetric around the real center.
  highp float dist = max(u_sampleDistance, 0.0001);
  highp vec2 oldUv = vec2(0.5 + screenUV.x, 0.5 + screenUV.y) / 2.0;
  highp vec2 center = vec2(0.5, 0.5);
  highp vec2 uv = center + (oldUv - center) * dist;
  // Keep blur offset stable in fullscreen/canvas scaling.
  // It is in Scratch stage units, not raw framebuffer pixels.
  uv += u_blurOffset / max(abs(u_stageSize), vec2(1.0));
  uv = rotate2d(uv, 90.0);
  return uv;
}

highp vec2 stableSourceUV(highp vec2 screenPixel) {
  highp vec2 safeStage = max(abs(u_stageSize), vec2(1.0));
  highp float sc = min(u_res.x / safeStage.x, u_res.y / safeStage.y);
  highp vec2 stageOnCanvas = safeStage * sc;
  highp vec2 stageOrigin = (u_res - stageOnCanvas) * 0.5;
  highp vec2 center = stageOrigin + stageOnCanvas * 0.5 + u_windowOffset * sc;
  highp vec2 halfWindow = max(u_windowSize * sc, vec2(1.0)) * 0.5;
  highp vec2 minP = center - halfWindow;
  highp vec2 maxP = center + halfWindow;
  highp vec2 sourcePixel = clamp(screenPixel, minP, maxP);
  return vec2(sourcePixel.x / max(u_res.x, 1.0), 1.0 - (sourcePixel.y / max(u_res.y, 1.0)));
}

void main() {
  highp vec2 screenUV = gl_FragCoord.xy / max(u_res, vec2(1.0));
  highp vec2 screenPixel = gl_FragCoord.xy;
  // Fullscreen post-process framebuffer is vertically inverted compared with the screen quad UV.
  // Flip only the normal/base pass; keep oldShaderSourceUV unchanged because its blur source is already correct.
  highp vec4 base = texture2D(u_skin, vec2(v_texCoord.x, 1.0 - v_texCoord.y));

  highp vec2 maskUV = oldMaskUV(screenUV);
  bool applyEffect = !(maskUV.y >= 0.0 && maskUV.y <= 1.0 && maskUV.x >= 0.0 && maskUV.x <= 1.0);
  highp vec2 srcUV = oldShaderSourceUV(screenUV);
  highp float border = oldMaskBorderAmount(maskUV);

  highp vec4 outColor;

  // Colored separator around the main screen. It is a real separator layer:
  // no main-screen/base pixels are visible underneath it.
  if (border > 0.001) {
    outColor = vec4(clamp(u_borderColor, vec3(0.0), vec3(1.0)), border);
  } else if (!applyEffect) {
    outColor = base;
  } else {
    highp vec4 blurred = blurSample(srcUV);
    highp float divv = max(u_darken, 1.0);
    outColor = vec4(blurred.rgb / divv, blurred.a);
  }

  gl_FragColor = outColor;
}`;

  function getStableBorderBlurProgram() {
    if (!stableBorderBlurProgram) {
      try {
        stableBorderBlurProgram = twgl.createProgramInfo(gl, [stableBorderBlurVertex, stableBorderBlurFragment]);
      } catch (e) {
        console.warn("FangameTools: stable border blur shader failed to compile", e);
        stableBorderBlur.enabled = false;
        return null;
      }
    }
    return stableBorderBlurProgram;
  }

  function renderStableBorderBlur(inputTexture, outputFramebuffer) {
    resetPostProcessState();
    const program = getStableBorderBlurProgram();
    if (!program) return;
    const borderMainRectForLine = getStableBorderMainRectPixels();
    twgl.bindFramebufferInfo(gl, outputFramebuffer);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program.program);
    twgl.setBuffersAndAttributes(gl, program, reRenderInfo);
    twgl.setUniforms(program, {
      u_skin: inputTexture,
      u_res: [gl.canvas.width, gl.canvas.height],
      u_stageSize: [runtime.stageWidth || gl.canvas.width, runtime.stageHeight || gl.canvas.height],
      u_windowSize: stableBorderBlur.windowSize,
      u_windowOffset: stableBorderBlur.windowOffset,
      u_blurSize: stableBorderBlur.blurSize,
      u_darken: stableBorderBlur.darken,
      u_direction: stableBorderBlur.direction,
      u_maskOffset: stableBorderBlur.maskOffset,
      u_blurOffset: stableBorderBlur.blurOffset,
      u_scale: stableBorderBlur.scale,
      u_sampleDistance: stableBorderBlur.sampleDistance,
      u_borderWidth: stableBorderBlur.borderWidth,
      u_borderOpacity: stableBorderBlur.borderOpacity,
      u_borderColor: stableBorderBlur.borderColor,
      u_borderScreenSize: [borderMainRectForLine.w, borderMainRectForLine.h],
      u_borderMainRect: [borderMainRectForLine.x, borderMainRectForLine.y, borderMainRectForLine.w, borderMainRectForLine.h]
    });
    twgl.drawBufferInfo(gl, reRenderInfo);
  }
  

  let shaded2CopyProgram = null;
  const shaded2CopyFragment = `
precision mediump float;
uniform sampler2D u_skin;
uniform highp vec4 u_sourceRect;
varying highp vec2 v_texCoord;
void main() {
  highp vec2 uv = u_sourceRect.xy + v_texCoord * u_sourceRect.zw;
  gl_FragColor = texture2D(u_skin, uv);
}`;

  function getShaded2CopyProgram() {
    if (!shaded2CopyProgram) {
      shaded2CopyProgram = twgl.createProgramInfo(gl, [stableBorderBlurVertex, shaded2CopyFragment]);
    }
    return shaded2CopyProgram;
  }

  function renderTextureCopy(inputTexture, outputFramebuffer, sourceRect, viewportRect) {
    resetPostProcessState();
    const program = getShaded2CopyProgram();
    twgl.bindFramebufferInfo(gl, outputFramebuffer);
    if (viewportRect) {
      gl.viewport(viewportRect.x, viewportRect.y, viewportRect.w, viewportRect.h);
    } else {
      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    }
    gl.useProgram(program.program);
    twgl.setBuffersAndAttributes(gl, program, reRenderInfo);
    twgl.setUniforms(program, {
      u_skin: inputTexture,
      u_sourceRect: sourceRect || [0, 0, 1, 1]
    });
    twgl.drawBufferInfo(gl, reRenderInfo);
  }

  let ftScreenEffectiveProgram = null;
  const ftScreenEffectiveFragment = `
precision mediump float;
uniform sampler2D u_skin;
uniform highp vec2 u_res;
uniform highp vec2 u_skinSize;
uniform highp float u_color;
uniform highp float u_fisheye;
uniform highp float u_whirl;
uniform highp float u_pixelate;
uniform highp float u_mosaic;
uniform highp float u_brightness;
uniform highp float u_ghost;
uniform highp float u_saturation;
uniform highp float u_posterize;
uniform highp float u_contrast;
uniform highp float u_chromatic;
uniform highp float u_sepia;
uniform highp float u_red_e;
uniform highp float u_green_e;
uniform highp float u_blue_e;
uniform highp float u_waveAmpX;
uniform highp float u_waveAmpY;
uniform highp float u_waveSizeX;
uniform highp float u_waveSizeY;
uniform highp float u_waveProgress;
uniform highp float u_jumbleX;
uniform highp float u_jumbleY;
uniform highp float u_jumbleSeed;
uniform highp float u_blur;
uniform highp float u_unfocus;
uniform highp float u_skewX;
uniform highp float u_skewY;
uniform highp float u_flipX;
uniform highp float u_flipY;
uniform highp float u_effectCenterX;
uniform highp float u_effectCenterY;
uniform highp float u_stretchX;
uniform highp float u_stretchY;
uniform bool u_oldColor;
uniform bool u_repeat;
uniform bool u_stretchyWaves;
uniform bool u_screenEffectFlipY;
${ftLiquifyShaderUniforms}
varying highp vec2 v_texCoord;

const highp vec2 kCenter = vec2(0.5, 0.5);
const highp float eps = 0.00001;

highp vec3 rgb2hsv(highp vec3 c) {
  highp vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  highp vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
  highp vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  highp float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + eps)), d / (q.x + eps), q.x);
}

highp vec3 hsv2rgb(highp vec3 c) {
  highp vec3 p = abs(fract(c.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return c.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), c.y);
}

highp vec4 rndRange(highp float lowR, highp float highR, highp vec2 coordinates, highp float seed) {
  highp float r = (coordinates.x * 50.25313532) + (coordinates.y * 21.5453) + seed;
  highp float randomizer = r * r / max(seed, eps) / 5398932.234523;
  return mod(vec4(
    fract(sin(mod(randomizer * 91.3458, 1440.0)) * 47453.5453),
    fract(sin(mod(randomizer * 80.3458, 1440.0)) * 48456.5453),
    fract(sin(mod(randomizer * 95.3458, 1440.0)) * 42457.5453),
    fract(sin(mod(randomizer * 85.3458, 1440.0)) * 47553.5453)
  ) - lowR, highR - lowR);
}

highp vec4 sampleSkin(highp vec2 uv) {
  if (!u_repeat && (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0)) return vec4(0.0);
  highp vec2 sampleUV = u_repeat ? fract(uv) : uv;
  return texture2D(u_skin, sampleUV);
}
${ftLiquifyShaderFunctions}

void main() {
  highp vec2 uv = u_screenEffectFlipY ? vec2(v_texCoord.x, 1.0 - v_texCoord.y) : v_texCoord;

  highp vec2 centerOffset = vec2(u_effectCenterX, -u_effectCenterY) / max(u_skinSize, vec2(1.0));
  highp vec2 p = uv - kCenter - centerOffset;

  if (u_flipX != 0.0) p.x = -p.x;
  if (u_flipY != 0.0) p.y = -p.y;
  if (u_skewX != 0.0) p.x -= p.y * (u_skewX / 100.0);
  if (u_skewY != 0.0) p.y -= p.x * (u_skewY / 100.0);
  if (u_stretchX != 100.0 || u_stretchY != 100.0) {
    p /= max(abs(vec2(u_stretchX, u_stretchY)) / 100.0, vec2(0.0001));
  }
  uv = p + kCenter + centerOffset;

  if (u_waveAmpX != 0.0) {
    if (u_stretchyWaves) uv.x += sin(u_waveProgress + uv.x * u_waveSizeX) * u_waveAmpX;
    else uv.y += sin(u_waveProgress + uv.x * u_waveSizeX) * u_waveAmpX;
  }
  if (u_waveAmpY != 0.0) {
    if (u_stretchyWaves) uv.y += sin(u_waveProgress + uv.y * u_waveSizeY) * u_waveAmpY;
    else uv.x += sin(u_waveProgress + uv.y * u_waveSizeY) * u_waveAmpY;
  }

  if (u_jumbleX != 0.0 || u_jumbleY != 0.0) {
    highp vec2 costumePixel = floor(uv * u_skinSize);
    highp vec4 jumbleCoords = rndRange(0.0, 1.0, costumePixel, u_jumbleSeed);
    uv.x = mix(uv.x, jumbleCoords.x, u_jumbleX / 100.0);
    uv.y = mix(uv.y, jumbleCoords.y, u_jumbleY / 100.0);
  }

  if (u_mosaic > 0.0) uv = fract(u_mosaic * uv);

  if (u_pixelate > 0.0) {
    highp vec2 pixelTexelSize = u_skinSize / max(u_pixelate, 1.0);
    uv = (floor(uv * pixelTexelSize) + kCenter) / pixelTexelSize;
  }

  if (u_whirl != 0.0) {
    const highp float radius = 0.5;
    highp vec2 off = uv - kCenter;
    highp float mag = length(off);
    highp float factor = max(1.0 - (mag / radius), 0.0);
    highp float actual = radians(u_whirl) * factor * factor;
    highp float s = sin(actual);
    highp float c = cos(actual);
    uv = mat2(c, -s, s, c) * off + kCenter;
  }

  if (u_fisheye != 0.0) {
    highp vec2 v = (uv - kCenter) / kCenter;
    highp float len = length(v);
    if (len > eps) {
      highp float fishPower = max(0.0, (u_fisheye + 100.0) / 100.0);
      highp float r = pow(min(len, 1.0), fishPower) * max(1.0, len);
      uv = kCenter + r * (v / len) * kCenter;
    }
  }

  bool shiftedUV = u_mosaic > 0.0 || u_pixelate > 0.0 || u_whirl != 0.0 || u_fisheye != 0.0;
  if (shiftedUV) uv -= centerOffset;

  if (abs(u_liquify) > eps) {
    uv = fangameToolsApplyLiquify(uv, u_skinSize);
  }
  highp vec4 color = sampleSkin(uv);

  if (u_chromatic > 0.0) {
    highp vec4 left = sampleSkin(uv - vec2(u_chromatic / 800.0, 0.0));
    highp vec4 right = sampleSkin(uv + vec2(u_chromatic / 800.0, 0.0));
    color.rgb = vec3(left.r, color.g, right.b);
    color.a = (left.a + color.a + right.a) / 3.0;
  }

  if (u_unfocus > 0.0 || u_blur > 0.0) {
    highp float amount = max(u_unfocus / 4.0, u_blur) / 1000.0;
    highp vec4 sum = color;
    sum += sampleSkin(uv + vec2( amount, 0.0));
    sum += sampleSkin(uv + vec2(-amount, 0.0));
    sum += sampleSkin(uv + vec2(0.0,  amount));
    sum += sampleSkin(uv + vec2(0.0, -amount));
    sum += sampleSkin(uv + vec2( amount,  amount));
    sum += sampleSkin(uv + vec2(-amount,  amount));
    sum += sampleSkin(uv + vec2( amount, -amount));
    sum += sampleSkin(uv + vec2(-amount, -amount));
    color = sum / 9.0;
  }

  highp float alpha = color.a;
  highp vec3 rgb = clamp(color.rgb / max(alpha, eps), 0.0, 1.0);

  if (u_color != 0.0) {
    highp vec3 hsv = rgb2hsv(rgb);
    if (u_oldColor) {
      highp float minLightness = 0.055;
      highp float minSaturation = 0.09;
      if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);
      else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);
    }
    hsv.x = mod(hsv.x + (u_color / 200.0), 1.0);
    if (hsv.x < 0.0) hsv.x += 1.0;
    rgb = hsv2rgb(hsv);
  }

  rgb *= vec3(u_red_e / 100.0, u_green_e / 100.0, u_blue_e / 100.0);
  if (u_brightness != 0.0) {
    if (u_oldColor) {
      rgb = clamp(rgb + vec3(u_brightness / 100.0), 0.0, 1.0);
    } else {
      highp vec3 hsvBrightness = rgb2hsv(rgb);
      hsvBrightness.z += u_brightness / 100.0;
      rgb = hsv2rgb(hsvBrightness);
    }
  }

  if (u_saturation != 0.0) {
    highp vec3 hsv2 = rgb2hsv(rgb);
    hsv2.y += u_saturation / 100.0;
    rgb = hsv2rgb(hsv2);
  }

  if (u_posterize != 100.0) {
    highp vec3 hsv3 = rgb2hsv(rgb);
    highp float blend = 1.0 / max(u_posterize, 1.0);
    hsv3.y = ceil(hsv3.y * u_posterize) * blend;
    hsv3.z = ceil(hsv3.z * u_posterize) * blend;
    rgb = hsv2rgb(hsv3);
  }

  if (u_contrast != 100.0) rgb = (rgb - 0.5) * (u_contrast / 100.0) + 0.5;

  if (u_sepia > 0.0) {
    highp float brightest = max(rgb.r, max(rgb.g, rgb.b));
    rgb = mix(rgb, vec3(brightest, brightest * 0.75, brightest * 0.5), u_sepia / 100.0);
  }

  color.rgb = clamp(rgb, 0.0, 1.0) * alpha;
  color.a *= 1.0 - clamp(u_ghost / 100.0, 0.0, 1.0);
  gl_FragColor = color;
}`;

  function getFtScreenEffectiveProgram() {
    if (!ftScreenEffectiveProgram) {
      ftScreenEffectiveProgram = twgl.createProgramInfo(gl, [stableBorderBlurVertex, ftScreenEffectiveFragment]);
    }
    return ftScreenEffectiveProgram;
  }

  function renderFtScreenEffective(inputTexture, outputFramebuffer, width, height, flipY) {
    resetPostProcessState();
    const program = getFtScreenEffectiveProgram();
    twgl.bindFramebufferInfo(gl, outputFramebuffer);
    gl.viewport(0, 0, width || gl.canvas.width, height || gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program.program);
    twgl.setBuffersAndAttributes(gl, program, reRenderInfo);
    const uniforms = { ...ftScreenEffectiveValues };
    uniforms.u_skin = inputTexture;
    uniforms.u_res = [width || gl.canvas.width, height || gl.canvas.height];
    uniforms.u_skinSize = [width || gl.canvas.width, height || gl.canvas.height];
    uniforms.u_screenEffectFlipY = !!flipY;
    twgl.setUniforms(program, uniforms);
    twgl.drawBufferInfo(gl, reRenderInfo);
    resetPostProcessState();
  }

  function applyScreenEffectiveToFullCanvas(inputTexture, outputFramebuffer, directCanvasFlipY) {
    if (outputFramebuffer) {
      renderFtScreenEffective(inputTexture, outputFramebuffer, gl.canvas.width, gl.canvas.height, false);
      return;
    }
    if (directCanvasFlipY) {
      renderFtScreenEffective(inputTexture, null, gl.canvas.width, gl.canvas.height, true);
      return;
    }
    twgl.resizeFramebufferInfo(gl, screenShaderBuffer[0], stageBufferAttachments, gl.canvas.width, gl.canvas.height);
    renderFtScreenEffective(inputTexture, screenShaderBuffer[0], gl.canvas.width, gl.canvas.height, false);
    renderTextureCopy(screenShaderBuffer[0].attachments[0], null, [0, 0, 1, 1], null);
  }

  function applyScreenEffectiveToMainScreen(inputTexture) {
    const mainRect = getStableBorderMainRectPixels();
    const mainW = Math.max(1, mainRect.w);
    const mainH = Math.max(1, mainRect.h);
    const sourceRect = [
      mainRect.x / Math.max(gl.canvas.width, 1),
      mainRect.y / Math.max(gl.canvas.height, 1),
      mainRect.w / Math.max(gl.canvas.width, 1),
      mainRect.h / Math.max(gl.canvas.height, 1)
    ];

    twgl.resizeFramebufferInfo(gl, screenShaderBuffer[0], stageBufferAttachments, mainW, mainH);
    twgl.resizeFramebufferInfo(gl, screenShaderBuffer[1], stageBufferAttachments, mainW, mainH);
    renderTextureCopy(inputTexture, screenShaderBuffer[0], sourceRect, { x: 0, y: 0, w: mainW, h: mainH });
    renderFtScreenEffective(screenShaderBuffer[0].attachments[0], screenShaderBuffer[1], mainW, mainH, true);

    twgl.resizeFramebufferInfo(gl, stageBuffer[1], stageBufferAttachments, gl.canvas.width, gl.canvas.height);
    twgl.bindFramebufferInfo(gl, stageBuffer[1]);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    renderTextureCopy(inputTexture, stageBuffer[1], [0, 0, 1, 1], null);
    renderTextureCopy(screenShaderBuffer[1].attachments[0], stageBuffer[1], [0, 0, 1, 1], mainRect);
    return stageBuffer[1].attachments[0];
  }

  let fangameShaderCameraRotationProgram = null;
  const fangameShaderCameraRotationFragment = `
precision mediump float;
uniform sampler2D u_skin;
uniform highp vec2 u_res;
uniform highp float dire;
uniform highp vec3 u_bgColor;
uniform highp float u_coverScale;
varying highp vec2 v_texCoord;

highp vec2 rotateUV(highp vec2 uv, highp float rotation, highp vec2 offset)
{
  return vec2(
    cos(rotation) * (uv.x - offset.x) + sin(rotation) * (uv.y - offset.y) + offset.x,
    cos(rotation) * (uv.y - offset.y) - sin(rotation) * (uv.x - offset.x) + offset.y
  );
}

void main() {
  // Based on the provided camera shader. The extension renders from a framebuffer,
  // so use visible-screen UV for rotation, then flip Y back for texture sampling.
  highp vec2 resolution_ratio = vec2(u_res.x / max(u_res.y, 1.0), 1.0);
  highp vec2 offset_rot = vec2(0.5, 0.5) * resolution_ratio;

  highp vec2 uv = v_texCoord * resolution_ratio;
  uv = rotateUV(uv, radians(dire), offset_rot) / resolution_ratio;
  uv = ((uv - vec2(0.5)) / max(u_coverScale, 1.0)) + vec2(0.5);

  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    gl_FragColor = vec4(u_bgColor, 1.0);
    return;
  }

  gl_FragColor = texture2D(u_skin, uv);
}`;

  function getFangameShaderCameraRotationProgram() {
  if (!fangameShaderCameraRotationProgram) {
      fangameShaderCameraRotationProgram = twgl.createProgramInfo(gl, [stableBorderBlurVertex, fangameShaderCameraRotationFragment]);
    }
    return fangameShaderCameraRotationProgram;
  }

  function getShaderCameraCoverScale() {
    const aspect = Math.max(gl.canvas.width, 1) / Math.max(gl.canvas.height, 1);
    const radians = Math.abs((Scratch.Cast.toNumber(ftCameraDirection) - 90) * Math.PI / 180);
    const c = Math.abs(Math.cos(radians));
    const s = Math.abs(Math.sin(radians));
    return Math.max(c + (s / Math.max(aspect, 0.0001)), c + (s * aspect));
  }

  function renderShaderCameraRotation(inputTexture, outputFramebuffer, stretchToCover = false) {
    resetPostProcessState();
    const program = getFangameShaderCameraRotationProgram();
    twgl.bindFramebufferInfo(gl, outputFramebuffer || null);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program.program);
    twgl.setBuffersAndAttributes(gl, program, reRenderInfo);
    twgl.setUniforms(program, {
      u_skin: inputTexture,
      u_res: [gl.canvas.width, gl.canvas.height],
      dire: Scratch.Cast.toNumber(ftCameraDirection),
      u_bgColor: renderer._backgroundColor4f.slice(0, 3),
      u_coverScale: stretchToCover ? getShaderCameraCoverScale() : 1
    });
    twgl.drawBufferInfo(gl, reRenderInfo);
  }

  let fangameCameraCanvasCutExactProgram = null;
  const fangameCameraCanvasCutExactVertex = `
attribute highp vec4 a_position;
attribute highp vec2 a_texCoord;
uniform highp mat4 u_projectionMatrix;
uniform highp vec2 u_stageHalf;
varying highp vec2 v_texCoord;

void main() {
  // a_position is the normal full-screen quad (-1..1).
  // Convert it to real Scratch stage coordinates and let the normal camera
  // projection rotate it. This is the same rotation as "camera rotation";
  // the only difference is the texture was rendered from the 90° camera first.
  highp vec2 worldPos = a_position.xy * u_stageHalf;
  gl_Position = u_projectionMatrix * vec4(worldPos, 0.0, 1.0);
  v_texCoord = a_texCoord;
}`;

  const fangameCameraCanvasCutExactFragment = `
precision mediump float;
uniform sampler2D u_skin;
varying highp vec2 v_texCoord;

void main() {
  gl_FragColor = texture2D(u_skin, v_texCoord);
}`;

  function getFangameCameraCanvasCutExactProgram() {
    if (!fangameCameraCanvasCutExactProgram) {
      fangameCameraCanvasCutExactProgram = twgl.createProgramInfo(gl, [
        fangameCameraCanvasCutExactVertex,
        fangameCameraCanvasCutExactFragment
      ]);
    }
    return fangameCameraCanvasCutExactProgram;
  }

  function renderCameraCanvasCutExact(inputTexture, outputFramebuffer) {
    resetPostProcessState();
    const program = getFangameCameraCanvasCutExactProgram();
    twgl.bindFramebufferInfo(gl, outputFramebuffer || null);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(program.program);
    twgl.setBuffersAndAttributes(gl, program, reRenderInfo);
    twgl.setUniforms(program, {
      u_skin: inputTexture,
      u_projectionMatrix: ftBuildCameraProjection(ftCameraX, ftCameraY, ftCameraZoom, ftCameraDirection, "camera rotation"),
      u_stageHalf: [runtime.stageWidth / 2, runtime.stageHeight / 2]
    });
    twgl.drawBufferInfo(gl, reRenderInfo);
  }

  function inverseOldMaskUV(maskUV) {
    const sx = Math.max(Math.abs(stableBorderBlur.scale[0]), 0.0001);
    const sy = Math.max(Math.abs(stableBorderBlur.scale[1]), 0.0001);
    const a = (stableBorderBlur.direction - 90) * Math.PI / 180;
    const ss = Math.sin(a);
    const cc = Math.cos(a);

    // oldMaskUV made rotated = vec2(0.5-maskUV.x, 0.5-maskUV.y)
    // then divided/multiplied by vec2(640,640). This reverses that mapping.
    const rx = (0.5 - maskUV[0]) / 640;
    const ry = (0.5 - maskUV[1]) / 640;

    // inverse of rotate2d's matrix
    const ux = rx * cc - ry * ss;
    const uy = rx * ss + ry * cc;

    return [
      0.5 + stableBorderBlur.maskOffset[0] / 640 + ux * sx,
      0.5 + stableBorderBlur.maskOffset[1] / 480 + uy * sy
    ];
  }

  function getStableBorderMainRectPixels() {
    const corners = [
      inverseOldMaskUV([0, 0]),
      inverseOldMaskUV([1, 0]),
      inverseOldMaskUV([0, 1]),
      inverseOldMaskUV([1, 1])
    ];
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    for (const p of corners) {
      const x = p[0] * gl.canvas.width;
      const y = p[1] * gl.canvas.height;
      minX = Math.min(minX, x); minY = Math.min(minY, y);
      maxX = Math.max(maxX, x); maxY = Math.max(maxY, y);
    }
    minX = Math.max(0, Math.floor(minX));
    minY = Math.max(0, Math.floor(minY));
    maxX = Math.min(gl.canvas.width, Math.ceil(maxX));
    maxY = Math.min(gl.canvas.height, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX);
    const h = Math.max(1, maxY - minY);
    return { x: minX, y: minY, w, h };
  }

  globalThis.__fangameToolsCompat = {
    version: 1,
    isBorderEnabled: () => !!stableBorderBlur.enabled,
    getMainRect: () => {
      const rect = getStableBorderMainRectPixels();
      return { x: rect.x, y: rect.y, w: rect.w, h: rect.h };
    },
    getScreenEffectsIncludeBorder: () => !!ftScreenEffectiveIncludeBorder
  };


  function withMainScreenScissorForSpriteShader(enabled, fn) {
    if (!enabled || !stableBorderBlur.enabled) {
      fn();
      return;
    }
    const rect = getStableBorderMainRectPixels();
    const wasScissor = gl.isEnabled(gl.SCISSOR_TEST);
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(rect.x, rect.y, rect.w, rect.h);
    try {
      fn();
    } finally {
      if (!wasScissor) gl.disable(gl.SCISSOR_TEST);
    }
  }

  function installDefaultScratchClippingShader() {
    if (!renderer._shaderManager || renderer._shaderManager.__shaded2PostAIOClipInstalled) return;
    renderer._shaderManager.__shaded2PostAIOClipInstalled = true;
    renderer._shaderManager._buildShader = function (drawMode, effectBits) {
      const ShaderManager = SM;
      const numEffects = ShaderManager.EFFECTS.length;
      const defines = [`#define DRAW_MODE_${drawMode}`];
      for (let i = 0; i < numEffects; ++i) {
        if ((effectBits & (1 << i)) !== 0) {
          defines.push(`#define ENABLE_${ShaderManager.EFFECTS[i]}`);
        }
      }
      const definesText = `${defines.join("\n")}\n`;
      try {
        return twgl.createProgramInfo(this._gl, [definesText + vert, definesText + frag]);
      } catch (e) {
        console.warn("FangameTools: failed to build shader with effect bits", effectBits, e);
        if (effectBits !== 0) {
          const fallbackDefines = `#define DRAW_MODE_${drawMode}\n`;
          return twgl.createProgramInfo(this._gl, [fallbackDefines + vert, fallbackDefines + frag]);
        }
        throw e;
      }
    };
    try {
      const oldCache = renderer._shaderManager._shaderCache || {};
      for (const mode of Object.keys(oldCache)) {
        for (const key of Object.keys(oldCache[mode] || {})) {
          const info = oldCache[mode][key];
          if (info && info.program) gl.deleteProgram(info.program);
        }
      }
    } catch (e) {
      // Cache cleanup is best-effort only.
    }
    renderer._shaderManager._shaderCache = {};
    renderer._shaderManager._shaderCache.default = {};
    try {
      renderer._shaderManager._shaderCache.default[0] = renderer._shaderManager._buildShader("default", 0);
    } catch (e) {
      console.warn("FangameTools: default shader prebuild failed", e);
      renderer._shaderManager._shaderCache.default = {};
    }
  }
  installDefaultScratchClippingShader();


  function clearAllShadersAndBorderForStop() {
    clearShaderAutoRenderTimer();
    currentFrameBuffer = null;
    currentShader = null;
    renderShadersList = [];
    renderLayerShaders = [];
    globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
    for (const drawableID of Object.keys(skins || {})) destroyManagedSkin(drawableID);
    Object.values(renderer._allDrawables || {}).forEach(clearDrawableShaderState);
    spriteShaders = {};
    shaderProtectedSprites = {};
    effectiveProtectedSprites = {};
    renderSpriteShadersList = {};
    textures = {};
    bufferInfo = {};
    blendList = {};
    uniformOverrides = {};
    modificationTarget = null;
    clearCachedTextTextures();
    const deletedPrograms = deleteProgramInfoMap(recompiledShaders);
    deleteProgramInfoMap(recompiledShadersBorderLocal, deletedPrograms);
    recompiledShaders = {};
    recompiledShadersBorderLocal = {};
    stableBorderBlur.enabled = false;
    ftBoxX = 0;
    ftBoxY = 0;
    ftBoxDirection = 90;
    ftHelperX = 0;
    ftHelperY = 0;
    ftHelperDir = 90;
    ftHelperSkinW = 100;
    ftHelperSkinH = 100;
    ftPrerenderClipActive = false;
    ftPrerenderClipDrawableID = -1;
    ftPrerenderClipLeft = 0;
    ftPrerenderClipRight = 0;
    ftPrerenderClipUp = 0;
    ftPrerenderClipDown = 0;
    ftResetScreenEffectiveValues();
    ftScreenEffectiveIncludeBorder = false;
    renderer.dirty = true;
  }
  runtime.on("PROJECT_STOP_ALL", clearAllShadersAndBorderForStop);
  runtime.on("PROJECT_LOADED", clearAllShadersAndBorderForStop);
  function markDrawableDirty(target) {
    if (!target || !target.visible) return;
    renderer.dirty = true;
    target.emitVisualChange();
    target.runtime.requestRedraw();
    target.runtime.requestTargetsUpdate(target);
  }
  function assignClipUniforms(drawable, uniforms) {
    let t;
    if (drawable.rClipbox === undefined) drawable.rClipbox = { x: 0, y: 0, w: 0, h: 0, dir: 90 };
    if (drawable.rClip === undefined) drawable.rClip = false; t = drawable.rClipbox;
    Object.assign(uniforms, { sc_r0: !!drawable.rClip, sc_r1: [(t.x - t.w), (t.y - t.h)], sc_r2: [(t.x + t.w), (t.y + t.h)], sc_rdir: t.dir });
    if (drawable.irClipbox === undefined) drawable.irClipbox = { x: 0, y: 0, w: 0, h: 0, dir: 90 };
    if (drawable.irClip === undefined) drawable.irClip = false; t = drawable.irClipbox;
    Object.assign(uniforms, { sc_ir0: !!drawable.irClip, sc_ir1: [(t.x - t.w), (t.y - t.h)], sc_ir2: [(t.x + t.w), (t.y + t.h)], sc_irdir: t.dir });
    if (drawable.oClipbox === undefined) drawable.oClipbox = { x: 0, y: 0, w: 0, h: 0, dir: 90 };
    if (drawable.oClip === undefined) drawable.oClip = false; t = drawable.oClipbox;
    Object.assign(uniforms, { sc_o0: !!drawable.oClip, sc_o1: [t.x, t.y], sc_o2: [t.w, t.h], sc_odir: t.dir });
    if (drawable.ioClipbox === undefined) drawable.ioClipbox = { x: 0, y: 0, w: 0, h: 0, dir: 90 };
    if (drawable.ioClip === undefined) drawable.ioClip = false; t = drawable.ioClipbox;
    Object.assign(uniforms, { sc_io0: !!drawable.ioClip, sc_io1: [t.x, t.y], sc_io2: [t.w, t.h], sc_iodir: t.dir });
    if (drawable.tClipbox === undefined) drawable.tClipbox = { x1: 0, y1: 0, x2: 0, y2: 0, x3: 0, y3: 0, dir: 90 };
    if (drawable.tClip === undefined) drawable.tClip = false; t = drawable.tClipbox;
    Object.assign(uniforms, { sc_t0: !!drawable.tClip, sc_t1: [t.x1, t.y1], sc_t2: [t.x2, t.y2], sc_t3: [t.x3, t.y3], sc_tdir: t.dir });
    if (drawable.itClipbox === undefined) drawable.itClipbox = { x1: 0, y1: 0, x2: 0, y2: 0, x3: 0, y3: 0, dir: 90 };
    if (drawable.itClip === undefined) drawable.itClip = false; t = drawable.itClipbox;
    Object.assign(uniforms, { sc_it0: !!drawable.itClip, sc_it1: [t.x1, t.y1], sc_it2: [t.x2, t.y2], sc_it3: [t.x3, t.y3], sc_itdir: t.dir });
    const ftStretchXForClip = drawable._uniforms && drawable._uniforms.u_stretchX !== undefined ? Math.max(Math.abs(drawable._uniforms.u_stretchX) / 100, 0.0001) : 1;
    const ftStretchYForClip = drawable._uniforms && drawable._uniforms.u_stretchY !== undefined ? Math.max(Math.abs(drawable._uniforms.u_stretchY) / 100, 0.0001) : 1;
    const ftBaseSpriteScaleForClip = [drawable.scale[0] / ftStretchXForClip, drawable.scale[1] / ftStretchYForClip];
    Object.assign(uniforms, { sc_stexwh: [drawable._skinScale[0], drawable._skinScale[1]], sc_spos: [drawable._position[0], drawable._position[1]], sc_scenter: [drawable.skin.rotationCenter[0], drawable.skin.rotationCenter[1]], sc_ssize: ftBaseSpriteScaleForClip, sc_sdir: spriteDirection || drawable._direction });
    // The custom Shaded sprite shaders use the sc_* uniforms above.
    // The default Scratch shader override uses Post AIO's original uniform names below.
    Object.assign(uniforms, {
      r_clip0: !!drawable.rClip, r_clip1: uniforms.sc_r1, r_clip2: uniforms.sc_r2, r_clipDir: uniforms.sc_rdir,
      ir_clip0: !!drawable.irClip, ir_clip1: uniforms.sc_ir1, ir_clip2: uniforms.sc_ir2, ir_clipDir: uniforms.sc_irdir,
      o_clip0: !!drawable.oClip, o_clip1: uniforms.sc_o1, o_clip2: uniforms.sc_o2, o_clipDir: uniforms.sc_odir,
      io_clip0: !!drawable.ioClip, io_clip1: uniforms.sc_io1, io_clip2: uniforms.sc_io2, io_clipDir: uniforms.sc_iodir,
      t_clip0: !!drawable.tClip, t_clip1: uniforms.sc_t1, t_clip2: uniforms.sc_t2, t_clip3: uniforms.sc_t3, t_clipDir: uniforms.sc_tdir,
      it_clip0: !!drawable.itClip, it_clip1: uniforms.sc_it1, it_clip2: uniforms.sc_it2, it_clip3: uniforms.sc_it3, it_clipDir: uniforms.sc_itdir,
      spritePos: uniforms.sc_spos,
      spriteTexwh: uniforms.sc_stexwh,
      spriteRCenter: uniforms.sc_scenter,
      spriteSize: uniforms.sc_ssize,
      spriteDir: uniforms.sc_sdir
    });
  }

  function findFunctionCloseBrace(source, functionName) {
    const idx = source.indexOf(functionName);
    if (idx < 0) return -1;
    const open = source.indexOf("{", idx);
    if (open < 0) return -1;
    let depth = 0;
    for (let i = open; i < source.length; i++) {
      const ch = source[i];
      if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function insertAfterVersionLine(source, block) {
    if (source.indexOf("#version") === 0) {
      const nl = source.indexOf("\n");
      if (nl >= 0) return source.slice(0, nl + 1) + block + "\n" + source.slice(nl + 1);
    }
    return block + "\n" + source;
  }

  function makeSpriteScratchEffectsSource(fragmentSource) {
    if (!fragmentSource || fragmentSource.indexOf("FANGAME_TOOLS_SCRATCH_EFFECTS") >= 0) return fragmentSource;

    const outMatch = /out\s+(?:lowp|mediump|highp)?\s*vec4\s+([A-Za-z_][A-Za-z0-9_]*)\s*;/.exec(fragmentSource);
    const colorVar = fragmentSource.indexOf("gl_FragColor") >= 0 ? "gl_FragColor" : (outMatch ? outMatch[1] : "gl_FragColor");
    const fangameToolsTextureFn = fragmentSource.includes("#version 300 es") ? "texture" : "texture2D";

    const block = `
#ifndef FANGAME_TOOLS_SCRATCH_EFFECTS
#define FANGAME_TOOLS_SCRATCH_EFFECTS
uniform highp float u_color;
uniform highp float u_brightness;
uniform highp float u_ghost;
uniform highp float u_fisheye;
uniform highp float u_whirl;
uniform highp float u_pixelate;
uniform highp float u_mosaic;
uniform highp vec2 u_skinSize;
uniform highp float u_saturation;
uniform highp float u_posterize;
uniform highp float u_contrast;
uniform highp float u_sepia;
uniform highp float u_red_e;
uniform highp float u_green_e;
uniform highp float u_blue_e;
uniform highp float u_effectCenterX;
uniform highp float u_effectCenterY;
uniform highp float u_stretchX;
uniform highp float u_stretchY;
uniform highp float u_sliceLeft;
uniform highp float u_sliceRight;
uniform highp float u_sliceTop;
uniform highp float u_sliceBottom;
uniform highp float u_outline;
uniform highp float u_outlineSize;
uniform highp float u_outlineColor;
uniform highp float u_outlineBrightness;
uniform bool u_oldColor;
uniform highp float u_fangameApplyScratchEffects;
${ftLiquifyShaderUniforms}
const highp vec2 ftScratchCenter = vec2(0.5, 0.5);
const highp float ftScratchEpsilon = 0.00001;

highp float fangameToolsSliceRemapAxis(highp float uv, highp float stretchPercent, highp float sizePx, highp float startPx, highp float endPx) {
  highp float safeSize = max(sizePx, 1.0);
  highp float inStart = clamp(startPx / safeSize, 0.0, 1.0);
  highp float inEnd = clamp(endPx / safeSize, 0.0, 1.0 - inStart);
  highp float outStart = inStart / max(abs(stretchPercent) / 100.0, 0.0001);
  highp float outEnd = inEnd / max(abs(stretchPercent) / 100.0, 0.0001);

  if (outStart <= ftScratchEpsilon && outEnd <= ftScratchEpsilon) return uv;

  highp float outTotal = outStart + outEnd;
  if (outTotal >= 1.0) {
    highp float norm = 1.0 / max(outTotal, ftScratchEpsilon);
    outStart *= norm;
    outEnd *= norm;
  }

  if (uv <= outStart) {
    return outStart <= ftScratchEpsilon ? 0.0 : clamp((uv / outStart) * inStart, 0.0, inStart);
  }

  if (uv >= 1.0 - outEnd) {
    return outEnd <= ftScratchEpsilon ? 1.0 : 1.0 - clamp(((1.0 - uv) / outEnd) * inEnd, 0.0, inEnd);
  }

  highp float outMid = max(1.0 - outStart - outEnd, ftScratchEpsilon);
  highp float inMid = max(1.0 - inStart - inEnd, ftScratchEpsilon);
  return inStart + ((uv - outStart) / outMid) * inMid;
}

highp vec2 fangameToolsApplyStretchSliceUV(highp vec2 uv) {
  if (u_sliceLeft > 0.0 || u_sliceRight > 0.0) {
    uv.x = fangameToolsSliceRemapAxis(uv.x, u_stretchX, u_skinSize.x, u_sliceLeft, u_sliceRight);
  }
  if (u_sliceTop > 0.0 || u_sliceBottom > 0.0) {
    uv.y = fangameToolsSliceRemapAxis(uv.y, u_stretchY, u_skinSize.y, u_sliceTop, u_sliceBottom);
  }
  return uv;
}
${ftLiquifyShaderFunctions}

highp vec2 fangameToolsApplyUVEffects(highp vec2 uv) {
  if (u_fangameApplyScratchEffects >= 0.5) {
    bool used = false;
    if (u_mosaic > 0.0) {
      uv = fract(u_mosaic * uv);
      used = true;
    }
    if (u_pixelate > 0.0) {
      highp vec2 pixelTexelSize = u_skinSize / u_pixelate;
      uv = (floor(uv * pixelTexelSize) + ftScratchCenter) / pixelTexelSize;
      used = true;
    }
    if (u_whirl != 0.0) {
      const highp float kRadius = 0.5;
      highp vec2 offset = uv - ftScratchCenter;
      highp float offsetMagnitude = length(offset);
      highp float whirlFactor = max(1.0 - (offsetMagnitude / kRadius), 0.0);
      highp float whirlActual = u_whirl * whirlFactor * whirlFactor;
      highp float s = sin(whirlActual);
      highp float c = cos(whirlActual);
      highp mat2 rotationMatrix = mat2(c, -s, s, c);
      uv = rotationMatrix * offset + ftScratchCenter;
      used = true;
    }
    if (u_fisheye != 0.0) {
      highp vec2 v = (uv - ftScratchCenter) / ftScratchCenter;
      highp float len = length(v);
      if (len > ftScratchEpsilon) {
        highp float r = pow(min(len, 1.0), u_fisheye) * max(1.0, len);
        uv = ftScratchCenter + r * (v / len) * ftScratchCenter;
      }
      used = true;
    }
    if (used) uv -= vec2(u_effectCenterX, -u_effectCenterY) / max(u_skinSize, vec2(1.0));
    if (abs(u_liquify) > ftScratchEpsilon) {
      uv = fangameToolsApplyLiquify(uv, u_skinSize);
    }
  }
  return fangameToolsApplyStretchSliceUV(uv);
}

highp vec3 ftScratchRGB2HSV(highp vec3 rgb) {
  highp vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
  highp vec4 p = mix(vec4(rgb.bg, K.wz), vec4(rgb.gb, K.xy), step(rgb.b, rgb.g));
  highp vec4 q = mix(vec4(p.xyw, rgb.r), vec4(rgb.r, p.yzx), step(p.x, rgb.r));
  highp float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + ftScratchEpsilon)), d / (q.x + ftScratchEpsilon), q.x);
}

highp vec3 ftScratchHSV2RGB(highp vec3 hsv) {
  highp vec3 p = abs(fract(hsv.xxx + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0);
  return hsv.z * mix(vec3(1.0), clamp(p - 1.0, 0.0, 1.0), hsv.y);
}

highp float fangameToolsOutlineAlphaAt(highp vec2 uv) {
  highp vec2 sampleUV = fangameToolsApplyStretchSliceUV(uv);
  if (sampleUV.x < 0.0 || sampleUV.y < 0.0 || sampleUV.x > 1.0 || sampleUV.y > 1.0) return 0.0;
  return ${fangameToolsTextureFn}(u_skin, sampleUV).a;
}

highp vec3 fangameToolsOutlineRGB() {
  highp float hue = mod(u_outlineColor / 200.0, 1.0);
  if (hue < 0.0) hue += 1.0;
  highp float value = clamp(u_outlineBrightness / 100.0, 0.0, 2.0);
  return clamp(ftScratchHSV2RGB(vec3(hue, 1.0, min(value, 1.0))) * max(value, 0.0), 0.0, 1.0);
}

void fangameToolsApplyOutline(inout highp vec4 color, highp vec2 uv) {
  if (u_fangameApplyScratchEffects < 0.5) return;
  highp float outlineStrength = clamp(u_outline / 100.0, 0.0, 1.0);
  highp float outlineRadius = clamp(u_outlineSize, 0.0, 32.0);
  if (outlineStrength <= 0.0 || outlineRadius <= 0.0) return;

  highp vec2 pixel = 1.0 / max(u_skinSize, vec2(1.0));
  highp float baseAlpha = clamp(color.a, 0.0, 1.0);
  highp float neighborAlpha = 0.0;

  for (int i = 1; i <= 32; i++) {
    highp float r = float(i);
    if (r > outlineRadius) break;
    highp vec2 stepUV = pixel * r;
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2( stepUV.x, 0.0)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2(-stepUV.x, 0.0)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2(0.0,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2(0.0, -stepUV.y)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2( stepUV.x,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2( stepUV.x, -stepUV.y)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2(-stepUV.x,  stepUV.y)));
    neighborAlpha = max(neighborAlpha, fangameToolsOutlineAlphaAt(uv + vec2(-stepUV.x, -stepUV.y)));
  }

  highp float outlineAlpha = neighborAlpha * (1.0 - baseAlpha) * outlineStrength;
  if (outlineAlpha <= 0.0) return;
  highp vec3 outlinePremul = fangameToolsOutlineRGB() * outlineAlpha;
  color.rgb = color.rgb + outlinePremul * (1.0 - color.a);
  color.a = min(1.0, color.a + outlineAlpha * (1.0 - color.a));
}

void fangameToolsApplyScratchEffects(inout highp vec4 color) {
  if (u_fangameApplyScratchEffects < 0.5) return;
  highp float alpha = color.a;
  highp vec3 rgb = clamp(color.rgb / max(alpha, ftScratchEpsilon), 0.0, 1.0);

  if (u_color != 0.0) {
    highp vec3 hsv = ftScratchRGB2HSV(rgb);
    if (u_oldColor) {
      highp float minLightness = 0.055;
      highp float minSaturation = 0.09;
      if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);
      else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);
    }

    hsv.x = mod(hsv.x + u_color, 1.0);
    if (hsv.x < 0.0) hsv.x += 1.0;
    rgb = ftScratchHSV2RGB(hsv);
  }

  rgb *= vec3(u_red_e / 100.0, u_green_e / 100.0, u_blue_e / 100.0);
  if (u_brightness != 0.0) {
    if (u_oldColor) {
      rgb = clamp(rgb + vec3(u_brightness), vec3(0.0), vec3(1.0));
    } else {
      highp vec3 hsvBrightness = ftScratchRGB2HSV(rgb);
      hsvBrightness.z += u_brightness;
      rgb = ftScratchHSV2RGB(hsvBrightness);
    }
  }

  if (u_saturation != 0.0) {
    highp vec3 hsv2 = ftScratchRGB2HSV(rgb);
    hsv2.y += u_saturation / 100.0;
    rgb = ftScratchHSV2RGB(hsv2);
  }

  if (u_posterize != 100.0) {
    highp vec3 hsv3 = ftScratchRGB2HSV(rgb);
    highp float blend = 1.0 / max(u_posterize, 1.0);
    hsv3.y = ceil(hsv3.y * u_posterize) * blend;
    hsv3.z = ceil(hsv3.z * u_posterize) * blend;
    rgb = ftScratchHSV2RGB(hsv3);
  }

  if (u_contrast != 100.0) {
    rgb = (rgb - 0.5) * (u_contrast / 100.0) + 0.5;
  }

  if (u_sepia > 0.0) {
    highp float brightest = max(rgb.r, max(rgb.g, rgb.b));
    rgb = mix(rgb, vec3(brightest, brightest * 0.75, brightest * 0.5), u_sepia / 100.0);
  }

  color.rgb = clamp(rgb, 0.0, 1.0) * alpha;
  color *= u_ghost;
}
#endif
`;

    let source = insertAfterVersionLine(fragmentSource, block);
    const functionName = source.indexOf("void fragment") >= 0 ? "void fragment" : "void main";
    const fnIndex = source.indexOf(functionName);
    if (fnIndex < 0) return source;
    const open = source.indexOf("{", fnIndex);
    const close = findFunctionCloseBrace(source, functionName);
    if (open < 0 || close < 0) return source;

    const originalBody = source.slice(open + 1, close);
    const hadClipCall = /\bsc_clip\s*\([^;]*\)\s*;/.test(originalBody);
    const bodyWithoutClip = originalBody.replace(/\bsc_clip\s*\([^;]*\)\s*;/g, "");
    const rewrittenBody = bodyWithoutClip.replace(/\bv_texCoord\b/g, "fangameToolsEffectiveTexCoord");
    const injectedBody = `
  highp vec2 fangameToolsBaseTexCoord = v_texCoord;
${hadClipCall ? "  // Clipping is intentionally evaluated before UV/effect-center changes.\n  sc_clip(fangameToolsBaseTexCoord);\n" : ""}  highp vec2 fangameToolsEffectiveTexCoord = fangameToolsApplyUVEffects(fangameToolsBaseTexCoord);
${rewrittenBody}
  fangameToolsApplyOutline(${colorVar}, fangameToolsEffectiveTexCoord);
  fangameToolsApplyScratchEffects(${colorVar});
`;

    return source.slice(0, open + 1) + injectedBody + source.slice(close);
  }

  function compileShaderForSprite(shader) {
    if (!penPlus || shader == "____PEN_PLUS__NO__SHADER____") return;
    if (!penPlus.shaders[shader]) return;
    const event = penPlus.shaders[shader].projectData || penPlus.shaders[shader];
    try {
      let convertedVertex = (event.vertShader || event.vertexShader || event.vert || "").replaceAll(GL_POS_FINDER,"gl_Position = fangameToolsSpriteProjectedPosition(a_position);");
      convertedVertex = convertedVertex.replaceAll(GL_POS_VAR,"vec2 a_position;");
      const fangameToolsIsVertex300 = convertedVertex.includes("#version 300 es");
      const fangameToolsSpriteVaryingOut = fangameToolsIsVertex300 ? "out" : "varying";
      const fangameToolsSpriteVertexHeader = `
uniform highp mat4 u_projectionMatrix;
uniform highp mat4 u_modelMatrix;
uniform highp float u_effectCenterX;
uniform highp float u_effectCenterY;
uniform highp float u_stretchX;
uniform highp float u_stretchY;
uniform highp float u_outline;
uniform highp float u_outlineSize;
uniform highp vec2 u_skinSize;
${fangameToolsSpriteVaryingOut} highp vec2 fangameToolsStageClipPosition;
highp vec2 fangameToolsSpriteOutlineScale() {
  return vec2(1.0) + (vec2(2.0 * clamp(u_outlineSize, 0.0, 32.0)) / max(u_skinSize, vec2(1.0))) * step(0.0001, u_outline) * step(0.0001, u_outlineSize);
}

highp vec2 fangameToolsSpriteTexCoord(highp vec2 uv) {
  highp vec2 outlineScale = fangameToolsSpriteOutlineScale();
  return ((uv - 0.5) * outlineScale) + 0.5;
}

highp vec4 fangameToolsSpritePosition(highp vec2 pos) {
  // pos is already relative to the costume editor's gray center.
  // The block offset adds extra Scratch-pixel pivot movement on top.
  highp vec2 center = vec2(u_effectCenterX, u_effectCenterY);
  highp vec2 stretchCenter = vec2(u_effectCenterX, u_effectCenterY) / max(u_skinSize, vec2(1.0));
  highp vec2 scale = max(abs(vec2(u_stretchX, u_stretchY)) / 100.0, vec2(0.0001));
  highp vec2 p = (pos * fangameToolsSpriteOutlineScale()) + (1.0 / scale - 1.0) * stretchCenter - center;
  p += center;
  return vec4(p, 0.0, 1.0);
}

highp vec4 fangameToolsSpritePosition(highp vec4 pos) {
  // pos is already relative to the costume editor's gray center.
  // The block offset adds extra Scratch-pixel pivot movement on top.
  highp vec2 center = vec2(u_effectCenterX, u_effectCenterY);
  highp vec2 stretchCenter = vec2(u_effectCenterX, u_effectCenterY) / max(u_skinSize, vec2(1.0));
  highp vec2 scale = max(abs(vec2(u_stretchX, u_stretchY)) / 100.0, vec2(0.0001));
  highp vec2 p = (pos.xy * fangameToolsSpriteOutlineScale()) + (1.0 / scale - 1.0) * stretchCenter - center;
  p += center;
  return vec4(p, pos.z, pos.w);
}

highp vec4 fangameToolsSpriteProjectedPosition(highp vec2 pos) {
  highp vec4 localPosition = fangameToolsSpritePosition(pos) * vec4(1.0, -1.0, 1.0, 1.0);
  highp vec4 stagePosition = u_modelMatrix * localPosition;
  fangameToolsStageClipPosition = stagePosition.xy;
  return u_projectionMatrix * stagePosition;
}

highp vec4 fangameToolsSpriteProjectedPosition(highp vec4 pos) {
  highp vec4 localPosition = fangameToolsSpritePosition(pos) * vec4(1.0, -1.0, 1.0, 1.0);
  highp vec4 stagePosition = u_modelMatrix * localPosition;
  fangameToolsStageClipPosition = stagePosition.xy;
  return u_projectionMatrix * stagePosition;
}
`;
      convertedVertex = convertedVertex.replace(/\bv_texCoord\s*=\s*a_texCoord\s*;/g, "v_texCoord = fangameToolsSpriteTexCoord(a_texCoord);");
      if (convertedVertex.includes("#version 300 es")) {
        convertedVertex = convertedVertex.replaceAll("#version 300 es","");
        convertedVertex = "#version 300 es\n" + fangameToolsSpriteVertexHeader + "\n" + convertedVertex;
      } else {
        convertedVertex = fangameToolsSpriteVertexHeader + "\n" + convertedVertex;
      }
      let fragSource = event.fragShader || event.fragmentShader || event.frag || penPlus.shaders[shader].fragShader || penPlus.shaders[shader].fragmentShader;
      if (fragSource && fragSource.indexOf("sc_clip(") < 0 && fragSource.indexOf("v_texCoord") >= 0) {
        fragSource = injectClippingCall(addClippingShaderPrefix(fragSource), "v_texCoord");
      }
      fragSource = makeSpriteScratchEffectsSource(fragSource);
      if (recompiledShaders[shader] && recompiledShaders[shader].program) gl.deleteProgram(recompiledShaders[shader].program);
      if (recompiledShadersBorderLocal[shader] && recompiledShadersBorderLocal[shader].program) gl.deleteProgram(recompiledShadersBorderLocal[shader].program);

      recompiledShaders[shader] = twgl.createProgramInfo(gl, [convertedVertex, fragSource]);

      // Optional sprite shader program for border mode. Normal sprite shaders are not changed.
      // This only affects shaders which use gl_FragCoord, and only while the border is enabled.
      const borderLocalFragSource = makeBorderLocalSpriteFragCoordSource(fragSource);
      try {
        recompiledShadersBorderLocal[shader] = borderLocalFragSource !== fragSource
          ? twgl.createProgramInfo(gl, [convertedVertex, borderLocalFragSource])
          : recompiledShaders[shader];
      } catch (localCompileError) {
        console.warn("Failed to compile border-local sprite shader, falling back to normal:", shader, localCompileError);
        recompiledShadersBorderLocal[shader] = recompiledShaders[shader];
      }
    } catch (e) {
      console.warn("Failed to compile shader for sprite use:", shader, e);
    }
  }
  
  function runFullCanvasShaderPass(shader, inputTexture, outputFramebuffer, instanceKey = "layer-0") {
    if (!penPlus || !penPlus.programs[shader]) return false;
    const info = penPlus.programs[shader].info;
    resetPostProcessState();
    twgl.bindFramebufferInfo(gl, outputFramebuffer);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    gl.clearColor(...renderer._backgroundColor4f);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(info.program);
    twgl.setBuffersAndAttributes(gl, info, reRenderInfo);
    const uniformsToUse = { ...(uniformOverrides[instanceKey] || penPlus.programs[shader].uniformDat) };
    uniformsToUse.u_skin = inputTexture;
    uniformsToUse.u_skinSize = [runtime.stageWidth || gl.canvas.width, runtime.stageHeight || gl.canvas.height];
    uniformsToUse.u_position = [0, 0];
    uniformsToUse.u_direction = 0;
    uniformsToUse.u_rotationAdjusted = [0, 0];
    uniformsToUse.u_res = [gl.canvas.width, gl.canvas.height];
    uniformsToUse.u_timer = runtime.ioDevices.clock.projectTimer();
    uniformsToUse.u_transform = [
      1,1,0,0,
      0,1,0,0,
      0,0,0,0,
      0,0,0,0
    ];
    twgl.setUniforms(info, uniformsToUse);
    twgl.drawBufferInfo(gl, reRenderInfo);
    resetPostProcessState();
    return true;
  }

  function applyLayerShaderPass(shader, instanceKey) {
    twgl.resizeFramebufferInfo(
      gl,
      stageBuffer[1],
      stageBufferAttachments,
      Scratch.Cast.toNumber(gl.canvas.width),
      Scratch.Cast.toNumber(gl.canvas.height)
    );
    if (runFullCanvasShaderPass(shader, stageBuffer[0].attachments[0], stageBuffer[1], instanceKey)) {
      renderTextureCopy(stageBuffer[1].attachments[0], stageBuffer[0], [0, 0, 1, 1], null);
    }
  }

  function drawStageWithLayerShaders(baseDrawProjection, snapshotRequested, drawFilter) {
    const drawList = renderer._drawList || [];
    const sorted = renderLayerShaders
      .filter(item => item && penPlus && penPlus.programs[item.shader])
      .map((item, index) => ({
        shader: item.shader,
        layer: Math.max(0, Math.min(drawList.length, Math.floor(Scratch.Cast.toNumber(item.layer)))),
        index
      }))
      .sort((a, b) => a.layer - b.layer || a.index - b.index);

    let cursor = 0;
    for (const item of sorted) {
      const end = Math.max(cursor, item.layer);
      if (end > cursor) {
        renderer._drawThese(drawList.slice(cursor, end), 'default', baseDrawProjection, {
          framebufferWidth: gl.canvas.width,
          framebufferHeight: gl.canvas.height,
          skipPrivateSkins: snapshotRequested,
          filter: drawFilter
        });
      }
      applyLayerShaderPass(item.shader, `layer-${item.index}`);
      cursor = end;
    }

    if (cursor < drawList.length) {
      renderer._drawThese(drawList.slice(cursor), 'default', baseDrawProjection, {
        framebufferWidth: gl.canvas.width,
        framebufferHeight: gl.canvas.height,
        skipPrivateSkins: snapshotRequested,
        filter: drawFilter
      });
    }
  }

  class extension {
    //Awesome. (Adapted from https://github.com/TurboWarp/scratch-render/blob/develop/src/RenderWebGL.js#L2056)
    advDrawThese (drawables, drawMode, projection, opts = {}) {
      if (ftPrerenderClipActive && ftPrerenderClipDrawableID >= 0) {
        const pDrawable = renderer._allDrawables[ftPrerenderClipDrawableID];
        if (pDrawable) {
          const nd2 = ((ftHelperDir % 360) + 360) % 360;
          pDrawable.rClip = true;
          pDrawable.rClipbox = {
            x: ftHelperX + (ftPrerenderClipRight - ftPrerenderClipLeft) / 2,
            y: ftHelperY + (ftPrerenderClipUp - ftPrerenderClipDown) / 2,
            w: ftHelperSkinW / 2 + (ftPrerenderClipLeft + ftPrerenderClipRight) / 2,
            h: ftHelperSkinH / 2 + (ftPrerenderClipUp + ftPrerenderClipDown) / 2,
            dir: nd2 - 180
          };
        }
      }
      const gl = renderer._gl;
      let currentShader = null;
      const framebufferSpaceScaleDiffers = (
          'framebufferWidth' in opts && 'framebufferHeight' in opts &&
          opts.framebufferWidth !== renderer._nativeSize[0] && opts.framebufferHeight !== renderer._nativeSize[1]
      );
      const numDrawables = drawables.length;
      for (let drawableIndex = 0; drawableIndex < numDrawables; ++drawableIndex) {
          const drawableID = drawables[drawableIndex];
          if (opts.filter && !opts.filter(drawableID)) continue;
          const drawable = renderer._allDrawables[drawableID];
          if (!drawable) continue;
          if (!drawable.getVisible() && !opts.ignoreVisibility) continue;
          const drawableScale = framebufferSpaceScaleDiffers ? [
              drawable.scale[0] * opts.framebufferWidth / renderer._nativeSize[0],
              drawable.scale[1] * opts.framebufferHeight / renderer._nativeSize[1]
          ] : drawable.scale;
          if (!drawable.skin || !drawable.skin.getTexture(drawableScale)) continue;
          if (opts.skipPrivateSkins && drawable.skin.private) continue;

          let uniforms = {};
          let effectBits = drawable.enabledEffects;
          effectBits &= Object.prototype.hasOwnProperty.call(opts, 'effectMask') ? opts.effectMask : effectBits;

          // Post AIO style: shader assignment lives on the drawable, not in a separate
          // sprite multi-render queue. This avoids the full-canvas framebuffer chain.
          const drawableShader = drawable.spriteShader;
          const drawableShaderProgram = drawableShader
            ? ((stableBorderBlur.enabled && recompiledShadersBorderLocal[drawableShader]) || recompiledShaders[drawableShader])
            : null;
          let newShader = drawableShaderProgram
            ? drawableShaderProgram
            : renderer._shaderManager.getShader(drawMode, effectBits);

          if (!newShader) {
            console.warn("FangameTools: shader failed, falling back to no Scratch effect shader", drawMode, effectBits);
            newShader = renderer._shaderManager.getShader(drawMode, 0);
            if (!newShader) continue;
          }

          if (renderer._regionId !== newShader) {
            renderer._doExitDrawRegion();
            renderer._regionId = newShader;
            currentShader = newShader;
            gl.useProgram(currentShader.program);
            twgl.setBuffersAndAttributes(gl, currentShader, renderer._bufferInfo);
            Object.assign(uniforms, { u_projectionMatrix: projection });
          }

          const effectiveUniforms = ftEffectiveUniformObject(drawable);
          Object.assign(uniforms, drawable.skin.getUniforms(drawableScale), drawable.getUniforms(), effectiveUniforms);
          if (!uniforms.u_skinSize) {
            const skinScale = drawable._skinScale || drawable.skin.size || [1, 1];
            uniforms.u_skinSize = [Math.max(1, skinScale[0] || 1), Math.max(1, skinScale[1] || 1)];
          }
          uniforms.u_projectionMatrix = ftProjectionForDrawable(drawableID, projection);
          if (drawableShader && drawableShaderProgram) {
            if (uniforms.u_color === undefined) uniforms.u_color = 0;
            if (uniforms.u_brightness === undefined) uniforms.u_brightness = 0;
            if (uniforms.u_ghost === undefined) uniforms.u_ghost = 1;
            uniforms.u_fangameApplyScratchEffects = applyScratchEffects ? 1 : 0;
          }
          if (opts.extraUniforms) Object.assign(uniforms, opts.extraUniforms);

          if (drawableShader && drawableShaderProgram && penPlus && penPlus.programs && penPlus.programs[drawableShader]) {
            const pd = { ...(penPlus.programs[drawableShader].uniformDat || {}) };
            const spriteOverrideKey = `sprite-${drawableID}`;
            if (uniformOverrides[spriteOverrideKey]) Object.assign(pd, uniformOverrides[spriteOverrideKey]);
            pd.u_skin = drawable.skin.getTexture(drawableScale);
            if (stableBorderBlur.enabled) {
              const mainRectForSpriteShader = getStableBorderMainRectPixels();
              pd.u_res = [mainRectForSpriteShader.w, mainRectForSpriteShader.h];
              pd.u_borderMainScreenOffset = [mainRectForSpriteShader.x, mainRectForSpriteShader.y];
            } else {
              pd.u_res = [gl.canvas.width, gl.canvas.height];
              pd.u_borderMainScreenOffset = [0, 0];
            }
            pd.u_timer = runtime.ioDevices.clock.projectTimer();
            pd.u_transform = [
              1,1,0,0,
              0,1,0,0,
              0,0,0,0,
              0,0,0,0
            ];
            pd.u_skinSize = [drawable._skinScale[0], drawable._skinScale[1]];
            pd.u_position = [drawable._position[0], drawable._position[1]];
            pd.u_direction = 90 - drawable._direction;
            pd.u_rotationAdjusted = [drawable._rotationAdjusted[0], drawable._rotationAdjusted[1]];
            Object.assign(uniforms, pd);
          }

          if (uniforms.u_skin) {
            twgl.setTextureParameters(gl, uniforms.u_skin, {
              minMag: drawable.skin.useNearest(drawableScale, drawable) ? gl.NEAREST : gl.LINEAR,
            });
          }

          assignClipUniforms(drawable, uniforms);

          gl.blendEquation(gl.FUNC_ADD);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          if (blendList[drawableID]) {
            switch (blendList[drawableID]) {
              case "defaultBehind":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ONE_MINUS_DST_ALPHA, gl.ONE, gl.ONE_MINUS_DST_ALPHA, gl.ONE);
                break;
              case "additive":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
                break;
              case "subtractive":
                gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT);
                gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
                break;
              case "subtractiveAlpha":
                gl.blendEquation(gl.FUNC_REVERSE_SUBTRACT);
                gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ONE, gl.ONE);
                break;
              case "multiply":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA, gl.DST_COLOR, gl.ONE_MINUS_SRC_ALPHA);
                break;
              case "invert":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ONE_MINUS_DST_COLOR, gl.ONE_MINUS_SRC_COLOR, gl.ZERO, gl.ONE);
                break;
              case "mask":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ZERO, gl.SRC_ALPHA, gl.ZERO, gl.SRC_ALPHA);
                break;
              case "erase":
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ZERO, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
                break;
              default:
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
                break;
            }
          }

          twgl.setUniforms(currentShader, uniforms);
          withMainScreenScissorForSpriteShader(!!(drawableShader && drawableShaderProgram), () => {
            twgl.drawBufferInfo(gl, renderer._bufferInfo, gl.TRIANGLES);
          });
      }
      renderer._regionId = null;
      resetDrawableBlendState();
    }
    //Will allow us to use custom shaders within our entire stage. (Adapted from https://github.com/TurboWarp/scratch-render/blob/develop/src/RenderWebGL.js#L899)
    customDrawFunction() {
      //To adapt extension "simple3D"
      if (Scratch.vm.runtime.ext_xeltallivSimple3Dapi){
        Scratch.vm.runtime.ext_xeltallivSimple3Dapi.redraw();
      }
      
      //To adapt extension "Re:Canvas"(also by me111)
      if (Scratch.vm.runtime.ext_DJYReCanvasApi){
        Scratch.vm.runtime.ext_DJYReCanvasApi.redraw();
      }
      
      if (!renderer.dirty) {
        return;
      }
      
      renderer.dirty = false;
      shouldBeDirty = false;
      renderer._doExitDrawRegion();
      const gl = renderer._gl;
      
      // Sprite shader rendering uses the original fast single-pass path.
      // Disable the hidden sprite multi-pass framebuffer pre-renderer completely:
      renderSpriteShadersList = {};
      textures = {};
      spriteDirection = null;
      const needsBuiltinPost = stableBorderBlur.enabled;
      const needsCanvasCutRotation = ftCameraRotationMethod === "canvas cut rotation" && ((Scratch.Cast.toNumber(ftCameraDirection) - 90) % 360 !== 0);
      const needsPostCameraRotation = needsCanvasCutRotation;
      renderLayerShaders = globalThis.__fangameToolsRenderLayerShaders || renderLayerShaders || [];
      const needsLayerShaders = renderLayerShaders.length > 0;
      const needsScreenShaders = currentFrameBuffer === stageBuffer && renderShadersList.length > 0;
      const needsScreenEffective = ftScreenEffectiveIsActive();
      const needsStageBuffer = needsScreenShaders || needsBuiltinPost || needsPostCameraRotation || needsLayerShaders || needsScreenEffective;

      if (needsStageBuffer) {
        twgl.resizeFramebufferInfo(
          gl,
          stageBuffer[0],
          stageBufferAttachments,
          Scratch.Cast.toNumber(gl.canvas.width),
          Scratch.Cast.toNumber(gl.canvas.height)
        );
        twgl.bindFramebufferInfo(gl, stageBuffer[0]);
      } else {
        twgl.bindFramebufferInfo(gl, null);
      }

      gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
      gl.clearColor(...renderer._backgroundColor4f);
      gl.clear(gl.COLOR_BUFFER_BIT);

      const snapshotRequested = renderer._snapshotCallbacks.length > 0;
      resetDrawableBlendState();
      const baseDrawProjection = needsPostCameraRotation
        ? ftBuildCameraProjection(ftCameraX, ftCameraY, ftCameraZoom, 90, "camera rotation")
        : renderer._projection;

      const drawFilter = (needsScreenShaders || needsScreenEffective)
        ? drawableID => !(
          isShaderProtectedDrawable(drawableID) ||
          (needsScreenEffective && isEffectiveProtectedDrawable(drawableID))
        )
        : undefined;

      if (needsLayerShaders) {
        drawStageWithLayerShaders(baseDrawProjection, snapshotRequested, drawFilter);
      } else {
        renderer._drawThese(renderer._drawList, 'default', baseDrawProjection, {
          framebufferWidth: gl.canvas.width,
          framebufferHeight: gl.canvas.height,
          skipPrivateSkins: snapshotRequested,
          filter: drawFilter
        });
      }
      resetPostProcessState();
      if (snapshotRequested) {
        const snapshot = gl.canvas.toDataURL();
        renderer._snapshotCallbacks.forEach(cb => cb(snapshot));
        renderer._snapshotCallbacks = [];
        renderer.dirty = true;
      }

      if (needsPostCameraRotation) {
        twgl.resizeFramebufferInfo(
          gl,
          stageBuffer[1],
          stageBufferAttachments,
          Scratch.Cast.toNumber(gl.canvas.width),
          Scratch.Cast.toNumber(gl.canvas.height)
        );

        if (needsCanvasCutRotation) {
          renderCameraCanvasCutExact(stageBuffer[0].attachments[0], stageBuffer[1]);
        }

        if (needsScreenShaders || needsBuiltinPost || needsLayerShaders || needsScreenEffective) {
          renderTextureCopy(stageBuffer[1].attachments[0], stageBuffer[0], [0, 0, 1, 1], null);
        } else {
          renderTextureCopy(stageBuffer[1].attachments[0], null, [0, 0, 1, 1], null);
        }
      }

      let finalTextureForBorder = stageBuffer[0].attachments[0];

      // Screen shader display logic.
      // Border OFF: original Shaded full-screen shader path.
      // Border ON: run screen shaders in a local main-screen framebuffer first, then
      // compose that result back into the full canvas before the border pass.
      if (needsScreenShaders) {
        const shaderCount = renderShadersList.length;
        if (shaderCount <= 0 || !currentShader) {
          parentExtension.resetBuffer();
          renderer.dirty = true;
          return;
        }

        if (needsBuiltinPost) {
          const mainRect = getStableBorderMainRectPixels();
          const mainW = Math.max(1, mainRect.w);
          const mainH = Math.max(1, mainRect.h);
          const sourceRect = [
            mainRect.x / Math.max(gl.canvas.width, 1),
            mainRect.y / Math.max(gl.canvas.height, 1),
            mainRect.w / Math.max(gl.canvas.width, 1),
            mainRect.h / Math.max(gl.canvas.height, 1)
          ];

          // Copy only the main screen into a local texture. From here on, screen shaders
          // render inside the main-screen framebuffer, not the whole border canvas.
          twgl.resizeFramebufferInfo(gl, screenShaderBuffer[0], stageBufferAttachments, mainW, mainH);
          twgl.resizeFramebufferInfo(gl, screenShaderBuffer[1], stageBufferAttachments, mainW, mainH);
          gl.clearColor(...renderer._backgroundColor4f);
          resetPostProcessState();
          twgl.bindFramebufferInfo(gl, screenShaderBuffer[0]);
          gl.viewport(0, 0, mainW, mainH);
          gl.clear(gl.COLOR_BUFFER_BIT);
          renderTextureCopy(stageBuffer[0].attachments[0], screenShaderBuffer[0], sourceRect, { x: 0, y: 0, w: mainW, h: mainH });

          let lastIndex = 0;
          for (let ii = 0; ii < shaderCount; ++ii) {
            currentShader = renderShadersList[ii];
            if (!penPlus.programs[currentShader]) {
              parentExtension.resetBuffer();
              renderer.dirty = true;
              return;
            }

            const inputIndex = ii % 2;
            const outputIndex = (ii + 1) % 2;
            resetPostProcessState();
            twgl.bindFramebufferInfo(gl, screenShaderBuffer[outputIndex]);
            gl.viewport(0, 0, mainW, mainH);
            gl.clearColor(...renderer._backgroundColor4f);
            gl.clear(gl.COLOR_BUFFER_BIT);

            const programInfoToUse = getBorderLocalScreenProgram(currentShader) || penPlus.programs[currentShader].info;
            gl.useProgram(programInfoToUse.program);
            twgl.setBuffersAndAttributes(
              gl,
              programInfoToUse,
              reRenderInfo
            );

            const instanceKey = multiRender ? `stage-${ii}` : 'stage-0';
            const uniformsToUse = { ...(uniformOverrides[instanceKey] || penPlus.programs[currentShader].uniformDat) };
            uniformsToUse.u_skin = screenShaderBuffer[inputIndex].attachments[0];
            uniformsToUse.u_skinSize = [
              mainW,
              mainH,
            ];
            uniformsToUse.u_position = [0, 0];
            uniformsToUse.u_direction = 0;
            uniformsToUse.u_rotationAdjusted = [0, 0];
            uniformsToUse.u_res = [
              mainW,
              mainH,
            ];
            uniformsToUse.u_timer = runtime.ioDevices.clock.projectTimer();
            uniformsToUse.u_transform = [
              1,1,0,0,
              0,1,0,0,
              0,0,0,0,
              0,0,0,0
            ];
            resetPostProcessState();
            twgl.setUniforms(programInfoToUse, uniformsToUse);
            twgl.drawBufferInfo(gl, reRenderInfo);
            resetPostProcessState();
            lastIndex = outputIndex;
          }

          // Compose: original full scene first, then the shadered main-screen texture
          // exactly into the main screen rectangle. Border pass will blur/copy from this.
          twgl.resizeFramebufferInfo(
            gl,
            stageBuffer[1],
            stageBufferAttachments,
            Scratch.Cast.toNumber(gl.canvas.width),
            Scratch.Cast.toNumber(gl.canvas.height)
          );
          resetPostProcessState();
          twgl.bindFramebufferInfo(gl, stageBuffer[1]);
          gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
          gl.clearColor(...renderer._backgroundColor4f);
          gl.clear(gl.COLOR_BUFFER_BIT);
          renderTextureCopy(stageBuffer[0].attachments[0], stageBuffer[1], [0, 0, 1, 1], null);
          renderTextureCopy(screenShaderBuffer[lastIndex].attachments[0], stageBuffer[1], [0, 0, 1, 1], mainRect);

          drawShaderProtectedSprites(stageBuffer[1]);

          finalTextureForBorder = stageBuffer[1].attachments[0];
          requestShaderAutoRender();
        } else {
          // Original full-canvas Shaded path when border is off.
          let lastIndex = 0;
          for (let ii = 0; ii < shaderCount; ++ii) {
            currentShader = renderShadersList[ii];
            if (!penPlus.programs[currentShader]) {
              parentExtension.resetBuffer();
              renderer.dirty = true;
              return;
            }

            const inputIndex = ii % 2;
            const outputIndex = (ii + 1) % 2;

            twgl.resizeFramebufferInfo(
              gl,
              currentFrameBuffer[outputIndex],
              stageBufferAttachments,
              Scratch.Cast.toNumber(gl.canvas.width),
              Scratch.Cast.toNumber(gl.canvas.height)
            );
            resetPostProcessState();
            twgl.bindFramebufferInfo(gl, currentFrameBuffer[outputIndex]);

            resetPostProcessState();
            gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
            gl.clearColor(...renderer._backgroundColor4f);
            gl.clear(gl.COLOR_BUFFER_BIT);

            gl.useProgram(penPlus.programs[currentShader].info.program);
            twgl.setBuffersAndAttributes(
              gl,
              penPlus.programs[currentShader].info,
              reRenderInfo
            );

            const instanceKey = multiRender ? `stage-${ii}` : 'stage-0';
            const uniformsToUse = { ...(uniformOverrides[instanceKey] || penPlus.programs[currentShader].uniformDat) };
            uniformsToUse.u_skin = currentFrameBuffer[inputIndex].attachments[0];
            uniformsToUse.u_skinSize = [
              runtime.stageWidth,
              runtime.stageHeight,
            ];
            uniformsToUse.u_position = [0, 0];
            uniformsToUse.u_direction = 0;
            uniformsToUse.u_rotationAdjusted = [0, 0];
            uniformsToUse.u_res = [
              gl.canvas.width,
              gl.canvas.height,
            ];
            uniformsToUse.u_timer = runtime.ioDevices.clock.projectTimer();
            uniformsToUse.u_transform = [
              1,1,0,0,
              0,1,0,0,
              0,0,0,0,
              0,0,0,0
            ];
            resetPostProcessState();
            twgl.setUniforms(penPlus.programs[currentShader].info, uniformsToUse);
            twgl.drawBufferInfo(gl, reRenderInfo);
            resetPostProcessState();
            lastIndex = outputIndex;
          }

          drawShaderProtectedSprites(currentFrameBuffer[lastIndex]);
          finalTextureForBorder = currentFrameBuffer[lastIndex].attachments[0];
          if (!needsScreenEffective) {
            resetPostProcessState();
            const copyProgram = getShaded2CopyProgram();
            twgl.bindFramebufferInfo(gl, null);
            gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
            gl.useProgram(copyProgram.program);
            twgl.setBuffersAndAttributes(gl, copyProgram, getReRenderInfoDirect());
            twgl.setUniforms(copyProgram, {
              u_skin: finalTextureForBorder,
              u_sourceRect: [0, 0, 1, 1]
            });
            twgl.drawBufferInfo(gl, getReRenderInfoDirect());
          }
          requestShaderAutoRender();
        }
      }

      if (needsScreenEffective && !ftScreenEffectiveIncludeBorder) {
        if (needsBuiltinPost) {
          finalTextureForBorder = applyScreenEffectiveToMainScreen(finalTextureForBorder);
        } else {
          twgl.resizeFramebufferInfo(gl, stageBuffer[1], stageBufferAttachments, gl.canvas.width, gl.canvas.height);
          applyScreenEffectiveToFullCanvas(finalTextureForBorder, null);
        }
        requestShaderAutoRender();
      }

      if (needsBuiltinPost) {
        if (needsScreenEffective && ftScreenEffectiveIncludeBorder) {
          twgl.resizeFramebufferInfo(gl, stageBuffer[1], stageBufferAttachments, gl.canvas.width, gl.canvas.height);
          renderStableBorderBlur(finalTextureForBorder, stageBuffer[1]);
          applyScreenEffectiveToFullCanvas(stageBuffer[1].attachments[0], null, false);
        } else {
          renderStableBorderBlur(finalTextureForBorder, null);
        }
        requestShaderAutoRender();
      } else if (needsScreenEffective && ftScreenEffectiveIncludeBorder) {
        applyScreenEffectiveToFullCanvas(finalTextureForBorder, null);
        requestShaderAutoRender();
      }

      if (shouldBeDirty) {
        requestShaderAutoRender();
      }

      if (needsScreenEffective && hasEffectiveProtectedSprites()) {
        drawEffectiveProtectedSprites(null);
      }


      // This keeps animated sprite shaders alive without following TurboWarp's 250 FPS setting.
      if (hasActiveSpriteShaders()) {
        requestShaderAutoRender();
      }

    }
    
    saveThingExists = false;
    addSaveListeners() {
      if (this.saveThingExists) return;
      if (penPlus) {
        console.log("Shaded : Adding Save Listener")
        this.saveThingExists = true;
        penPlus.addEventListener("shaderSaved", (event) => {
          compileShaderForSprite(event.name);
        });
      }
    }
    autoReRender = true;
    constructor() {
      parentExtension = this;
      renderer.draw = this.customDrawFunction;
      renderer._drawThese = this.advDrawThese;
      ftUpdateCamera();
      ftUpdateCameraBG(ftCameraBG);
      //Doing this for the modified version of clipping and blending.
      this.stageBuffer = stageBuffer;
      runtime.ext_obviousalexc_shaded = this;
      
      // Stop/green flag reset should remove active shaders/effects, like Post AIO behavior.
      vm.runtime.on("PROJECT_STOP_ALL", () => parentExtension.clearAllShadersAndBorder());
      vm.runtime.on("RUNTIME_DISPOSED", () => parentExtension.clearAllShadersAndBorder());
      vm.runtime.on("PROJECT_LOADED", () => parentExtension.clearAllShadersAndBorder());
      
      vm.runtime.on("EXTENSION_ADDED", () => {
        let penPlusExtension = Scratch.vm.runtime.ext_obviousalexc_penPlus;
        if (penPlusExtension && penPlus !== penPlusExtension) {
          console.log("Shaded : Pen+ detected! Starting to transform some addon to pen+ api.");
          penPlusExtension.shaders = penPlus.shaders;
          penPlusExtension.programs = penPlus.programs;
          penPlusExtension.events = penPlus.events;
          penPlus = penPlusExtension;
        }
        if (renderer.draw !== parentExtension.customDrawFunction) {
          setTimeout(() => {
            console.log("Shaded : Updating draw function.")
            oldDraw = renderer.draw;
            renderer.draw = parentExtension.customDrawFunction;
          },500)
        }
        if (renderer._drawThese !== parentExtension.advDrawThese) {
          setTimeout(() => {
            console.log("Shaded : Updating drawThese function.")
            oldDrawThese = renderer._drawThese;
            renderer._drawThese = parentExtension.advDrawThese;
          },500)
        }
      });
      vm.runtime.on("targetWasRemoved", (clone) => {
        const cloneID = clone.drawableID;
        // Call clearSpriteShader to ensure all resources are released
        parentExtension.clearSpriteShader({}, { target: clone });
      });
      vm.runtime.on("PROJECT_LOADED", () => penPlus._setupExtensionStorage());
      penPlus._setupExtensionStorage();
      Scratch.vm.runtime.on("EXTENSION_ADDED", () => this.addSaveListeners());
      window.addEventListener("message", (event) => {
        const data = event.data;
        if (!data || typeof data !== "object") return;
        const editorWindow = penPlus && penPlus.IFrame && penPlus.IFrame.contentWindow;
        if (editorWindow && event.source && event.source !== editorWindow) return;
        let eventType = data.type;
        if (!eventType) return;
        switch (eventType) {
          case "EXTENSION_REQUEST":
            penPlus.IFrame.contentWindow.postMessage(
              {
                type: "ADD_EXTENSION",
                URL: "https://pen-group.github.io/extensions/extensions/ShadedStamps/shaderEditorExtension.js"
              },
              //Target URL
              penPlus.IFrame.src
            );
            break;
          case "EDITOR_CLOSE":
            penPlus.IFrame.closeIframe();
            penPlus.dispatchEvent("editorClosed");
            break;
          case "DATA_SEND":
            penPlus.openShaderManager("save");
            penPlus.savingData = {
              projectData: data.projectData,
              fragShader: data.fragShader,
              vertShader: data.vertShader,
            };
            break;
          case "DATA_REQUEST":
            penPlus.openShaderManager("load");
            break;
          default:
            break;
        }
      });
    }
    addDefaultShaders() {
      if (!penPlus) return;

      const defaultPPSShaders = [
        {
          name: "rgb + bloom",
          pps: {"blockDat": {}, "dynamicDat": {"dynamic_variables": [], "dynamic_myblocks": []}, "glsl": "#version 300 es\n// Undertale Fangame Tools 1.0 default shader: rgb + bloom\n// Type: Screen shader\n// What it does:\n// - splits the red/green/blue channels for a glitch/RGB offset effect\n// - adds a bloom/glow layer over bright parts of the screen\n//\n// How to use:\n// 1. Click \"Add default shaders\".\n// 2. Run: use [rgb + bloom] on the screen.\n// 3. Change uniforms while the project runs.\n//\n// Useful uniforms:\n// - bloom: glow amount. 0 = no bloom, 1 = full bloom.\n// - seperation: horizontal RGB split amount.\n// - seperation_y: vertical red-channel offset.\n\nout highp vec4 fragColor;\n\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\nvarying highp float v_depth;\n\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\nuniform highp vec2 u_res;\nuniform highp sampler2D u_skin;\n\nuniform highp float seperation;\nuniform highp float seperation_y;\n\nuniform highp float bloom;\n\nhighp float log10(highp float a) { return log(a)/log(10.0); }\nhighp float eulernum(highp float a) { return 2.718 * a; }\nhighp vec4 pcg4d(highp vec4 v) {\n    v = v * 1664525.0 + 1013904223.0;\n    v.x += v.y*v.w; v.y += v.z*v.x; v.z += v.x*v.y; v.w += v.y*v.z;\n    v.x += v.z*v.w; v.y += v.y*v.x; v.z += v.x*v.w; v.w += v.y*v.x;\n    return vec4(v);\n}\nhighp vec4 daveRandomRange(highp float lowR, highp float highR) {\n    lowp float r = (gl_FragCoord.x * 50.25313532) + (gl_FragCoord.y * 21.5453) + u_timer;\n    highp float randomizer = r*r/u_timer/5398932.234523;\n    return clamp(vec4(\n        fract(sin(mod(randomizer*(91.3458), 1440.0)) * 47453.5453),\n        fract(sin(mod(randomizer*(80.3458), 1440.0)) * 48456.5453),\n        fract(sin(mod(randomizer*(95.3458), 1440.0)) * 42457.5453),\n        fract(sin(mod(randomizer*(85.3458), 1440.0)) * 47553.5453)\n    ), lowR, highR);\n}\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n    highp float huePrime = mod(hue,360.0);\n    highp float c = (value/100.0) * (saturation/100.0);\n    highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n    highp float m = (value/100.0) - c;\n    highp float r = 0.0, g = 0.0, b = 0.0;\n    if (huePrime < 60.0)      { r = c; g = x; b = 0.0; }\n    else if (huePrime < 120.0){ r = x; g = c; b = 0.0; }\n    else if (huePrime < 180.0){ r = 0.0; g = c; b = x; }\n    else if (huePrime < 240.0){ r = 0.0; g = x; b = c; }\n    else if (huePrime < 300.0){ r = x; g = 0.0; b = c; }\n    else                      { r = c; g = 0.0; b = x; }\n    r += m; g += m; b += m;\n    return vec4(r, g, b, a);\n}\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n        (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n        (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n        invec4.zw\n    );\n}\n\nhighp vec4 blend(in highp vec2 Coord, in sampler2D Tex, in highp float MipBias)\n{\n    highp vec2 TexelSize = MipBias / u_res.xy;\n    highp vec4 Color = texture(Tex, Coord);\n    for (highp float i = 1.; i <= 6.; i += 1.)\n    {\n        highp float inv = 1. / i;\n        Color += texture(Tex, Coord + vec2(TexelSize.x, TexelSize.y) * inv);\n        Color += texture(Tex, Coord + vec2(-TexelSize.x, TexelSize.y) * inv);\n        Color += texture(Tex, Coord + vec2(TexelSize.x, -TexelSize.y) * inv);\n        Color += texture(Tex, Coord + vec2(-TexelSize.x, -TexelSize.y) * inv);\n    }\n    return Color / 24.0;\n}\n\nvoid fragment() {\n    highp vec2 coord = v_texCoord;\n    highp float r = texture(u_skin, coord - vec2(seperation, seperation_y)).x;\n    highp float g = texture(u_skin, coord).y;\n    highp float b = texture(u_skin, coord + vec2(seperation, 0.0)).z;\n    highp vec4 splitColor = vec4(r, g, b, 1.0);\n\n    highp float Threshold = 0.05;\n    highp float Intensity = 1.0;\n\n    highp vec4 highlight = clamp(blend(coord, u_skin, 4.0) - Threshold, 0.0, 1.0) * 1.0 / (1.0 - Threshold);\n\n    fragColor = mix(splitColor, 1.0 - (1.0 - splitColor) * (1.0 - highlight * Intensity), bloom);\n}\n\nvoid vertex() {\n    gl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\n    v_color = a_color;\n    v_texCoord = a_texCoord;\n}", "isText": true, "savedVarState": {"seperation_y": "", "seperation": "", "bloom": "0"}}
        },
        {
          name: "screen offset",
          pps: {"blockDat": {}, "dynamicDat": {"dynamic_variables": [], "dynamic_myblocks": []}, "glsl": "// Undertale Fangame Tools 1.0 default shader: screen offset\n// Type: Screen shader\n// What it does:\n// - shifts/distorts the rendered screen\n// - can protect a rectangular clipped area so the effect does not apply there\n//\n// How to use:\n// 1. Click \"Add default shaders\".\n// 2. Run: use [screen offset] on the screen.\n// 3. Change uniforms while the project runs.\n//\n// Useful uniforms:\n// - screen_x / screen_y: center point of the offset effect.\n// - screen_multiply: strength/zoom of the offset effect.\n// - clip_x / clip_y / clip_width / clip_height: rectangle where the effect is masked out.\n\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\n\nvarying highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\nuniform highp float screen_x;\nuniform highp float screen_y;\nuniform highp float screen_multiply;\n\nuniform sampler2D u_skin;\n\nuniform mediump vec2 u_res;\n\nuniform highp float clip_x;\nuniform highp float clip_y;\nuniform highp float clip_width;\nuniform highp float clip_height;\n\nhighp float onOff(highp float a, highp float b, highp float c)\n{\n\treturn step(c, sin(u_timer + a*cos(u_timer*b)));\n}\n\nhighp float ramp(highp float y, highp float start, highp float end)\n{\n\thighp float inside = step(start,y) - step(end,y);\n\thighp float fact = (y-start)/(end-start)*inside;\n\treturn (1.-fact) * inside;\n\n}\n\nhighp float stripes(highp vec2 uv)\n{\n\treturn ramp(mod(uv.y*4. + u_timer/2.+sin(u_timer + sin(u_timer*0.63)),1.),0.5,0.6);\n}\n\nhighp vec3 getVideo(highp vec2 uv)\n{\n\thighp vec2 look = uv;\n\thighp float window = 0./(0.+20.*(look.y-mod(u_timer/4.,1.))*(look.y-mod(u_timer/4.,1.)));\n\tlook.x = mod(look.x, 1.);\n\tlook.y = mod(look.y, 1.);\n\thighp vec3 video = vec3(texture2D(u_skin,look));\n\treturn video;\n}\n\nhighp vec2 screenDistort(highp vec2 uv)\n{\n\tuv -= vec2(screen_x,screen_y);\n\tuv = uv*1.2*(screen_multiply/1.2);\n\tuv += vec2(.5,.5);\n\treturn uv;\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n\nvoid fragment()\n{\n\thighp vec2 frag = gl_FragCoord.xy;\n\thighp vec2 uv = frag / u_res.xy;\n\thighp vec2 uv_normal = uv;\n\n\thighp float inside_clip =\n\t\tstep(clip_x, uv_normal.x) *\n\t\tstep(clip_y, uv_normal.y) *\n\t\t(1. - step(clip_x + clip_width, uv_normal.x)) *\n\t\t(1. - step(clip_y + clip_height, uv_normal.y));\n\n\thighp vec3 base_video = getVideo(uv_normal);\n\n\tuv = screenDistort(uv);\n\thighp vec3 video = getVideo(uv);\n\thighp float vigAmt = 0.+.0*sin(u_timer + 5.*cos(u_timer*5.));\n\thighp float vignette = (1.-vigAmt*(uv.y-.5)*(uv.y-.5))*(1.-vigAmt*(uv.x-.5)*(uv.x-.5));\n\n\tvideo *= vignette;\n\n\tgl_FragColor = vec4(mix(video, base_video, inside_clip),1.0);\n}\n\nvoid vertex() {\ngl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * u_transform[0][1],0.001,1);\nv_color = a_color;\nv_texCoord = a_texCoord;\n}", "isText": true, "savedVarState": {"clip_x": "0.1", "clip_y": "0.3", "clip_width": "0.3", "clip_height": "0.3", "screen_multiply": "0"}}
        },
        {
          name: "bg smoke",
          pps: {"blockDat": {}, "dynamicDat": {"dynamic_variables": [], "dynamic_myblocks": []}, "glsl": "#version 300 es\n// Undertale Fangame Tools 1.0 default shader: bg smoke\n// Type: Sprite shader / background shader\n// What it does:\n// - creates an animated smoke/noise background\n// - works best on a large sprite behind the game\n//\n// How to use:\n// 1. Click \"Add default shaders\".\n// 2. Run: compile [bg smoke] for sprite use.\n// 3. Put a large sprite behind everything.\n// 4. On that sprite, run: use [bg smoke] on myself.\n//\n// Useful tip:\n// - This shader does not need extra uniforms. It animates with project time.\n\nout highp vec4 fragColor;\n\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\nvarying highp float v_depth;\n\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\nuniform highp sampler2D u_skin;\nuniform mediump vec2 u_res;\n\nhighp float log10(highp float a) {\n  return log(a) / log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 pcg4d(highp vec4 v)\n{\n    v = v * 1664525.0 + 1013904223.0;\n    v.x += v.y * v.w;\n    v.y += v.z * v.x;\n    v.z += v.x * v.y;\n    v.w += v.y * v.z;\n    v.x += v.z * v.w;\n    v.y += v.y * v.x;\n    v.z += v.x * v.w;\n    v.w += v.y * v.x;\n    return vec4(v);\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n    highp float huePrime = mod(hue, 360.0);\n    highp float c = (value / 100.0) * (saturation / 100.0);\n    highp float x = c * (1.0 - abs(mod(huePrime / 60.0, 2.0) - 1.0));\n    highp float m = (value / 100.0) - c;\n    highp float r = 0.0;\n    highp float g = 0.0;\n    highp float b = 0.0;\n\n    if (huePrime >= 0.0 && huePrime < 60.0) {\n        r = c;\n        g = x;\n        b = 0.0;\n    } else if (huePrime >= 60.0 && huePrime < 120.0) {\n        r = x;\n        g = c;\n        b = 0.0;\n    } else if (huePrime >= 120.0 && huePrime < 180.0) {\n        r = 0.0;\n        g = c;\n        b = x;\n    } else if (huePrime >= 180.0 && huePrime < 240.0) {\n        r = 0.0;\n        g = x;\n        b = c;\n    } else if (huePrime >= 240.0 && huePrime < 300.0) {\n        r = x;\n        g = 0.0;\n        b = c;\n    } else if (huePrime >= 300.0 && huePrime < 360.0) {\n        r = c;\n        g = 0.0;\n        b = x;\n    }\n    r += m;\n    g += m;\n    b += m;\n    return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n        (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n        (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n        invec4.zw\n    );\n}\n\n#define TIME (u_timer * 5.0)\n\nhighp vec2 hash22(highp vec2 x)\n{\n    return fract(sin(x * mat2(43.37862, 24.58974, 32.37621, 53.32761)) * 4534.3897);\n}\n\nhighp float hash12(highp vec2 x)\n{\n    return fract(sin(dot(x, vec2(43.37861, 34.58761))) * 342.538772);\n}\n\nhighp vec2 getCellPoint(highp vec2 cell)\n{\n    highp float time = TIME * (hash12(cell + 0.123) - 0.5) * 0.5;\n    highp float c = cos(time), s = sin(time);\n    highp vec2 hash = (hash22(cell) - 0.5) * mat2(c, s, -s, c) + 0.5;\n    return hash + cell;\n}\n\nhighp float getCellValue(highp vec2 cell)\n{\n    return hash12(cell);\n}\n\nhighp float makeSmooth(highp float x)\n{\n    highp float mouseX = (v_texCoord.x / u_res.x); // use v_texCoord.x as mouse.x analog\n    if (mouseX == 0.0) mouseX = 1.0 - (cos(u_timer * 0.5) * 0.5 + 0.5);\n    return mix(x * x * (3.0 - 2.0 * x), sqrt(x), mouseX);\n}\n\nhighp float modifiedVoronoiNoise12(highp vec2 uv)\n{\n    highp vec2 rootCell = floor(uv);\n    highp float value = 0.0;\n\n    for (highp float x = -1.0; x <= 1.0; x++)\n    {\n        for (highp float y = -1.0; y <= 1.0; y++)\n        {\n            highp vec2 cell = rootCell + vec2(x, y);\n            highp vec2 cellPoint = getCellPoint(cell);\n            highp float cellValue = getCellValue(cell);\n            highp float cellDist = distance(uv, cellPoint);\n            value += makeSmooth(clamp(1.0 - cellDist, 0.0, 1.0)) * cellValue;\n        }\n    }\n    return value * 0.5;\n}\n\nhighp float layeredNoise12(highp vec2 x)\n{\n    highp float sum = 0.0;\n    highp float maxValue = 0.0;\n\n    for (highp float i = 1.0; i <= 2.0; i *= 2.0)\n    {\n        highp float noise = modifiedVoronoiNoise12(x * i) / i;\n        sum += noise;\n        maxValue += 1.0 / i;\n    }\n\n    return sum / maxValue;\n}\n\nvoid fragment(){\n    highp vec2 uv = (v_texCoord.xy - vec2(0.5)) * vec2(u_res.x / max(u_res.y, 1.0), 1.0);\n    highp vec2 stretchedUV = v_texCoord.xy - vec2(0.5);\n    highp float vignette = smoothstep(0.55, 0.0, length(stretchedUV));\n    uv.y -= TIME * 0.05;\n    uv *= 6.0;\n\n    highp vec3 navy = vec3(0.1, 0.1, 0.4);\n    highp vec3 red  = vec3(0.9, 0.1, 0.2);\n    highp vec3 violet = vec3(0.6, 0.2, 0.7);\n\n    highp float t = sin(TIME * 0.1 + uv.y * 0.2) * 0.5 + 0.5;\n    highp float t2 = sin(TIME * 0.1 + 0.6 + uv.y * 0.2) * 0.5 + 0.5;\n\n    highp vec3 col = mix(navy, red, t);\n    col = mix(col, violet, t * t);\n\n    highp vec3 col2 = mix(navy, red, t2);\n    col2 = mix(col2, violet, t2 * t2);\n\n    uv += layeredNoise12(uv);\n\n    highp float noise = layeredNoise12(uv);\n    noise *= vignette;\n    highp vec3 finalColor = mix(col, col2 * 0.2, 1.0 - noise * 2.0);\n    finalColor = smoothstep(-0.14, 1.1, finalColor);\n\n    fragColor = vec4(finalColor, 1.0);\n}//Vertex Shader\nvoid vertex() {\n  gl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\n  v_color = a_color;\n  v_texCoord = a_texCoord;\n}", "isText": true, "savedVarState": {}}
        }
      ];

      const added = [];
      const skipped = [];
      const failed = [];

      for (const shaderData of defaultPPSShaders) {
        try {
          if (penPlus.shaders && penPlus.shaders[shaderData.name]) {
            skipped.push(shaderData.name);
            continue;
          }

          // Use the exact same importer path as adding a .pps manually.
          // The only difference is that the bundled PPS object is stringified here.
          this.importShaderFromPPS({
            name: shaderData.name,
            file: JSON.stringify(shaderData.pps)
          });

          if (penPlus.shaders && penPlus.shaders[shaderData.name]) {
            added.push(shaderData.name);
          } else {
            failed.push(shaderData.name);
          }
        } catch (e) {
          failed.push(shaderData.name);
          console.warn("Failed to add default PPS shader:", shaderData.name, e);
        }
      }

      renderer.dirty = true;
      alert(
        (added.length ? `Added default shaders:\n- ${added.join("\n- ")}` : "No new default shaders were added.") +
        (skipped.length ? `\n\nAlready existed:\n- ${skipped.join("\n- ")}` : "") +
        (failed.length ? `\n\nFailed:\n- ${failed.join("\n- ")}` : "")
      );
    }

    openShaderTutorial() {
      const t = (id, fallback) => Scratch.translate({ id, default: fallback });

      const overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.left = "0";
      overlay.style.top = "0";
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.background = "rgba(0,0,0,0.68)";
      overlay.style.zIndex = "100000";
      overlay.style.display = "flex";
      overlay.style.alignItems = "center";
      overlay.style.justifyContent = "center";
      overlay.style.boxSizing = "border-box";
      overlay.style.padding = "20px";
      overlay.style.fontFamily = "Inter, Arial, sans-serif";

      const modal = document.createElement("div");
      modal.style.width = "min(900px, calc(100vw - 40px))";
      modal.style.maxWidth = "calc(100vw - 40px)";
      modal.style.height = "min(820px, calc(100vh - 40px))";
      modal.style.maxHeight = "calc(100vh - 40px)";
      modal.style.overflow = "hidden";
      modal.style.background = "linear-gradient(180deg, #1b1230 0%, #111111 100%)";
      modal.style.color = "#f7f1ff";
      modal.style.border = "2px solid rgba(180,130,255,0.42)";
      modal.style.borderRadius = "16px";
      modal.style.boxShadow = "0 22px 80px rgba(0,0,0,0.65)";
      modal.style.display = "flex";
      modal.style.flexDirection = "column";

      const header = document.createElement("div");
      header.style.flex = "0 0 auto";
      header.style.display = "flex";
      header.style.alignItems = "center";
      header.style.justifyContent = "space-between";
      header.style.gap = "14px";
      header.style.padding = "22px 26px";
      header.style.borderBottom = "1px solid rgba(255,255,255,0.14)";
      header.style.background = "rgba(139,92,246,0.16)";

      const titleWrap = document.createElement("div");
      titleWrap.style.minWidth = "0";

      const title = document.createElement("h1");
      title.textContent = t("tutorialTitle", "Undertale Fangame Tools 1.0 — Tutorial");
      title.style.margin = "0";
      title.style.fontSize = "clamp(23px, 3vw, 36px)";
      title.style.lineHeight = "1.1";

      const subtitle = document.createElement("p");
      subtitle.textContent = t("tutorialSubtitle", "A clean guide for shaders, border blur and useful workflow.");
      subtitle.style.margin = "8px 0 0";
      subtitle.style.opacity = "0.82";
      subtitle.style.fontSize = "14px";

      const close = document.createElement("button");
      close.textContent = t("close", "Close");
      close.style.cursor = "pointer";
      close.style.border = "0";
      close.style.borderRadius = "10px";
      close.style.padding = "9px 15px";
      close.style.background = "#8B5CF6";
      close.style.color = "white";
      close.style.fontWeight = "bold";
      close.style.flex = "0 0 auto";

      const body = document.createElement("div");
      body.style.flex = "1 1 auto";
      body.style.overflowY = "auto";
      body.style.padding = "26px 34px 34px";
      body.style.lineHeight = "1.58";
      body.style.boxSizing = "border-box";
      body.style.fontSize = "15px";

      const style = document.createElement("style");
      style.textContent = `
        .ft-doc { max-width: 780px; margin: 0 auto; }
        .ft-doc h2 { margin: 30px 0 10px; font-size: 24px; color: #d9c7ff; }
        .ft-doc h2:first-child { margin-top: 0; }
        .ft-doc h3 { margin: 18px 0 8px; font-size: 18px; color: #c9adff; }
        .ft-doc p { margin: 9px 0; opacity: .94; }
        .ft-doc ul, .ft-doc ol { margin: 9px 0 16px 24px; padding: 0; }
        .ft-doc li { margin: 6px 0; }
        .ft-doc .note { border-left: 4px solid #8B5CF6; padding: 10px 14px; margin: 16px 0; background: rgba(139,92,246,.13); border-radius: 0 10px 10px 0; }
        .ft-doc .code { background: rgba(0,0,0,.38); border: 1px solid rgba(255,255,255,.09); border-radius: 7px; padding: 1px 6px; font-family: monospace; white-space: nowrap; }
        .ft-doc .shader-name { color: #e5d7ff; font-weight: 700; }
        .ft-doc hr { border: 0; border-top: 1px solid rgba(255,255,255,.13); margin: 28px 0; }
      `;

      body.innerHTML = `
        <article class="ft-doc">
          <h2>${t("tutorialStart", "1. Start")}</h2>
          <p>${t("tutorialStartText", "Undertale Fangame Tools is built for fangame battle screens: screen shaders, sprite shaders, camera controls, clipping, border blur, extra effects and attack helpers.")}</p>
          <p>${t("tutorialStartText2", "Common workflow: add or import a shader, choose where it renders, then control its uniforms or extension settings while the project runs.")}</p>

          <hr>

          <h2>${t("tutorialScreen", "2. Screen shaders")}</h2>
          <p>${t("tutorialScreenText", "Screen shaders affect the final stage image. Use")} <span class="code">${t("tutorialScreenBlock", "use [shader] on the screen")}</span>.</p>
          <p>${t("tutorialScreenText2", "They are best for full-screen effects such as RGB split, bloom, screen shake, distortion, flashes, battle transitions and camera-like post-processing.")}</p>
          <p>${t("tutorialScreenStackingText", "With multi render enabled, screen shaders are applied in order. Enable duplicate screen shaders only when you intentionally want the same shader pass more than once.")}</p>

          <h3>${t("tutorialDefaultScreen", "Default screen shaders")}</h3>
          <p><span class="shader-name">RGB + Bloom</span> — ${t("tutorialRGBBloom", "adds RGB channel offset and brightness-based bloom. Use bloom for glow strength, seperation for horizontal split and seperation_y for vertical split.")}</p>
          <p><span class="shader-name">Screen Offset</span> — ${t("tutorialScreenOffset", "moves/distorts the rendered screen. screen_x and screen_y control the center, screen_multiply controls strength, and clip_x / clip_y / clip_width / clip_height define the area that should stay normal.")}</p>

          <hr>

          <h2>${t("tutorialSprite", "3. Sprite shaders")}</h2>
          <p>${t("tutorialSpriteText", "Sprite shaders affect only one sprite or clone. First use")} <span class="code">${t("tutorialSpriteCompileBlock", "compile [shader] for sprite use")}</span>, ${t("tutorialSpriteThen", "then use")} <span class="code">${t("tutorialSpriteUseBlock", "use [shader] on myself")}</span>.</p>
          <p>${t("tutorialSpriteText2", "They are useful for animated backgrounds, special attacks, glowing enemies, magic effects, UI layers and custom sprite visuals.")}</p>
          <p><span class="shader-name">BG Smoke</span> — ${t("tutorialBGSmoke", "a default sprite shader for animated smoke and background atmosphere. Put it on a large sprite behind the battle and adjust its uniforms for speed, scale and movement.")}</p>

          <hr>

          <h2>${t("tutorialCamera", "4. Camera")}</h2>
          <p>${t("tutorialCameraText", "Camera X/Y moves the world, camera zoom scales it, and camera direction rotates it. Direction 90 is the normal Scratch view.")}</p>
          <p>${t("tutorialCameraRotationText", "Camera rotation method chooses how rotation is handled. Camera rotation uses the normal renderer projection. Canvas cut rotation renders a normal camera view first, then applies the cut as a separate safe pass.")}</p>
          <p>${t("tutorialCameraIgnoreText", "ignore camera lets a sprite or clone ignore camera x, y, zoom, direction or all camera movement. Use it for UI, menus, health bars or fixed foreground pieces.")}</p>

          <hr>

          <h2>${t("tutorialAttacks", "5. Attacks / Box Offset")}</h2>
          <p>${t("tutorialAttacksText", "import box stores the battle box position and direction. Box Offset go to places a sprite using local coordinates inside that box.")}</p>
          <p>${t("tutorialAttacksText2", "Example: if x is 50, the block value stays 50, but the real sprite position changes when the box rotates. This keeps attacks attached to the box as if the box was its own screen.")}</p>

          <hr>

          <h2>${t("tutorialBorder", "6. Border blur")}</h2>
          <p>${t("tutorialBorderText", "Built-in border blur draws a clean main screen with a blurred outside area. Stage size controls the main screen proportions. Separator width, opacity and color control the line around the main game screen.")}</p>
          <p>${t("tutorialBorderOrderText", "Render order: stage and sprites are drawn first, screen shaders run after that, protected sprites stay above screen shaders, and the border is drawn at the end.")}</p>

          <hr>

          <h2>${t("tutorialEffects", "7. Effects")}</h2>
          <p>${t("tutorialEffectsText", "The Effects category adds sprite effects and screen effects such as saturation, posterize, contrast, chromatic aberration, sepia, RGB amount, blur, waves, jumble, skew, flip, whirl and fisheye. Screen effects render through a stable buffer so the output should keep the same orientation as the stage.")}</p>
          <p>${t("tutorialEffectsText2", "When apply scratch effects is on, sprite shaders also receive Scratch/effects values like color, brightness, ghost and the extra color effects.")}</p>
          <p>${t("tutorialEffectsCenterText", "Stretch also respects the costume editor gray center point. Values use Scratch-style pixel units, so 50 means about 50 pixels, not 0.5.")}</p>
          <p>${t("tutorialStretchText", "Stretch changes sprite width and height separately. 100 means normal size, 200 is double, 50 is half.")}</p>

          <hr>

          <h2>${t("tutorialSettings", "8. Settings")}</h2>
          <p><span class="shader-name">auto re-render</span> — ${t("tutorialSettingAutoRender", "keeps the shader pipeline refreshing when uniforms/settings change. It does not automatically track sprite movement inside a shader; use loops or update uniforms for moving shader effects.")}</p>
          <p><span class="shader-name">compatibility mode</span> — ${t("tutorialSettingCompatibility", "uses the older render path for projects that need it.")}</p>
          <p><span class="shader-name">multi render</span> — ${t("tutorialSettingMultiRender", "allows multiple screen shader passes to stack.")}</p>
          <p><span class="shader-name">allow duplicate screen shaders</span> — ${t("tutorialSettingDuplicates", "allows the same screen shader to be added more than once.")}</p>
          <p><span class="shader-name">multi sprite shaders</span> — ${t("tutorialSettingMultiSprite", "stores multiple sprite shader requests. The newest shader is the visible active pass on the fast sprite path.")}</p>
          <p><span class="shader-name">performance mode</span> — ${t("tutorialSettingPerformance", "reduces heavier behavior where possible. Use it when testing on weaker devices.")}</p>
          <p><span class="shader-name">apply scratch effects</span> — ${t("tutorialSettingScratchEffects", "lets sprite shaders receive Scratch/effects values. Color, brightness and ghost are applied to the final color; common u_skin/v_texCoord shaders also receive whirl, fisheye, pixelate and mosaic.")}</p>

          <hr>

          <h2>${t("tutorialUniforms", "9. Uniforms")}</h2>
          <p>${t("tutorialUniformsText", "Uniforms are live shader settings. Names must match the shader code exactly. Use number, vector, texture and array blocks depending on what the shader expects.")}</p>

          <h2>${t("tutorialPerformance", "10. Performance")}</h2>
          <p>${t("tutorialPerformanceText", "Full-screen shaders are usually heavier than sprite shaders. Use the FPS limit, avoid unnecessary duplicate passes, and use sprite shaders when only one object needs the effect.")}</p>
        </article>
      `;

      titleWrap.appendChild(title);
      titleWrap.appendChild(subtitle);
      header.appendChild(titleWrap);
      header.appendChild(close);
      modal.appendChild(header);
      modal.appendChild(body);
      overlay.appendChild(modal);
      document.head.appendChild(style);

      const cleanup = () => {
        if (style.parentNode) style.parentNode.removeChild(style);
        if (overlay.parentNode) document.body.removeChild(overlay);
      };

      overlay.onclick = (e) => {
        if (e.target === overlay) cleanup();
      };
      close.onclick = cleanup;
      document.body.appendChild(overlay);
    }

    getInfo() {
      return {
        blocks: [
          {
            blockType:Scratch.BlockType.BUTTON,
            text: Scratch.translate({ id: 'usefulExtensions', default: "Useful Extensions"}),
            func: "openSite",
          },
          {
            blockType:Scratch.BlockType.BUTTON,
            text: Scratch.translate({ id: 'openShaderEditor', default: "Shader editor"}),
            func: "openShaderEditor",
          },
          {
            blockType:Scratch.BlockType.BUTTON,
            text: Scratch.translate({ id: 'addDefaultShaders', default: "Add default shaders"}),
            func: "addDefaultShaders",
          },
          {
            blockType:Scratch.BlockType.BUTTON,
            text: Scratch.translate({ id: 'openShaderTutorial', default: "Tutorial"}),
            func: "openShaderTutorial",
          },
          {
            blockType:Scratch.BlockType.BUTTON,
            text: Scratch.translate({ id: 'openAboutMenu', default: "About Extension"}),
            func: "openAboutMenu",
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'basic', default: "Basic"}),
          },
          {
            opcode: "setStageShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStageShader', default: "use [shader] on the screen"}),
            hideFromPalette: true,
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStage",
              },
            },
          },
          {
            opcode: "setStageShaderAlt",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStageShaderAlt', default: "use [shader] on the screen"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          {
            opcode: "setStageShaderAtLayer",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStageShaderAtLayer', default: "use [shader] on the screen at layer [layer]"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              layer: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 1,
              },
            },
          },
          {
            opcode: "setSpriteShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setSpriteShader', default: "use [shader] on myself"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          {
            opcode: "setSpriteShaderProtection",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setSpriteShaderProtection', default: "turn shader protection [state] on myself"}),
            arguments: {
              state: {
                type: Scratch.ArgumentType.STRING,
                menu: "autorender",
                defaultValue: "on",
              },
            },
          },
          {
            opcode: "setExtraShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setExtraShader', default: "use [shader] on the extension [target]"}),
            arguments: {
              target: {
                type: Scratch.ArgumentType.STRING,
                menu: "extraTargets",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          "---",
          {
            opcode: "clearShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'clearShader', default: "clear shader on the screen"}),
          },
          {
            opcode: "clearSpriteShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'clearSpriteShader', default: "clear shader on myself"}),
          },
          "---",
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'camera', default: "Camera"}),
          },
          {
            opcode: "setCameraX",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraX', default: "set camera x to [x]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "setCameraY",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraY', default: "set camera y to [y]"}),
            arguments: {
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "setCameraDirection",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraDirection', default: "set camera direction to [dir]"}),
            arguments: {
              dir: {
                type: Scratch.ArgumentType.ANGLE,
                defaultValue: 90,
              },
            },
          },
          {
            opcode: "setCameraZoom",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraZoom', default: "set camera zoom to [zoom] %"}),
            arguments: {
              zoom: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
          {
            opcode: "setCameraRotationMethod",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraRotationMethod', default: "set camera rotation method to [method]"}),
            arguments: {
              method: {
                type: Scratch.ArgumentType.STRING,
                menu: "cameraRotationMethod",
              },
            },
          },
          {
            opcode: "setCameraBackgroundColor",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setCameraBackgroundColor', default: "set camera background color to [color]"}),
            arguments: {
              color: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: "#000000",
              },
            },
          },
          {
            opcode: "ignoreCamera",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'ignoreCamera', default: "ignore camera [part]"}),
            arguments: {
              part: {
                type: Scratch.ArgumentType.STRING,
                menu: "cameraIgnorePart",
              },
            },
          },
          {
            opcode: "stageToWorldX",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'stageToWorldX', default: "stage to world x [x]"}),
            disableMonitor: true,
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "stageToWorldY",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'stageToWorldY', default: "stage to world y [y]"}),
            disableMonitor: true,
            arguments: {
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "getCameraX",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getCameraX', default: "camera x"}),
          },
          {
            opcode: "getCameraY",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getCameraY', default: "camera y"}),
          },
          {
            opcode: "getCameraDirection",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getCameraDirection', default: "camera direction"}),
          },
          {
            opcode: "getCameraZoom",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getCameraZoom', default: "camera zoom"}),
          },
          "---",
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'effects', default: "Effects"}),
          },
          {
            opcode: "effectiveChangeNumber",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'effectiveChangeNumber', default: "change [variable] effect by [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveEffects",
                defaultValue: "u_color",
              },
              value: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 25,
              },
            },
          },
          {
            opcode: "effectiveSetNumber",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'effectiveSetNumber', default: "set [variable] effect to [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveEffects",
                defaultValue: "u_color",
              },
              value: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "effectiveSetOption",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'effectiveSetOption', default: "set [variable] effect to [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveOptions",
                defaultValue: "u_oldColor",
              },
              value: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveBoolean",
                defaultValue: "true",
              },
            },
          },
          {
            opcode: "effectiveClear",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'effectiveClear', default: "clear graphic effects"}),
          },
          "---",
          {
            opcode: "screenEffectiveSetNumber",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'screenEffectiveSetNumber', default: "set screen [variable] effect to [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveEffects",
                defaultValue: "u_color",
              },
              value: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "screenEffectiveChangeNumber",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'screenEffectiveChangeNumber', default: "change screen [variable] effect by [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveEffects",
                defaultValue: "u_color",
              },
              value: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 25,
              },
            },
          },
          {
            opcode: "screenEffectiveSetOption",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'screenEffectiveSetOption', default: "set screen [variable] option to [value]"}),
            arguments: {
              variable: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveOptions",
                defaultValue: "u_oldColor",
              },
              value: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveBoolean",
                defaultValue: "true",
              },
            },
          },
          {
            opcode: "screenEffectiveIncludeBorder",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'screenEffectiveIncludeBorder', default: "set screen effects affect border [state]"}),
            arguments: {
              state: {
                type: Scratch.ArgumentType.STRING,
                menu: "effectiveBoolean",
                defaultValue: "false",
              },
            },
          },
          {
            opcode: "screenEffectiveClear",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'screenEffectiveClear', default: "clear screen graphic effects"}),
          },
          {
            opcode: "setEffectCenter",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setEffectCenter', default: "set effects center offset x:[x] y:[y]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "getEffectCenterX",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getEffectCenterX', default: "effects center x"}),
            disableMonitor: true,
          },
          {
            opcode: "getEffectCenterY",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getEffectCenterY', default: "effects center y"}),
            disableMonitor: true,
          },
          "---",
          {
            opcode: "setStretch",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStretch', default: "set stretch to x:[x] y:[y]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
          {
            opcode: "changeStretch",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'changeStretch', default: "change stretch by x:[dx] y:[dy]"}),
            arguments: {
              dx: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              dy: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "setStretchX",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStretchX', default: "set stretch x to [x]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
          {
            opcode: "setStretchY",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStretchY', default: "set stretch y to [y]"}),
            arguments: {
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 100,
              },
            },
          },
          {
            opcode: "changeStretchX",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'changeStretchX', default: "change stretch x by [dx]"}),
            arguments: {
              dx: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10,
              },
            },
          },
          {
            opcode: "changeStretchY",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'changeStretchY', default: "change stretch y by [dy]"}),
            arguments: {
              dy: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 10,
              },
            },
          },
          {
            opcode: "getStretchX",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getStretchX', default: "x stretch"}),
            disableMonitor: true,
          },
          {
            opcode: "getStretchY",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getStretchY', default: "y stretch"}),
            disableMonitor: true,
          },
          {
            opcode: "setStretchSlices",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setStretchSlices', default: "set stretch slices left:[left] right:[right] top:[top] bottom:[bottom]"}),
            arguments: {
              left: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              right: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              top: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              bottom: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
            },
          },
          {
            opcode: "clearStretchSlices",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'clearStretchSlices', default: "clear stretch slices"}),
          },
          {
            opcode: "setEffectiveProtection",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setEffectiveProtection', default: "turn effective protection [state] on myself"}),
            arguments: {
              state: {
                type: Scratch.ArgumentType.STRING,
                menu: "autorender",
                defaultValue: "on",
              },
            },
          },
          "---",
          {
            blockType: Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'attacks', default: "Attacks"}),
          },
          {
            opcode: "importBox",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'importBox', default: "import box x:[x] y:[y] dir:[dir]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              dir: {
                type: Scratch.ArgumentType.ANGLE,
                defaultValue: 90,
              },
            },
          },
          {
            opcode: "boxOffsetGoTo",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'boxOffsetGoTo', default: "Box Offset go to x:[x] y:[y] dir:[d]"}),
            arguments: {
              x: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              y: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 0,
              },
              d: {
                type: Scratch.ArgumentType.ANGLE,
                defaultValue: 90,
              },
            },
          },
          {
            opcode: "getBoxX",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getBoxX', default: "box x"}),
            disableMonitor: true,
          },
          {
            opcode: "getBoxY",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getBoxY', default: "box y"}),
            disableMonitor: true,
          },
          {
            opcode: "getBoxDirection",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getBoxDirection', default: "box direction"}),
            disableMonitor: true,
          },
          "---",
          {
            blockType: Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'boxClippingHelp', default: "box clipping help"}),
          },
          {
            opcode: "setHelperStretch",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setHelperClipShape', default: "set helper clip to shape of myself"}),
          },
          {
            opcode: "useBoxClipOnMyself",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'useBoxClipOnMyself', default: "use clip from box on myself left:[left] right:[right] up:[up] down:[down]"}),
            arguments: {
              left: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              right: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              up: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              down: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          "---",
          { opcode: "setRectClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setRectClipbox', default: "set rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]"}), arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, w: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, h: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setIRectClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setIRectClipbox', default: "set inverse rect clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]"}), arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, w: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, h: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setOvalClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setOvalClipbox', default: "set oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]"}), arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, w: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, h: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setIOvalClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setIOvalClipbox', default: "set inverse oval clipping x:[x] y:[y] w:[w] h:[h] dir:[dir]"}), arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, w: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, h: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setTriangleClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setTriangleClipbox', default: "set triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]"}), arguments: { x1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, x2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, x3: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, y3: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setITriangleClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setITriangleClipbox', default: "set inverse triangle clipping x1:[x1] y1:[y1] x2:[x2] y2:[y2] x3:[x3] y3:[y3] dir:[dir]"}), arguments: { x1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y1: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, x2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y2: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, x3: { type: Scratch.ArgumentType.NUMBER, defaultValue: 100 }, y3: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, dir: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "getRectClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getRectClipbox', default: "rect clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "roProps" } } },
          { opcode: "getIRectClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getIRectClipbox', default: "inverse rect clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "roProps" } } },
          { opcode: "getOvalClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getOvalClipbox', default: "oval clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "roProps" } } },
          { opcode: "getIOvalClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getIOvalClipbox', default: "inverse oval clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "roProps" } } },
          { opcode: "getTriangleClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getTriangleClipbox', default: "triangle clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "triangleProps" } } },
          { opcode: "getITriangleClipbox", blockType: Scratch.BlockType.REPORTER, text: Scratch.translate({ id: 'getITriangleClipbox', default: "inverse triangle clipping [prop]"}), disableMonitor: true, arguments: { prop: { type: Scratch.ArgumentType.STRING, menu: "triangleProps" } } },
          { opcode: "clearClipbox", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'clearClipbox', default: "clear clipping on myself"}) },
          "---",
          { opcode: "setStableBorderBlur", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStableBorderBlur', default: "set built-in border blur [state]"}), arguments: { state: { type: Scratch.ArgumentType.STRING, menu: "autorender", defaultValue: "on" } } },
          { opcode: "setStageSize", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStageSize', default: "set stage size width:[width] height:[height]"}), arguments: { width: { type: Scratch.ArgumentType.NUMBER, defaultValue: 960 }, height: { type: Scratch.ArgumentType.NUMBER, defaultValue: 540 } } },
          { opcode: "setStableBorderBlurSettings", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStableBorderBlurSettings', default: "border blur darken:[darken] blur:[blur] direction:[direction]"}), arguments: { darken: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }, blur: { type: Scratch.ArgumentType.NUMBER, defaultValue: 3 }, direction: { type: Scratch.ArgumentType.NUMBER, defaultValue: 90 } } },
          { opcode: "setStableBorderBlurOldControls", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStableBorderBlurOldControls', default: "border blur controls main offset x:[x] y:[y] blur offset x:[bx] y:[by] scale x:[sx] y:[sy]"}), arguments: { x: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, y: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, bx: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, by: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 }, sx: { type: Scratch.ArgumentType.NUMBER, defaultValue: 428 }, sy: { type: Scratch.ArgumentType.NUMBER, defaultValue: 571 } } },
          { opcode: "setStableBorderBlurDistance", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStableBorderBlurDistance', default: "border blur sample distance from center:[distance]"}), arguments: { distance: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 } } },
          { opcode: "setStableBorderBlurBorder", blockType: Scratch.BlockType.COMMAND, text: Scratch.translate({ id: 'setStableBorderBlurBorder', default: "border blur separator width:[width] opacity:[opacity] color:[color]"}), arguments: { width: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, opacity: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 }, color: { type: Scratch.ArgumentType.COLOR, defaultValue: "#ffffff" } } },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'manage', default: "Manage"}),
          },
          {
            blockType: Scratch.BlockType.REPORTER,
            opcode: "getAllShaders",
            text: Scratch.translate({ id: 'getAllShaders', default: "shaders in project"}),
          },
          {
            blockType: Scratch.BlockType.REPORTER,
            opcode: "getUsingStageShaders",
            text: Scratch.translate({ id: 'getUsingStageShaders', default: "shaders on the screen in use"}),
          },
          {
            blockType: Scratch.BlockType.REPORTER,
            opcode: "getUsingSpriteShaders",
            text: Scratch.translate({ id: 'getUsingSpriteShaders', default: "shaders on myself in use"}),
          },
          "---",
          {
            opcode: "importNewShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'importNewShader', default: "import new shader: name:[name] vertex:[vert] fragment:[frag]"}),
            arguments: {
              name: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "shader name",
              },
              vert: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "vertex shader",
              },
              frag: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "fragment shader",
              }
            },
          },
          {
            opcode: "importShaderFromPPS",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'importShaderFromPPS', default: "import shader from .pps file: name:[name] file:[file]"}),
            arguments: {
              name: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "shader name",
              },
              file: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: ".pps file",
              }
            },
          },
          {
            opcode: "deleteShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'deleteShader', default: "delete [shader]"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "shader name",
              }
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'configuration', default: "Configuration"}),
          },
          {
            disableMonitor: true,
            opcode: "supportsWEBGL_TWO",
            blockType: Scratch.BlockType.BOOLEAN,
            text: Scratch.translate({ id: 'supportsWEBGL_TWO', default: "supports GLSL 3.0?"}),
          },
          {
            opcode: "defaultShader",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'defaultShader', default: "default glsl version [ver] [type] shader"}),
            disableMonitor: true,
            arguments: {
              ver: {
                type: Scratch.ArgumentType.STRING,
                menu: "ver",
              },
              type: {
                type: Scratch.ArgumentType.STRING,
                menu: "type",
              }
            },
          },
          {
            opcode: "getShaderSourceCode",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getShaderSourceCode', default: "get source code of [type] shader for [shader]"}),
            disableMonitor: true,
            arguments: {
              type: {
                type: Scratch.ArgumentType.STRING,
                menu: "type",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          {
            opcode: "getDescrepency",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getDescrepency', default: "scale multiplier of the [dimension]"}),
            disableMonitor: true,
            arguments: {
              dimension: {
                type: Scratch.ArgumentType.STRING,
                menu: "dimensions",
              }
            },
          },
          {
            opcode: "getCostumeTexture",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getCostumeTexture', default: "texture from costume [name]"}),
            disableMonitor: true,
            arguments: {
              name: {
                type: Scratch.ArgumentType.STRING,
                menu: "costumeMenu",
              },
            },
          },
          {
            opcode: "getTextTexture",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getTextTexture', default: "texture from text [text] font [font] color [color]"}),
            disableMonitor: true,
            hideFromPalette: true,
            arguments: {
              text: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "text",
              },
              font: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "italic bold 32px sans-serif",
              },
              color: {
                type: Scratch.ArgumentType.COLOR,
                defaultValue: "#66ccff",
              },
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'uniform', default: "Uniform"}),
          },
          {
            opcode: "setModificationTarget",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setModificationTarget', default: "set uniform modification target to item [num] of [shader]"}),
            disableMonitor: true,
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              num: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: "all",
              },
            },
          },
          "---",
          {
            opcode: "setTextureInShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setTextureInShader', default: "set texture [uniformName] in [shader] to [texture]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              texture: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "[object WebGLTexture]",
              },
            },
          },
          {
            opcode: "setNumberInShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setNumberInShader', default: "set number [uniformName] in [shader] to [number]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              number: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setVec2InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setVec2InShader', default: "set vector 2 [uniformName] in [shader] to [numberX] [numberY]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setVec3InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setVec3InShader', default: "set vector 3 [uniformName] in [shader] to [numberX] [numberY] [numberZ]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberZ: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setVec4InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setVec4InShader', default: "set vector 4 [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberZ: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberW: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setMatrixInShaderArray",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setMatrixInShaderArray', default: "set matrix [uniformName] in [shader] to [array]"}),
            arguments: {
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              array: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "[0,0,0,0]",
              },
            },
          },
          "---",
          {
            opcode: "setArrayNumberInShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setArrayNumberInShader', default: "set item [item] in number array [uniformName] in [shader] to [number]"}),
            arguments: {
              item: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              number: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setArrayVec2InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setArrayVec2InShader', default: "set item [item] in vector 2 array [uniformName] in [shader] to [numberX] [numberY]"}),
            arguments: {
              item: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setArrayVec3InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setArrayVec3InShader', default: "set item [item] in vector 3 array [uniformName] in [shader] to [numberX] [numberY] [numberZ]"}),
            arguments: {
              item: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberZ: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setArrayVec4InShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setArrayVec4InShader', default: "set item [item] in vector 4 array [uniformName] in [shader] to [numberX] [numberY] [numberZ] [numberW]"}),
            arguments: {
              item: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              numberX: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberY: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberZ: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
              numberW: { type: Scratch.ArgumentType.NUMBER, defaultValue: 0 },
            },
          },
          {
            opcode: "setArrayMatrixInShaderArray",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setArrayMatrixInShaderArray', default: "set item [item] in matrix array [uniformName] in [shader] to [array]"}),
            arguments: {
              item: { type: Scratch.ArgumentType.NUMBER, defaultValue: 1 },
              uniformName: {
                type: Scratch.ArgumentType.STRING,
                defaultValue: "Uniform",
              },
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
              array: { type: Scratch.ArgumentType.STRING, defaultValue: "[0,0,0,0]" },
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'compilation', default: "Compilation"}),
          },
          {
            opcode: "compileShaderForSprite",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'compileShaderForSprite', default: "compile [shader] for sprite use"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          {
            opcode: "shaderCompiledForSprites",
            blockType: Scratch.BlockType.BOOLEAN,
            text: Scratch.translate({ id: 'shaderCompiledForSprites', default: "is [shader] compiled for sprite use?"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'blending', default: "Blending"}),
          },
          {
            opcode: "setBlend",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setBlend', default: "use [blendMode] blending on myself"}),
            arguments: {
              blendMode: {
                type: Scratch.ArgumentType.STRING,
                menu: "blendMode",
              },
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'setting', default: "Setting"}),
          },
          {
            opcode: "setSetting",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setSetting', default: "turn [setting] [value]"}),
            arguments: {
              setting: {
                type: Scratch.ArgumentType.STRING,
                menu: "settings",
              },
              value: {
                type: Scratch.ArgumentType.STRING,
                menu: "autorender",
              }
            },
          },
          {
            blockType:Scratch.BlockType.LABEL,
            text: Scratch.translate({ id: 'notRecommended', default: "Not Recommended"}),
          },
          {
            opcode: "setShaderFPSLimit",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setShaderFPSLimit', default: "set shader auto-render FPS limit to [fps]"}),
            arguments: {
              fps: {
                type: Scratch.ArgumentType.NUMBER,
                defaultValue: 60,
              },
            },
          },
          {
            opcode: "getShaderFPSLimit",
            blockType: Scratch.BlockType.REPORTER,
            text: Scratch.translate({ id: 'getShaderFPSLimit', default: "shader auto-render FPS limit"}),
            disableMonitor: true,
          },
          {
            opcode: "setSpriteSkinShader",
            blockType: Scratch.BlockType.COMMAND,
            text: Scratch.translate({ id: 'setSpriteSkinShader', default: "use [shader] on skin of myself"}),
            arguments: {
              shader: {
                type: Scratch.ArgumentType.STRING,
                menu: "shadersAndStageALT",
              },
            },
          },
        ],
        menus: {
          shaders: {
            items:"shaderMenu"
          },
          shadersAndStage: {
            items:"shaderMenuAndStage",
            acceptReporters: true
          },
          shadersAndStageALT: {
            items:"shaderMenuAndStage",
            acceptReporters: true
          },
          extraTargets: {
            items: [
              {
                text:Scratch.translate({ id: 'pen', default: "pen"}),
                value:"pen"
              },
              {
                text:Scratch.translate({ id: 'simple3D', default: "simple3D"}),
                value:"simple3D"
              },
              {
                text:Scratch.translate({ id: 'videoSensing', default: "video sensing"}),
                value:"videoSensing"
              }
            ]
          },
          dimensions: {
            items: [
              {
                text:Scratch.translate({ id: 'width', default: "width"}),
                value:"width"
              },
              {
                text:Scratch.translate({ id: 'height', default: "height"}),
                value:"height"
              }
            ],
          },
          effectiveEffects: {
            items: [
              { text: "color", value: "u_color" },
              { text: "saturation", value: "u_saturation" },
              { text: "brightness", value: "u_brightness" },
              { text: "posterization", value: "u_posterize" },
              { text: "contrast", value: "u_contrast" },
              { text: "chromatic aberration", value: "u_chromatic" },
              { text: "sepia", value: "u_sepia" },
              { text: "red amount", value: "u_red_e" },
              { text: "green amount", value: "u_green_e" },
              { text: "blue amount", value: "u_blue_e" },
              { text: "fisheye", value: "u_fisheye" },
              { text: "whirl", value: "u_whirl" },
              { text: "pixelate", value: "u_pixelate" },
              { text: "mosaic", value: "u_mosaic" },
              { text: "wave amplitude x", value: "u_waveAmpX" },
              { text: "wave amplitude y", value: "u_waveAmpY" },
              { text: "wave size x", value: "u_waveSizeX" },
              { text: "wave size y", value: "u_waveSizeY" },
              { text: "jumble x", value: "u_jumbleX" },
              { text: "jumble y", value: "u_jumbleY" },
              { text: "jumble seed", value: "u_jumbleSeed" },
              { text: "wave offset", value: "u_waveProgress" },
              { text: "ghost", value: "u_ghost" },
              { text: "blur", value: "u_blur" },
              { text: "unfocus", value: "u_unfocus" },
              { text: "skew x", value: "u_skewX" },
              { text: "skew y", value: "u_skewY" },
              { text: "flip x", value: "u_flipX" },
              { text: "flip y", value: "u_flipY" },
              { text: "flip depth", value: "u_flipZ" },
              { text: "effects center x", value: "u_effectCenterX" },
              { text: "effects center y", value: "u_effectCenterY" },
              { text: "stretch x", value: "u_stretchX" },
              { text: "stretch y", value: "u_stretchY" },
              { text: "liquify amount", value: "u_liquify" },
              { text: "liquify seed", value: "u_liquifySeed" },
              { text: "liquify scale", value: "u_liquifyScale" },
              { text: "outline", value: "u_outline" },
              { text: "outline size", value: "u_outlineSize" },
              { text: "outline color", value: "u_outlineColor" },
              { text: "outline brightness", value: "u_outlineBrightness" }
            ],
            acceptReporters: true
          },
          effectiveOptions: {
            items: [
              { text: "use old color functions", value: "u_oldColor" },
              { text: "repeat costumes", value: "u_repeat" },
              { text: "stretchy waves", value: "u_stretchyWaves" }
            ],
            acceptReporters: true
          },
          effectiveBoolean: {
            items: ["true", "false"],
            acceptReporters: true
          },
          cameraRotationMethod: {
            items: [
              {
                text: Scratch.translate({ id: 'cameraRotationNormal', default: "camera rotation"}),
                value: "camera rotation"
              },
              {
                text: Scratch.translate({ id: 'cameraRotationCut', default: "canvas cut rotation"}),
                value: "canvas cut rotation"
              }
            ],
          },
          cameraIgnorePart: {
            items: [
              {
                text: Scratch.translate({ id: 'cameraIgnoreNone', default: "none"}),
                value: "none"
              },
              {
                text: Scratch.translate({ id: 'cameraIgnoreAll', default: "all"}),
                value: "all"
              },
              {
                text: Scratch.translate({ id: 'cameraIgnoreX', default: "camera x"}),
                value: "camera x"
              },
              {
                text: Scratch.translate({ id: 'cameraIgnoreY', default: "camera y"}),
                value: "camera y"
              },
              {
                text: Scratch.translate({ id: 'cameraIgnoreDirection', default: "camera direction"}),
                value: "camera direction"
              },
              {
                text: Scratch.translate({ id: 'cameraIgnoreZoom', default: "camera zoom"}),
                value: "camera zoom"
              }
            ],
          },
          settings: {
            items: [
              {
                text:Scratch.translate({ id: 'autoReRender', default: "auto re-render"}),
                value:"auto re-render"
              },
              {
                text:Scratch.translate({ id: 'compatibilityMode', default: "compatibility mode"}),
                value:"compatibility mode"
              },
              {
                text:Scratch.translate({ id: 'multiRender', default: "multi render"}),
                value:"multi render"
              },
              {
                text:Scratch.translate({ id: 'allowDuplicateScreenShaders', default: "allow duplicate screen shaders"}),
                value:"allow duplicate screen shaders"
              },
              {
                text:Scratch.translate({ id: 'multiSpriteShaders', default: "multi sprite shaders"}),
                value:"multi sprite shaders"
              },
              {
                text:Scratch.translate({ id: 'performanceMode', default: "performance mode(beta)"}),
                value:"performance mode"
              },
              {
                text:Scratch.translate({ id: 'applyScratchEffects', default: "apply scratch effects"}),
                value:"apply scratch effects"
              },
            ],
          },
          autorender: {
            items: [
              {
                text:Scratch.translate({ id: 'on', default: "on"}),
                value:"on"
              },
              {
                text:Scratch.translate({ id: 'off', default: "off"}),
                value:"off"
              }
            ],
          },
          ver:{
            items:["1.0","3.0"],
          },
          type:{
            items: [
              {
                text:Scratch.translate({ id: 'vertex', default: "vertex"}),
                value:"vertex"
              },
              {
                text:Scratch.translate({ id: 'fragment', default: "fragment"}),
                value:"fragment"
              }
            ],
          },
          costumeMenu: { items: "costumeMenuFunction", acceptReporters: true },
          roProps: { acceptReporters: true, items: ["x", "y", "w", "h", "dir"] },
          triangleProps: { acceptReporters: true, items: ["x1", "y1", "x2", "y2", "x3", "y3", "dir"] },
          blendMode: {
            items: [
              {
                text:Scratch.translate({ id: '_default', default: "default"}),
                value:"default"
              },
    		  {
				text:Scratch.translate({ id: 'defaultBehind', default: "defaultBehind"}),
    			value:"defaultBehind"
    		  },
              {
                text:Scratch.translate({ id: 'additive', default: "additive"}),
                value:"additive"
              },
              {
                text:Scratch.translate({ id: 'subtractive', default: "subtractive"}),
                value:"subtractive"
              },
    		  {
				text:Scratch.translate({ id: 'subtractiveAlpha', default: "subtractiveAlpha"}),
    			value:"subtractiveAlpha"
    		  },
              {
                text:Scratch.translate({ id: 'multiply', default: "multiply"}),
                value:"multiply"
              },
              {
                text:Scratch.translate({ id: 'invert', default: "invert"}),
                value:"invert"
              },
    		  {
				text:Scratch.translate({ id: 'mask', default: "mask"}),
    			value:"mask"
    		  },
			  {
				text:Scratch.translate({ id: 'erase', default: "erase"}),
    			value:"erase"
    		  },
              {
                text:Scratch.translate({ id: 'disable', default: "disable"}),
                value:"disable"
              },
            ],
          },
        },
        docsURI: "https://pen-group.github.io/docs/?page=extensions%2Fshaded%2Fmain",
        blockIconURI: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Undertale.png",
        blockIconSize: 16,
        name: "Undertale Fangame Tools",
        id: "FangameTools",
        menuIconURI: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Undertale.png",
        color1: "#8B5CF6",
        color2: "#7C3AED",
        color3: "#5B21B6",
        iconURI: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Undertale.png",
      };
    }
    getDescrepency({ dimension }) {
      if (dimension == "width") {
        return gl.canvas.width / renderer._nativeSize[0];
      }
      return gl.canvas.height / renderer._nativeSize[1];
    }
    openSite() {
      window.open("https://sharkpools-extensions.vercel.app/");
    }
    async openShaderEditor() {
      if (penPlus) {
        penPlus._setupTheme();
        penPlus.openShaderEditor();
      }
    }
    openAboutMenu() {
      const t = (id, fallback) => Scratch.translate({ id, default: fallback });

      const overlay = document.createElement("div");
      overlay.style.position = "fixed";
      overlay.style.left = "0";
      overlay.style.top = "0";
      overlay.style.width = "100vw";
      overlay.style.height = "100vh";
      overlay.style.background = "rgba(0,0,0,0.68)";
      overlay.style.zIndex = "100000";
      overlay.style.display = "flex";
      overlay.style.alignItems = "center";
      overlay.style.justifyContent = "center";
      overlay.style.boxSizing = "border-box";
      overlay.style.padding = "20px";
      overlay.style.fontFamily = "Inter, Arial, sans-serif";

      const modal = document.createElement("div");
      modal.style.width = "min(700px, calc(100vw - 40px))";
      modal.style.maxHeight = "calc(100vh - 40px)";
      modal.style.overflow = "hidden";
      modal.style.background = "linear-gradient(180deg, #21143b 0%, #121018 100%)";
      modal.style.color = "#f7f1ff";
      modal.style.border = "2px solid rgba(190,150,255,0.45)";
      modal.style.borderRadius = "18px";
      modal.style.boxShadow = "0 24px 90px rgba(0,0,0,0.7)";
      modal.style.display = "flex";
      modal.style.flexDirection = "column";

      const header = document.createElement("div");
      header.style.padding = "22px 26px";
      header.style.borderBottom = "1px solid rgba(255,255,255,0.13)";
      header.style.background = "radial-gradient(circle at top left, rgba(167,139,250,.34), rgba(139,92,246,.10) 45%, transparent 70%)";
      header.style.display = "flex";
      header.style.justifyContent = "space-between";
      header.style.alignItems = "center";
      header.style.gap = "16px";

      const titleWrap = document.createElement("div");
      titleWrap.style.minWidth = "0";

      const title = document.createElement("h1");
      title.textContent = t("aboutTitle", "Undertale Fangame Tools v1.0 Beta");
      title.style.margin = "0";
      title.style.fontSize = "clamp(24px, 3vw, 34px)";
      title.style.lineHeight = "1.1";

      const subtitle = document.createElement("p");
      subtitle.textContent = "Shaders, camera, effects and Undertale fangame helpers.";
      subtitle.style.margin = "8px 0 0";
      subtitle.style.opacity = ".82";
      subtitle.style.fontSize = "14px";

      const close = document.createElement("button");
      close.textContent = t("close", "Close");
      close.style.cursor = "pointer";
      close.style.border = "0";
      close.style.borderRadius = "11px";
      close.style.padding = "10px 16px";
      close.style.background = "#8B5CF6";
      close.style.color = "white";
      close.style.fontWeight = "bold";
      close.style.flex = "0 0 auto";

      const body = document.createElement("div");
      body.style.overflowY = "auto";
      body.style.padding = "24px 30px 30px";
      body.style.lineHeight = "1.55";
      body.style.fontSize = "15px";

      const style = document.createElement("style");
      style.textContent = `
        .ft-about { max-width: 620px; margin: 0 auto; }
        .ft-about h2 { margin: 0 0 14px; font-size: 22px; color: #ddccff; }
        .ft-credit-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        .ft-credit-list li {
          padding: 7px 0;
          border-bottom: 1px solid rgba(255,255,255,.10);
        }
        .ft-credit-list li:last-child { border-bottom: 0; }
        .ft-credit-list strong { color: #eadfff; }
        .ft-about-note {
          margin-top: 18px;
          border-left: 4px solid #8B5CF6;
          background: rgba(139,92,246,.13);
          border-radius: 0 10px 10px 0;
          padding: 10px 14px;
          opacity: .94;
        }
      `;

      const credits = [
        ["Pen+ Group", "Original Shaded"],
        ["_DestrainJurY_", "Shaded Extra and All At Once block"],
        ["Xxy_", "PostAIO clipping"],
        ["lolminnion0", "original border shader and new blending options"],
        ["DT", "Camera V1 base"],
        ["ObviousAlexC", "Effective base"],
        ["GarboMuffin", "Stretch extension base"],
        ["tonbog", "help with testing and bugfixing"],
        ["block18c", "Fangame Tools Extension"]
      ];

      body.innerHTML = `
        <div class="ft-about">
          <h2>${t("aboutCredits", "Credits")}</h2>
          <ul class="ft-credit-list">
            ${credits.map(([name, desc]) => `
              <li><strong>${name}</strong> - ${desc}</li>
            `).join("")}
          </ul>
          <div class="ft-about-note">
            ${t("aboutThanks", "Thanks to everyone whose extensions, shaders and ideas helped create this tool.")}
          </div>
        </div>
      `;

      titleWrap.appendChild(title);
      titleWrap.appendChild(subtitle);
      header.appendChild(titleWrap);
      header.appendChild(close);
      modal.appendChild(header);
      modal.appendChild(body);
      overlay.appendChild(modal);
      document.head.appendChild(style);

      const cleanup = () => {
        if (style.parentNode) style.parentNode.removeChild(style);
        if (overlay.parentNode) document.body.removeChild(overlay);
      };

      overlay.onclick = (e) => {
        if (e.target === overlay) cleanup();
      };
      close.onclick = cleanup;
      document.body.appendChild(overlay);
    }

    compileShaderForSprite({ shader }) {
      compileShaderForSprite(shader);
    }
    shaderCompiledForSprites({ shader }) {
      if (penPlus) {
        if (recompiledShaders[shader]) return true;
      }
      return false;
    }
    shaderMenu() {
      if (penPlus) {
        return penPlus.shaderMenu();
      }
      return [];
    }
    shaderMenuAndStage() {
      if (penPlus) {
        let returnedShaders = [{value:"____PEN_PLUS__NO__SHADER____", text:"No Shader!"}];
        const penPShaders = Object.keys(penPlus.shaders);
        penPShaders.forEach(shader => {
          returnedShaders.push({value:shader,text:shader});
        });
        return returnedShaders;
      }
      return [{value:"____PEN_PLUS__NO__SHADER____", text:"No Shader!"}];
    }
    costumeMenuFunction() {
      if (!runtime) return ["no costumes?"];
      if (!runtime._editingTarget) return ["no costumes?"];
      if (!runtime._editingTarget.sprite) return ["no costumes?"];

      const myCostumes = runtime._editingTarget.sprite.costumes;

      let readCostumes = [];
      for (
        let curCostumeID = 0;
        curCostumeID < myCostumes.length;
        curCostumeID++
      ) {
        const currentCostume = myCostumes[curCostumeID].name;
        readCostumes.push(currentCostume);
      }

      return readCostumes;
    }
    clearAllShadersAndBorder() {
      clearShaderAutoRenderTimer();
      currentFrameBuffer = null;
      currentShader = null;
      renderShadersList = [];
      renderLayerShaders = [];
      globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
      stableBorderBlur.enabled = false;
      for (const drawableID of Object.keys(skins || {})) destroyManagedSkin(drawableID);
      Object.values(renderer._allDrawables || {}).forEach(clearDrawableShaderState);
      spriteShaders = {};
      renderSpriteShadersList = {};
      textures = {};
      bufferInfo = {};
      blendList = {};
      clearCachedTextTextures();
      const deletedPrograms = deleteProgramInfoMap(recompiledShaders);
      deleteProgramInfoMap(recompiledShadersBorderLocal, deletedPrograms);
      recompiledShaders = {};
      recompiledShadersBorderLocal = {};
      uniformOverrides = {};
      modificationTarget = null;
      shaderProtectedSprites = {};
      effectiveProtectedSprites = {};
      ftResetScreenEffectiveValues();
      ftScreenEffectiveIncludeBorder = false;
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    resetBuffer() {
      currentFrameBuffer = null;
      currentShader = null;
      renderShadersList = [];
      renderer.dirty = true;
    }
    effectiveSetNumber({ variable, value }, { target }) {
      const key = Scratch.Cast.toString(variable);
      const defaultEffect = ftEffectiveDefaultEffects[key];
      if (defaultEffect) {
        target.setEffect(defaultEffect, Scratch.Cast.toNumber(value));
      } else if (typeof ftEffectiveDefaultValues[key] === "boolean") {
        return;
      } else if (key === "u_stretchX" || key === "u_stretchY") {
        ftImplementStretchForTarget(target);
        if (key === "u_stretchX") target[FT_STRETCH_X] = Scratch.Cast.toNumber(value);
        else target[FT_STRETCH_Y] = Scratch.Cast.toNumber(value);
        ftForceStretchVisualUpdate(target);
      } else if (Object.prototype.hasOwnProperty.call(ftEffectiveDefaultValues, key)) {
        const drawable = renderer._allDrawables[target.drawableID];
        if (!drawable) return;
        ftEnsureEffectiveUniforms(drawable);
        drawable._uniforms[key] = Scratch.Cast.toNumber(value);
        if (runtime.runtimeOptions && runtime.runtimeOptions.miscLimits && ftEffectiveMaxRanges[key]) {
          drawable._uniforms[key] = Math.min(Math.max(drawable._uniforms[key], ftEffectiveMaxRanges[key][0]), ftEffectiveMaxRanges[key][1]);
        }
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    effectiveChangeNumber({ variable, value }, { target }) {
      const key = Scratch.Cast.toString(variable);
      const defaultEffect = ftEffectiveDefaultEffects[key];
      if (defaultEffect) {
        target.setEffect(defaultEffect, (target.effects[defaultEffect] || 0) + Scratch.Cast.toNumber(value));
      } else if (typeof ftEffectiveDefaultValues[key] === "boolean") {
        return;
      } else if (key === "u_stretchX" || key === "u_stretchY") {
        ftImplementStretchForTarget(target);
        if (key === "u_stretchX") target[FT_STRETCH_X] += Scratch.Cast.toNumber(value);
        else target[FT_STRETCH_Y] += Scratch.Cast.toNumber(value);
        ftForceStretchVisualUpdate(target);
      } else if (Object.prototype.hasOwnProperty.call(ftEffectiveDefaultValues, key)) {
        const drawable = renderer._allDrawables[target.drawableID];
        if (!drawable) return;
        ftEnsureEffectiveUniforms(drawable);
        drawable._uniforms[key] += Scratch.Cast.toNumber(value);
        if (runtime.runtimeOptions && runtime.runtimeOptions.miscLimits && ftEffectiveMaxRanges[key]) {
          drawable._uniforms[key] = Math.min(Math.max(drawable._uniforms[key], ftEffectiveMaxRanges[key][0]), ftEffectiveMaxRanges[key][1]);
        }
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    effectiveSetOption({ variable, value }, { target }) {
      const key = Scratch.Cast.toString(variable);
      if (typeof ftEffectiveDefaultValues[key] !== "boolean") return;
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      ftEnsureEffectiveUniforms(drawable);
      drawable._uniforms[key] = Scratch.Cast.toBoolean(value);
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    effectiveClear(args, { target }) {
      ftResetEffectiveEffects(target);
    }
    screenEffectiveSetNumber({ variable, value }) {
      const key = Scratch.Cast.toString(variable);
      const n = Scratch.Cast.toNumber(value);
      if (Object.prototype.hasOwnProperty.call(ftScreenEffectiveValues, key)) {
        ftScreenEffectiveValues[key] = n;
        if (runtime.runtimeOptions && runtime.runtimeOptions.miscLimits && ftEffectiveMaxRanges[key]) {
          ftScreenEffectiveValues[key] = Math.min(Math.max(ftScreenEffectiveValues[key], ftEffectiveMaxRanges[key][0]), ftEffectiveMaxRanges[key][1]);
        }
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    screenEffectiveChangeNumber({ variable, value }) {
      const key = Scratch.Cast.toString(variable);
      const n = Scratch.Cast.toNumber(value);
      if (Object.prototype.hasOwnProperty.call(ftScreenEffectiveValues, key)) {
        ftScreenEffectiveValues[key] += n;
        if (runtime.runtimeOptions && runtime.runtimeOptions.miscLimits && ftEffectiveMaxRanges[key]) {
          ftScreenEffectiveValues[key] = Math.min(Math.max(ftScreenEffectiveValues[key], ftEffectiveMaxRanges[key][0]), ftEffectiveMaxRanges[key][1]);
        }
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    screenEffectiveSetOption({ variable, value }) {
      const key = Scratch.Cast.toString(variable);
      if (typeof ftScreenEffectiveValues[key] !== "boolean") return;
      ftScreenEffectiveValues[key] = Scratch.Cast.toBoolean(value);
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    screenEffectiveIncludeBorder({ state }) {
      ftScreenEffectiveIncludeBorder = Scratch.Cast.toBoolean(state);
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    screenEffectiveClear() {
      ftResetScreenEffectiveValues();
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setEffectCenter({ x, y }, { target }) {
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      ftEnsureEffectiveUniforms(drawable);
      drawable._uniforms.u_effectCenterX = Scratch.Cast.toNumber(x);
      drawable._uniforms.u_effectCenterY = Scratch.Cast.toNumber(y);
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    getEffectCenterX(args, { target }) {
      const drawable = renderer._allDrawables[target.drawableID];
      ftEnsureEffectiveUniforms(drawable);
      return drawable._uniforms.u_effectCenterX;
    }
    getEffectCenterY(args, { target }) {
      const drawable = renderer._allDrawables[target.drawableID];
      ftEnsureEffectiveUniforms(drawable);
      return drawable._uniforms.u_effectCenterY;
    }
    setStretch({ x, y }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_X] = Scratch.Cast.toNumber(x);
      target[FT_STRETCH_Y] = Scratch.Cast.toNumber(y);
      ftForceStretchVisualUpdate(target);
    }
    changeStretch({ dx, dy }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_X] += Scratch.Cast.toNumber(dx);
      target[FT_STRETCH_Y] += Scratch.Cast.toNumber(dy);
      ftForceStretchVisualUpdate(target);
    }
    setStretchX({ x }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_X] = Scratch.Cast.toNumber(x);
      ftForceStretchVisualUpdate(target);
    }
    setStretchY({ y }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_Y] = Scratch.Cast.toNumber(y);
      ftForceStretchVisualUpdate(target);
    }
    changeStretchX({ dx }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_X] += Scratch.Cast.toNumber(dx);
      ftForceStretchVisualUpdate(target);
    }
    changeStretchY({ dy }, { target }) {
      ftImplementStretchForTarget(target);
      target[FT_STRETCH_Y] += Scratch.Cast.toNumber(dy);
      ftForceStretchVisualUpdate(target);
    }
    getStretchX(args, { target }) {
      ftImplementStretchForTarget(target);
      return target[FT_STRETCH_X] === undefined ? 100 : target[FT_STRETCH_X];
    }
    getStretchY(args, { target }) {
      ftImplementStretchForTarget(target);
      return target[FT_STRETCH_Y] === undefined ? 100 : target[FT_STRETCH_Y];
    }
    setStretchSlices({ left, right, top, bottom }, { target }) {
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      ftEnsureEffectiveUniforms(drawable);
      drawable._uniforms.u_sliceLeft = Math.max(0, Scratch.Cast.toNumber(left));
      drawable._uniforms.u_sliceRight = Math.max(0, Scratch.Cast.toNumber(right));
      drawable._uniforms.u_sliceTop = Math.max(0, Scratch.Cast.toNumber(top));
      drawable._uniforms.u_sliceBottom = Math.max(0, Scratch.Cast.toNumber(bottom));
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    clearStretchSlices(args, { target }) {
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      ftEnsureEffectiveUniforms(drawable);
      drawable._uniforms.u_sliceLeft = 0;
      drawable._uniforms.u_sliceRight = 0;
      drawable._uniforms.u_sliceTop = 0;
      drawable._uniforms.u_sliceBottom = 0;
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    importBox({ x, y, dir }) {
      ftBoxX = Scratch.Cast.toNumber(x);
      ftBoxY = Scratch.Cast.toNumber(y);
      ftBoxDirection = Scratch.Cast.toNumber(dir);
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    boxOffsetGoTo({ x, y, d }, util) {
      if (!util || !util.target) return;
      const p = ftBoxTransformPoint(x, y, d);
      if (util.target.setXY) util.target.setXY(p.x, p.y);
      else {
        util.target.x = p.x;
        util.target.y = p.y;
      }
      if (util.target.setDirection) util.target.setDirection(p.dir);
      else util.target.direction = p.dir;
      if (util.target.emitVisualChange) util.target.emitVisualChange();
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    getBoxX() {
      return ftBoxX;
    }
    getBoxY() {
      return ftBoxY;
    }
    getBoxDirection() {
      return ftBoxDirection;
    }

    setCameraX({ x }) {
      ftCameraX = Scratch.Cast.toNumber(x);
      ftUpdateCamera();
    }
    setCameraY({ y }) {
      ftCameraY = Scratch.Cast.toNumber(y);
      ftUpdateCamera();
    }
    setCameraDirection({ dir }) {
      ftCameraDirection = Scratch.Cast.toNumber(dir);
      ftUpdateCamera();
    }
    setCameraZoom({ zoom }) {
      ftCameraZoom = Math.max(0.0001, Scratch.Cast.toNumber(zoom));
      ftUpdateCamera();
    }
    setCameraRotationMethod({ method }) {
      const value = Scratch.Cast.toString(method);
      if (value === "canvas cut rotation") {
        ftCameraRotationMethod = value;
      } else {
        ftCameraRotationMethod = "camera rotation";
      }
      ftUpdateCamera();
    }
    setCameraBackgroundColor({ color }) {
      ftUpdateCameraBG(color);
    }
    ignoreCamera({ part }, util) {
      const drawableID = util && util.target ? util.target.drawableID : null;
      if (drawableID === null || drawableID === undefined) return;
      const value = Scratch.Cast.toString(part);
      if (value === "none") {
        delete ftCameraIgnoredDrawables[drawableID];
      } else {
        const current = ftCameraIgnoredDrawables[drawableID] || {};
        if (value === "all") current.all = true;
        if (value === "camera x") current.x = true;
        if (value === "camera y") current.y = true;
        if (value === "camera direction") current.direction = true;
        if (value === "camera zoom") current.zoom = true;
        ftCameraIgnoredDrawables[drawableID] = current;
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    stageToWorldX({ x }) {
      return ftStageToWorldX(x, 0);
    }
    stageToWorldY({ y }) {
      return ftStageToWorldY(y, 0);
    }
    getCameraX() {
      return ftCameraX;
    }
    getCameraY() {
      return ftCameraY;
    }
    getCameraDirection() {
      return ftCameraDirection;
    }
    getCameraZoom() {
      return ftCameraZoom;
    }
    setStageShaderAlt(args, util) {
      this.setStageShader(args, util);
    }
    setStageShaderAtLayer({ shader, layer }, util) {
      const layerNumber = Scratch.Cast.toNumber(layer);

      if (shader === "" || shader == "____PEN_PLUS__NO__SHADER____") {
        // Remove layer shaders. If a layer is provided, remove only that layer;
        // if the value cannot be used as a layer, clear all layer shaders.
        const numericLayer = Number.isFinite(layerNumber) ? Math.floor(layerNumber) : null;
        if (numericLayer === null) {
          renderLayerShaders = [];
        } else {
          renderLayerShaders = renderLayerShaders.filter(item => Math.floor(Scratch.Cast.toNumber(item.layer)) !== numericLayer);
        }
        globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
        if (renderLayerShaders.length === 0 && renderShadersList.length === 0) {
          if (currentFrameBuffer === stageBuffer) currentFrameBuffer = null;
          currentShader = null;
        }
        renderer.dirty = true;
        if (runtime.requestRedraw) runtime.requestRedraw();
        return;
      }

      if (!penPlus || !penPlus.shaders[shader] || !penPlus.programs[shader]) return;
      const entry = { shader, layer: layerNumber };
      if (multiRender) {
        if (allowDuplicateScreenShaders || !renderLayerShaders.some(item => item.shader === shader && item.layer === entry.layer)) {
          renderLayerShaders.push(entry);
        }
      } else {
        renderLayerShaders = [entry];
      }
      globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
      currentShader = shader;
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setStageShader({ shader }, util) {
      if (shader == "____PEN_PLUS__NO__SHADER____") {
        this.resetBuffer();
        return;
      }
      if (!penPlus || !penPlus.shaders[shader] || !penPlus.programs[shader]) {
        this.resetBuffer();
        return;
      }
      if (currentFrameBuffer != stageBuffer) {
        currentFrameBuffer = stageBuffer;
      }
      if (multiRender) {
        // Post AIO style: each call adds another pass instead of replacing the old one.
        // By default duplicates are blocked to avoid accidental spam; the setting can allow them.
        if (allowDuplicateScreenShaders || !renderShadersList.includes(shader)) renderShadersList.push(shader);
        currentShader = renderShadersList[renderShadersList.length - 1];
      } else {
        renderShadersList = [shader];
        currentShader = shader;
      }
      renderer.dirty = true;
    }
    setSpriteShaderProtection({ state }, util) {
      const drawableID = util.target.drawableID;
      if (!shaderProtectedSprites) shaderProtectedSprites = {};
      if (state === "on") {
        shaderProtectedSprites[drawableID] = true;
      } else {
        delete shaderProtectedSprites[drawableID];
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setEffectiveProtection({ state }, util) {
      const drawableID = util.target.drawableID;
      if (!effectiveProtectedSprites) effectiveProtectedSprites = {};
      if (state === "on") {
        effectiveProtectedSprites[drawableID] = true;
      } else {
        delete effectiveProtectedSprites[drawableID];
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setSpriteShader({ shader }, util) {
      const target = util.target;
      const drawable = renderer._allDrawables[target.drawableID];
      if (!drawable) return;
      // Do not use Shaded's spriteShaders/renderSpriteShadersList queue here.
      // Post AIO uses drawable.spriteShader, which is much lighter.
      delete spriteShaders[target.drawableID];
      delete renderSpriteShadersList[target.drawableID];
      delete textures[target.drawableID];
      delete bufferInfo[target.drawableID];
      if (shader === "" || shader == "____PEN_PLUS__NO__SHADER____" || !penPlus || !penPlus.shaders[shader]) {
        if (drawable.spriteShader) delete drawable.spriteShader;
        if (drawable.spriteShaders) delete drawable.spriteShaders;
        if (target.visible) {
          renderer.dirty = true;
          target.emitVisualChange();
          target.runtime.requestRedraw();
          target.runtime.requestTargetsUpdate(target);
        }
        return;
      }
      if (!recompiledShaders[shader]) compileShaderForSprite(shader);
      if (!recompiledShaders[shader]) return;
      if (multiSpriteShaders) {
        if (!Array.isArray(drawable.spriteShaders)) drawable.spriteShaders = [];
        drawable.spriteShaders.push(shader);
        drawable.spriteShader = drawable.spriteShaders[drawable.spriteShaders.length - 1];
      } else {
        delete drawable.spriteShaders;
        drawable.spriteShader = shader;
      }
      if (target.visible) {
        renderer.dirty = true;
        target.emitVisualChange();
        target.runtime.requestRedraw();
        target.runtime.requestTargetsUpdate(target);
      }
    }
    setShaderFPSLimit({ fps }) {
      const n = Math.floor(Scratch.Cast.toNumber(fps));
      shaderFPSLimit = Math.max(1, Math.min(1000, n || 60));
      clearShaderAutoRenderTimer();
      renderer.dirty = true;
    }
    getShaderFPSLimit() {
      return shaderFPSLimit;
    }
    setSpriteSkinShader({ shader }, util) {
      const drawableID = util.target.drawableID;
      const drawable = renderer._allDrawables[drawableID];
      if (!drawable) return;
      if (shader == "____PEN_PLUS__NO__SHADER____" || !penPlus || !penPlus.shaders[shader]) {
        this.clearSpriteShader({}, util);
        return;
      }
      if (!recompiledShaders[shader]) compileShaderForSprite(shader);
      if (!recompiledShaders[shader]) return;

      // Bake the shader into a private bitmap skin. The active sprite shader is only
      // temporary during extractDrawableScreenSpace; it must not remain on the drawable.
      destroyManagedSkin(drawableID);
      delete spriteShaders[drawableID];
      delete renderSpriteShadersList[drawableID];
      delete textures[drawableID];
      delete bufferInfo[drawableID];

      const previousShader = drawable.spriteShader;
      const previousShaderList = Array.isArray(drawable.spriteShaders) ? [...drawable.spriteShaders] : undefined;
      const drawableScale = Array.isArray(drawable.scale) ? [...drawable.scale] : drawable.scale;
      let bakedSkinID = null;
      try {
        delete drawable.spriteShaders;
        drawable.spriteShader = shader;
        renderer.dirty = true;
        drawable.updateScale([
          200 / gl.canvas.width * renderer._nativeSize[0],
          200 / gl.canvas.height * renderer._nativeSize[1]
        ]);
        const extracted = renderer.extractDrawableScreenSpace(drawableID);
        if (!extracted || !extracted.imageData) return;
        bakedSkinID = renderer.createBitmapSkin(extracted.imageData);
      } finally {
        drawable.updateScale(drawableScale);
        if (previousShaderList) drawable.spriteShaders = previousShaderList;
        else delete drawable.spriteShaders;
        if (previousShader) drawable.spriteShader = previousShader;
        else delete drawable.spriteShader;
      }

      if (bakedSkinID) {
        destroyManagedSkin(drawableID);
        skins[drawableID] = bakedSkinID;
        drawable.skin = renderer._allSkins[bakedSkinID];
        clearDrawableShaderState(drawable);
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setExtraShader({ target, shader }, util) {
      let DesiredID = -1;
      switch(target) {
        case "pen":
          if (!runtime.ext_pen) break;
          DesiredID = runtime.ext_pen._penDrawableId;
          break;
        case "videoSensing":
          if (!runtime.ext_videoSensing) break;
          DesiredID = runtime.ioDevices.video._drawable;
          break;
        case "simple3D":
          if (!runtime.ext_xeltallivSimple3Dapi) break;
          for (let drawableID in renderer._allDrawables) {
            if (renderer._allDrawables[drawableID].customDrawableName == "Simple3D Layer") {
              DesiredID = drawableID;
              break;
            }
          }
          break;
        /*case "stage":
          if (!runtime.getTargetForStage()) break;
          DesiredID = runtime.getTargetForStage().drawableID;
          break;*/
        default:
          break;
      }
      if (DesiredID == -1) return;
      const drawable = renderer._allDrawables[DesiredID];
      if (!drawable) return;
      delete spriteShaders[DesiredID];
      delete renderSpriteShadersList[DesiredID];
      delete textures[DesiredID];
      delete bufferInfo[DesiredID];
      if (shader == "____PEN_PLUS__NO__SHADER____" || !penPlus || !penPlus.shaders[shader]) {
        clearDrawableShaderState(drawable);
        renderer.dirty = true;
        if (runtime.requestRedraw) runtime.requestRedraw();
        return;
      }
      if (!recompiledShaders[shader]) compileShaderForSprite(shader);
      if (!recompiledShaders[shader]) return;
      if (multiSpriteShaders) {
        if (!Array.isArray(drawable.spriteShaders)) drawable.spriteShaders = [];
        drawable.spriteShaders.push(shader);
        drawable.spriteShader = drawable.spriteShaders[drawable.spriteShaders.length - 1];
      } else {
        delete drawable.spriteShaders;
        drawable.spriteShader = shader;
      }
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setHelperStretch(args, util) { const t = util.target; const d = renderer._allDrawables[t.drawableID]; if (!d) return; ftImplementStretchForTarget(t); ftHelperX = t.x || 0; ftHelperY = t.y || 0; const rd = t.direction; ftHelperDir = (rd === null || rd === undefined) ? 90 : ((rd % 360) + 360) % 360; ftHelperSkinW = d._skinScale ? d._skinScale[0] : 100; ftHelperSkinH = d._skinScale ? d._skinScale[1] : 100; }
    useBoxClipOnMyself({ left, right, up, down }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; const t = util.target; const l = Scratch.Cast.toNumber(left), r = Scratch.Cast.toNumber(right), u = Scratch.Cast.toNumber(up), dn = Scratch.Cast.toNumber(down); const hw = ftHelperSkinW / 2; const hh = ftHelperSkinH / 2; const nd = ((ftHelperDir % 360) + 360) % 360; d.rClipbox = { x: ftHelperX + (r - l) / 2, y: ftHelperY + (u - dn) / 2, w: hw + (l + r) / 2, h: hh + (u + dn) / 2, dir: nd - 180 }; d.rClip = true; ftPrerenderClipLeft = l; ftPrerenderClipRight = r; ftPrerenderClipUp = u; ftPrerenderClipDown = dn; ftPrerenderClipDrawableID = t.drawableID; ftPrerenderClipActive = true; markDrawableDirty(t); }
    setRectClipbox({ x, y, w, h, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.rClipbox = { x: Scratch.Cast.toNumber(x), y: Scratch.Cast.toNumber(y), w: Scratch.Cast.toNumber(w), h: Scratch.Cast.toNumber(h), dir: Scratch.Cast.toNumber(dir) }; d.rClip = true; markDrawableDirty(util.target); }
    setIRectClipbox({ x, y, w, h, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.irClipbox = { x: Scratch.Cast.toNumber(x), y: Scratch.Cast.toNumber(y), w: Scratch.Cast.toNumber(w), h: Scratch.Cast.toNumber(h), dir: Scratch.Cast.toNumber(dir) }; d.irClip = true; markDrawableDirty(util.target); }
    setOvalClipbox({ x, y, w, h, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.oClipbox = { x: Scratch.Cast.toNumber(x), y: Scratch.Cast.toNumber(y), w: Scratch.Cast.toNumber(w), h: Scratch.Cast.toNumber(h), dir: Scratch.Cast.toNumber(dir) }; d.oClip = true; markDrawableDirty(util.target); }
    setIOvalClipbox({ x, y, w, h, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.ioClipbox = { x: Scratch.Cast.toNumber(x), y: Scratch.Cast.toNumber(y), w: Scratch.Cast.toNumber(w), h: Scratch.Cast.toNumber(h), dir: Scratch.Cast.toNumber(dir) }; d.ioClip = true; markDrawableDirty(util.target); }
    setTriangleClipbox({ x1, y1, x2, y2, x3, y3, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.tClipbox = { x1: Scratch.Cast.toNumber(x1), y1: Scratch.Cast.toNumber(y1), x2: Scratch.Cast.toNumber(x2), y2: Scratch.Cast.toNumber(y2), x3: Scratch.Cast.toNumber(x3), y3: Scratch.Cast.toNumber(y3), dir: Scratch.Cast.toNumber(dir) }; d.tClip = true; markDrawableDirty(util.target); }
    setITriangleClipbox({ x1, y1, x2, y2, x3, y3, dir }, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.itClipbox = { x1: Scratch.Cast.toNumber(x1), y1: Scratch.Cast.toNumber(y1), x2: Scratch.Cast.toNumber(x2), y2: Scratch.Cast.toNumber(y2), x3: Scratch.Cast.toNumber(x3), y3: Scratch.Cast.toNumber(y3), dir: Scratch.Cast.toNumber(dir) }; d.itClip = true; markDrawableDirty(util.target); }
    getRectClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.rClipbox ? d.rClipbox[prop] ?? "" : ""; }
    getIRectClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.irClipbox ? d.irClipbox[prop] ?? "" : ""; }
    getOvalClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.oClipbox ? d.oClipbox[prop] ?? "" : ""; }
    getIOvalClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.ioClipbox ? d.ioClipbox[prop] ?? "" : ""; }
    getTriangleClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.tClipbox ? d.tClipbox[prop] ?? "" : ""; }
    getITriangleClipbox({ prop }, util) { const d = renderer._allDrawables[util.target.drawableID]; return d && d.itClipbox ? d.itClipbox[prop] ?? "" : ""; }
    clearClipbox({}, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.rClip = d.irClip = d.oClip = d.ioClip = d.tClip = d.itClip = false; if (ftPrerenderClipDrawableID === util.target.drawableID) { ftPrerenderClipActive = false; ftPrerenderClipDrawableID = -1; } markDrawableDirty(util.target); }
    setStableBorderBlur({ state }) { stableBorderBlur.enabled = state === "on"; renderer.dirty = true; }
    setStageSize({ width, height }) {
      const w = Math.max(1, Math.floor(Scratch.Cast.toNumber(width) || 960));
      const h = Math.max(1, Math.floor(Scratch.Cast.toNumber(height) || 540));
      try {
        if (runtime.setStageSize) {
          runtime.setStageSize(w, h);
        } else {
          runtime.stageWidth = w;
          runtime.stageHeight = h;
          if (renderer.resize) renderer.resize(w, h);
        }
      } catch (e) {
        runtime.stageWidth = w;
        runtime.stageHeight = h;
        try { if (renderer.resize) renderer.resize(w, h); } catch (_) {}
      }
      stableBorderBlur.windowSize = [w, h];
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setStableBorderBlurSettings({ darken, blur, direction }) {
      stableBorderBlur.darken = Math.max(1, Scratch.Cast.toNumber(darken));
      stableBorderBlur.blurSize = Math.max(0, Scratch.Cast.toNumber(blur));
      stableBorderBlur.direction = Scratch.Cast.toNumber(direction);
      renderer.dirty = true;
    }
    setStableBorderBlurOldControls({ x, y, bx, by, sx, sy }) {
      stableBorderBlur.maskOffset = [Scratch.Cast.toNumber(x), Scratch.Cast.toNumber(y)];
      stableBorderBlur.blurOffset = [Scratch.Cast.toNumber(bx), Scratch.Cast.toNumber(by)];
      stableBorderBlur.scale = [Scratch.Cast.toNumber(sx), Scratch.Cast.toNumber(sy)];
      renderer.dirty = true;
    }
    setStableBorderBlurDistance({ distance }) {
      stableBorderBlur.sampleDistance = Math.max(0.0001, Scratch.Cast.toNumber(distance));
      renderer.dirty = true;
    }
    setStableBorderBlurBorder({ width, opacity, color }) {
      stableBorderBlur.borderWidth = Math.max(0, Scratch.Cast.toNumber(width));
      stableBorderBlur.borderOpacity = Math.max(0, Math.min(1, Scratch.Cast.toNumber(opacity)));
      stableBorderBlur.borderColor = hexColorToRgb01(color, [1, 1, 1]);
      renderer.dirty = true;
    }
    setBlend({ blendMode }, util) {
      const drawableID = util.target.drawableID;
      if (blendMode == "disable") {
        delete blendList[drawableID];
      } else {
        blendList[drawableID] = blendMode;
      }
      renderer.dirty = true;
    }
    clearShader({}, util) {
      renderShadersList = [];
      renderLayerShaders = [];
      globalThis.__fangameToolsRenderLayerShaders = renderLayerShaders;
      this.resetBuffer();
    }
    clearSpriteShader({}, util) {
      if (!util || !util.target) return;
      const drawableID = util.target.drawableID;
      destroyManagedSkin(drawableID);
      delete spriteShaders[drawableID];
      delete renderSpriteShadersList[drawableID];
      delete textures[drawableID];
      clearDrawableShaderState(renderer._allDrawables[drawableID]);
      delete bufferInfo[drawableID];
      renderer.dirty = true;
      if (runtime.requestRedraw) runtime.requestRedraw();
    }
    setSetting({ setting, value }) {
      switch (setting) {
        case "apply scratch effects":
          applyScratchEffects = value == "on" ? true : false;
          for (const shaderName of Object.keys(recompiledShaders || {})) {
            compileShaderForSprite(shaderName);
          }
          break;
        
        case "performance mode":
          performanceMode = value == "on" ? true : false;
          break;
        
        case "multi render":
          multiRender = value == "on" ? true : false;
          break;

        case "allow duplicate screen shaders":
          allowDuplicateScreenShaders = value == "on" ? true : false;
          break;

        case "multi sprite shaders":
          multiSpriteShaders = value == "on" ? true : false;
          break;

        case "compatibility mode":
          if (value == "on") {
            renderer.draw = oldDraw;
            renderer._drawThese = oldDrawThese;
          }
          else {
            renderer.draw = this.customDrawFunction;
            renderer._drawThese = this.advDrawThese;
          }
          break;
        
        case "auto re-render":
          this.autoReRender = value == "on" ? true : false;
          break;
        
        default:
          break;
      }
    }
    importNewShader({ name, vert, frag, glsl }) {
      if (!penPlus) return;
      name = Scratch.Cast.toString(name).trim();
      if (!name) return;
      const vertShader = Scratch.Cast.toString(vert).replace(/\n/g, '\r\n').replace(/\t/g, "  ");
      const fragShader = Scratch.Cast.toString(frag).replace(/\n/g, '\r\n').replace(/\t/g, "  ");
      const compileError = validateShaderPair(vertShader, fragShader);
      if (compileError) {
        alert(compileError);
        return null;
      }
      if (penPlus.shaders[name]) return;
      penPlus.saveShader(name, {
        projectData: {
          blockDat: {},
          dynamicDat: { dynamic_variables: [], dynamic_myblocks: [] },
          glsl: "//It seems like you don't import shader from .pps file. So here is nothing to edit. If you want to edit shader here, import shader from a .pps file.",
          isText: true
        },
        vertShader,
        fragShader,
        name
      });
    }
    importShaderFromPPS({ name, file }) {
      if (!penPlus) return;
      name = Scratch.Cast.toString(name).trim();
      if (!name) return;
      let parsed;
      try {
        parsed = JSON.parse(Scratch.Cast.toString(file));
      } catch (e) {
        alert("Invalid .pps JSON file.");
        return null;
      }
      if (!parsed || typeof parsed.glsl !== "string") {
        alert("Invalid .pps file: missing glsl text.");
        return null;
      }
      const glsl = parsed.glsl.replace(/\n/g, '\r\n').replace(/\t/g, "  ");
      let vertexShader = glsl.includes("void vertex") ? glsl.replace(/\s*void\s+fragment\s*\(\)\s*\{[\s\S]*?\}/gm, "").replace(/void vertex/g,"void main").replace(/(gl_FragColor\.*[xyzw]*\s*[+*/-]*=.*;)/g, "").replace(/(gl_FragColor)/g, "vec4(1)").replace(/(gl_FragCoord)/g, "vec2(1)") : defaultVertexShader100;
      let fragmentShader = glsl.includes("void fragment") ? glsl.replace(/\s*void\s+vertex\s*\(\)\s*\{[\s\S]*?\}/gm, "").replace(/attribute.*;/g,"").replace(/void fragment/g,"void main").replace(/(gl_Position\.*[xyzw]*\s*[+*/-]*=.*;)/g, "").replace(/(gl_Position)/g, "vec4(1)").replace(/(v_color\.*[xyzw]*\s*[+*/-]*=.*;)/g, "") : defaultFragmentShader100;
      if (glsl.includes("#version 300 es")) {
        vertexShader = glsl.includes("void vertex") ? vertexShader.replace(/attribute/g,"in").replace(/varying/g,"out").replace(/layout.*\(.*location.*=.*\d\).*out.*;/g, "") : defaultVertexShader300;
        fragmentShader = glsl.includes("void fragment") ? fragmentShader.replace(/varying/g,"in").replace(/gl_FragColor/g,"fragColor") : defaultFragmentShader300;
      }
      const compileError = validateShaderPair(vertexShader, fragmentShader);
      if (compileError) {
        alert(compileError);
        return null;
      }
      if (penPlus.shaders[name]) return;
      penPlus.saveShader(name, {
        projectData: {
          blockDat: {},
          dynamicDat: { dynamic_variables: [], dynamic_myblocks: [] },
          glsl,
          isText: true
        },
        vertShader: vertexShader,
        fragShader: fragmentShader,
        name
      });
    }
    deleteShader({ shader }) {
      if (penPlus) {
        penPlus.deleteShader(shader);
      }
    }
    defaultShader({ ver, type }) {
      if (ver == "1.0") {
        if (type == "vertex") {
          return defaultVertexShader100
          } else {
          return defaultFragmentShader100
        }
      } else {
        if (type == "vertex") {
          return defaultVertexShader300
          } else {
          return defaultFragmentShader300
        }
      }
    }
    getShaderSourceCode({ shader, type }) {
      if (penPlus.shaders[shader]) {
        return type == "vertex" ? penPlus.shaders[shader].projectData.vertShader : penPlus.shaders[shader].projectData.fragShader;
      }
    }
    getAllShaders() {
      return JSON.stringify(this.shaderMenu());
    }
    getUsingStageShaders() {
      if (multiRender) {
        return JSON.stringify(renderShadersList.concat(renderLayerShaders.map(item => `${item.shader}@layer:${item.layer}`)));
      } else {
        return currentShader;
      }
    }
    getUsingSpriteShaders({}, util) {
      const drawable = renderer._allDrawables[util.target.drawableID];
      return drawable && drawable.spriteShader ? drawable.spriteShader : "";
    }
    supportsWEBGL_TWO() {
      return isWebGL2;
    }
    getCostumeTexture(args, util) {
      if (!penPlus) return;
      let curCostume = penPlus._locateTextureObject(args.name, util);
      if (curCostume) return curCostume;
    }
    getTextTexture(args, util) {
      const text = Scratch.Cast.toString(args.text);
      const font = Scratch.Cast.toString(args.font) || "16px sans-serif";
      const color = Scratch.Cast.toRgbColorObject(args.color);
      const alpha = (color.a ?? 255) / 255;
      const cacheKey = JSON.stringify([text, font, color.r, color.g, color.b, alpha]);
      if (textTextureCache[cacheKey]) return textTextureCache[cacheKey];

      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      ctx.font = font;
      const m = ctx.measureText(text);
      const left = Math.ceil(Math.abs(m.actualBoundingBoxLeft || 0));
      const right = Math.ceil(m.actualBoundingBoxRight || m.width || 1);
      const ascent = Math.ceil(m.fontBoundingBoxAscent || m.actualBoundingBoxAscent || 16);
      const descent = Math.ceil(m.fontBoundingBoxDescent || m.actualBoundingBoxDescent || 4);
      canvas.width = Math.max(1, left + right);
      canvas.height = Math.max(1, ascent + descent);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = font;
      ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},${alpha})`;
      ctx.fillText(text, left, ascent);
      const texture = twgl.createTexture(gl, { src: ctx.canvas, flipY: false });
      textTextureCache[cacheKey] = texture;
      return texture;
    }
    _isUniformArray(shader, uniformName) {
      if (!penPlus.programs[shader]) return false;
      if (!penPlus.programs[shader].uniformDec[uniformName]) return false;
      if (!penPlus.programs[shader].uniformDec[uniformName].isArray) return false;
      return true;
    }
    _getShaderInstances(shader) {
      if (!penPlus.programs[shader]) return [];
      const instances = [];
      
      // Stage shaders
      if (multiRender) {
        renderShadersList.forEach((s, index) => {
          if (s === shader) instances.push(`stage-${index}`);
        });
      } else if (currentShader === shader) {
        instances.push('stage-0');
      }
      
      // Sprite shaders
      const allDrawableIDs = Object.keys(renderer._allDrawables);
      const processedDrawableIDs = new Set();
      
      allDrawableIDs.forEach(drawableID => {
        if (multiRender && renderSpriteShadersList[drawableID]) {
          renderSpriteShadersList[drawableID].forEach((s, index) => {
            if (s === shader) {
              instances.push(`sprite-${drawableID}-${index}`);
            }
          });
          processedDrawableIDs.add(drawableID);
        }
      });
      allDrawableIDs.forEach(drawableID => {
        if (!processedDrawableIDs.has(drawableID) && spriteShaders[drawableID] === shader) {
          instances.push(`sprite-${drawableID}`);
        }
        if (!processedDrawableIDs.has(drawableID) && !spriteShaders[drawableID] &&
            renderer._allDrawables[drawableID] && renderer._allDrawables[drawableID].spriteShader === shader) {
          instances.push(`sprite-${drawableID}`);
        }
      });
      return [...new Set(instances)];
    }
    _setUniform(shader, uniformName, value) {
      if (!penPlus.programs[shader]) return;
      let targetKeys;
      if (modificationTarget && modificationTarget.shader === shader) {
        // A target has been explicitly set by the user (one or all instances).
        targetKeys = modificationTarget.keys;
      } else if (!modificationTarget) {
        // No target is set, so we default to affecting all instances of the shader.
        targetKeys = this._getShaderInstances(shader);
      } else {
        // A target is set, but for a different shader, so we do nothing to this one.
        return;
      }
      
      const allCurrentInstances = this._getShaderInstances(shader);
      const targetsAllCurrentInstances = targetKeys.length >= allCurrentInstances.length &&
        allCurrentInstances.every(k => targetKeys.includes(k));

      // No live instance exists yet. Store the default so the next use of this shader inherits it.
      if (!modificationTarget && allCurrentInstances.length === 0) {
        penPlus.programs[shader].uniformDat[uniformName] = value;
        return;
      }

      // Apply the uniform change to all targeted instances.
      targetKeys.forEach(key => {
        if (!uniformOverrides[key]) {
          // If an instance doesn't have its own uniform data yet, create it.
          uniformOverrides[key] = { ...penPlus.programs[shader].uniformDat };
        }
        uniformOverrides[key][uniformName] = value;
      });
      
      // If all instances were targeted (either by default or explicitly with 'all'),
      // update the base uniform data as well. This ensures that any new instance
      // of this shader will be created with the latest value.
      if (targetsAllCurrentInstances) {
          penPlus.programs[shader].uniformDat[uniformName] = value;
      }
    }
    _setUniformArray(shader, uniformName, item, value, components) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      
      const arrayLength = penPlus.programs[shader].uniformDec[uniformName].arrayLength;
      if (item < 1 || item > arrayLength) return;
      
      let targetKeys;
      if (modificationTarget && modificationTarget.shader === shader) {
        targetKeys = modificationTarget.keys;
      } else if (!modificationTarget) {
        targetKeys = this._getShaderInstances(shader);
      } else {
        return;
      }
      
      const updateArray = (uniformDat) => {
        if (!uniformDat || !uniformDat.hasOwnProperty(uniformName) || !Array.isArray(uniformDat[uniformName])) {
          return;
        }
        const baseIndex = (item - 1) * components;
        if (baseIndex < 0) return;
        if (components === 1) {
          if (baseIndex >= uniformDat[uniformName].length) return;
          uniformDat[uniformName][baseIndex] = value;
        } else {
          if (baseIndex + components > uniformDat[uniformName].length) return;
          for (let i = 0; i < components; i++) {
            uniformDat[uniformName][baseIndex + i] = value[i];
          }
        }
      };
      
      const allCurrentInstances = this._getShaderInstances(shader);
      const targetsAllCurrentInstances = targetKeys.length >= allCurrentInstances.length &&
        allCurrentInstances.every(k => targetKeys.includes(k));

      if (!modificationTarget && allCurrentInstances.length === 0) {
        updateArray(penPlus.programs[shader].uniformDat);
        return;
      }

      targetKeys.forEach(key => {
        if (!uniformOverrides[key]) {
          uniformOverrides[key] = { ...penPlus.programs[shader].uniformDat };
          uniformOverrides[key][uniformName] = [...penPlus.programs[shader].uniformDat[uniformName]];
        } else if (uniformOverrides[key][uniformName] === penPlus.programs[shader].uniformDat[uniformName]) {
          uniformOverrides[key][uniformName] = [...penPlus.programs[shader].uniformDat[uniformName]];
        }
        updateArray(uniformOverrides[key]);
      });
      
      if (targetsAllCurrentInstances) {
        updateArray(penPlus.programs[shader].uniformDat);
      }
    }
    setModificationTarget({ num, shader }, util) {
      if (!penPlus.programs[shader]) {
        modificationTarget = null;
        return;
      }
      const instances = this._getShaderInstances(shader);
      if (String(num).toLowerCase() === 'all') {
        modificationTarget = { shader: shader, keys: instances };
      } else {
        const targetIndex = Scratch.Cast.toNumber(num) - 1;
        if (targetIndex >= 0 && targetIndex < instances.length) {
          const key = instances[targetIndex];
          modificationTarget = { shader: shader, keys: [key] };
          if (!uniformOverrides[key]) {
            uniformOverrides[key] = { ...penPlus.programs[shader].uniformDat };
          }
        } else {
          modificationTarget = null;
        }
      }
    }
    setTextureInShader({ uniformName, shader, texture }, util) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      this._setUniform(shader, uniformName, texture);
    }
    setNumberInShader({ uniformName, shader, number }) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      this._setUniform(shader, uniformName, number);
    }
    setVec2InShader({ uniformName, shader, numberX, numberY }) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      this._setUniform(shader, uniformName, [numberX, numberY]);
    }
    setVec3InShader({ uniformName, shader, numberX, numberY, numberZ }) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      this._setUniform(shader, uniformName, [numberX, numberY, numberZ]);
    }
    setVec4InShader({
      uniformName,
      shader,
      numberX,
      numberY,
      numberZ,
      numberW,
    }) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      this._setUniform(shader, uniformName, [numberX, numberY, numberZ, numberW]);
    }
    setMatrixInShaderArray({ uniformName, shader, array }) {
      if (!penPlus.programs[shader] || this._isUniformArray(shader, uniformName)) return;
      try {
        let converted = JSON.parse(array);
        if (!Array.isArray(converted)) return;
        converted = converted.map(num => Scratch.Cast.toNumber(num));
        this._setUniform(shader, uniformName, converted);
      } catch (e) {
        return;
      }
    }
    setArrayNumberInShader({ item, uniformName, shader, number }) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      this._setUniformArray(shader, uniformName, item, number, 1);
    }
    setArrayVec2InShader({ item, uniformName, shader, numberX, numberY }) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      this._setUniformArray(shader, uniformName, item, [numberX, numberY], 2);
    }
    setArrayVec3InShader({
      item,
      uniformName,
      shader,
      numberX,
      numberY,
      numberZ,
    }) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      this._setUniformArray(shader, uniformName, item, [numberX, numberY, numberZ], 3);
    }
    setArrayVec4InShader({
      item,
      uniformName,
      shader,
      numberX,
      numberY,
      numberZ,
      numberW,
    }) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      this._setUniformArray(shader, uniformName, item, [numberX, numberY, numberZ, numberW], 4);
    }
    setArrayMatrixInShaderArray({ item, uniformName, shader, array }) {
      if (!penPlus.programs[shader] || !this._isUniformArray(shader, uniformName)) return;
      const unitSize = penPlus.programs[shader].uniformDec[uniformName].unitSize;
      try {
        let converted = JSON.parse(array);
        if (!Array.isArray(converted) || converted.length !== unitSize) return;
        converted = converted.map(num => Scratch.Cast.toNumber(num));
        this._setUniformArray(shader, uniformName, item, converted, unitSize);
      } catch (e) {
        return;
      }
    }
  }
  Scratch.extensions.register(new extension());
})(Scratch);
