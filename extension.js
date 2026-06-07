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
      basic: 'Ã¥ÂÂºÃ§Â¡Â',
      manage: 'Ã§Â®Â¡Ã§ÂÂ',
      compilation: 'Ã§Â¼ÂÃ¨Â¯Â',
      configuration: 'Ã©ÂÂÃ§Â½Â®',
      uniform: 'Ã¥ÂÂ¨Ã¥Â±ÂÃ¥ÂÂÃ©ÂÂ',
      blending: 'Ã¦Â·Â·Ã¨ÂÂ²',
      setting: 'Ã¨Â®Â¾Ã§Â½Â®',
      notRecommended: 'Ã¤Â¸ÂÃ¦ÂÂ¨Ã¨ÂÂÃ¤Â½Â¿Ã§ÂÂ¨',
      openSite: 'Ã¦ÂÂÃ¥Â¼ÂÃ©Â¢ÂÃ¥Â¤ÂÃ¨ÂµÂÃ¦ÂºÂ',
      openShaderEditor: 'Ã§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨Ã§Â¼ÂÃ¨Â¾ÂÃ¥ÂÂ¨',
      openAboutMenu: 'Ã¥ÂÂ³Ã¤ÂºÂÃ©Â¢ÂÃ¥Â¤ÂÃ§ÂÂÃ¦ÂÂ¬',
      setStageShaderAlt: 'Ã¥Â°Â[shader]Ã¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¥Â±ÂÃ¥Â¹Â',
      setSpriteShader: 'Ã¥Â°Â[shader]Ã¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¨ÂÂªÃ¥Â·Â±',
      setSpriteSkinShader: 'Ã¥Â°Â[shader]Ã¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¨ÂÂªÃ¥Â·Â±Ã§ÂÂÃ§ÂºÂ¹Ã§ÂÂ',
      setExtraShader: 'Ã¥Â°Â[shader]Ã¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂ[target]Ã¦ÂÂ©Ã¥Â±Â',
      setBlend: 'Ã¥Â°Â[blendMode]Ã¦Â·Â·Ã¨ÂÂ²Ã¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¨ÂÂªÃ¥Â·Â±',
      getDescrepency: 'Ã¨ÂÂÃ¥ÂÂ°Ã§ÂÂ[dimension]Ã§Â¼Â©Ã¦ÂÂ¾Ã¥ÂÂÃ¥Â¢Â',
      setSetting: 'Ã¥Â°Â[setting]Ã¨Â®Â¾Ã§Â½Â®Ã¤Â¸Âº[value]',
      clearShader: 'Ã¦Â¸ÂÃ©ÂÂ¤Ã¥Â±ÂÃ¥Â¹ÂÃ§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      clearSpriteShader: 'Ã¦Â¸ÂÃ©ÂÂ¤Ã¨ÂÂªÃ¥Â·Â±Ã§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      importNewShader: 'Ã¥Â¯Â¼Ã¥ÂÂ¥Ã¥ÂÂÃ¥Â­ÂÃ¤Â¸Âº[name],Ã©Â¡Â¶Ã§ÂÂ¹Ã¤Â¸Âº[vert],Ã§ÂÂÃ¥ÂÂÃ¤Â¸Âº[frag]Ã§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      importShaderFromPPS: 'Ã¤Â»Â.ppsÃ¦ÂÂÃ¤Â»Â¶Ã¤Â¸Â­Ã¥Â¯Â¼Ã¥ÂÂ¥Ã¥ÂÂÃ¥Â­ÂÃ¤Â¸Âº[name],Ã¦ÂÂÃ¤Â»Â¶Ã¤Â¸Âº[file]Ã§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      deleteShader: 'Ã¥ÂÂ Ã©ÂÂ¤[shader]',
      defaultShader: 'Ã©Â»ÂÃ¨Â®Â¤Ã§ÂÂglslÃ§ÂÂÃ¦ÂÂ¬Ã¤Â¸Âº[ver]Ã§ÂÂ[type]Ã§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      getShaderSourceCode: '[shader]Ã§ÂÂ[type]Ã§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨Ã§ÂÂÃ¦ÂºÂÃ¤Â»Â£Ã§Â Â',
      getAllShaders: 'Ã¤Â½ÂÃ¥ÂÂÃ¤Â¸Â­Ã§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      getUsingStageShaders: 'Ã¤Â½Â¿Ã§ÂÂ¨Ã¤Â¸Â­Ã§ÂÂÃ¥Â±ÂÃ¥Â¹ÂÃ§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      getUsingSpriteShaders: 'Ã¤Â½Â¿Ã§ÂÂ¨Ã¤Â¸Â­Ã§ÂÂÃ¨ÂÂªÃ¥Â·Â±Ã§ÂÂÃ§ÂÂÃ¨ÂÂ²Ã¥ÂÂ¨',
      compileShaderForSprite: 'Ã§Â¼ÂÃ¨Â¯ÂÃ¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¨Â§ÂÃ¨ÂÂ²Ã§ÂÂ[shader]',
      shaderCompiledForSprites : 'Ã¥Â·Â²Ã§Â¼ÂÃ¨Â¯ÂÃ¨Â¿ÂÃ§ÂÂ¨Ã¤ÂºÂÃ¨Â§ÂÃ¨ÂÂ²Ã§ÂÂ[shader]?',
      supportsWEBGL_TWO: 'Ã¦ÂÂ¯Ã¦ÂÂglsl3.0?',
      getCostumeTexture: '[name]Ã§ÂÂÃ§ÂºÂ¹Ã§ÂÂ',
      getTextTexture: 'Ã¦ÂÂÃ¦ÂÂ¬Ã¤Â¸Âº[text],Ã¥Â­ÂÃ¤Â½ÂÃ¤Â¸Âº[font],Ã©Â¢ÂÃ¨ÂÂ²Ã¤Â¸Âº[color]Ã§ÂÂÃ§ÂºÂ¹Ã§ÂÂ',
      setModificationTarget: 'Ã¥Â°Â[shader]Ã§ÂÂÃ§Â¬Â¬[num]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸ÂºÃ¥ÂÂ¨Ã¥Â±ÂÃ¥ÂÂÃ©ÂÂÃ¤Â¿Â®Ã¦ÂÂ¹Ã¥Â¯Â¹Ã¨Â±Â¡',
      setTextureInShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ§ÂºÂ¹Ã§ÂÂ[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[texture]',
      setNumberInShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¦ÂÂ°Ã¥Â­Â[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[number]',
      setVec2InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¤ÂºÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂ[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY]',
      setVec3InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¤Â¸ÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂ[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY][numberZ]',
      setVec4InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¥ÂÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂ[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY][numberZ][numberW]',
      setMatrixInShaderArray: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ§ÂÂ©Ã©ÂÂµ[uniformName]Ã¨Â®Â¾Ã¤Â¸Âº[array]',
      setArrayNumberInShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¦ÂÂ°Ã¥Â­ÂÃ¦ÂÂ°Ã§Â»Â[uniformName]Ã§ÂÂÃ§Â¬Â¬[item]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸Âº[number]',
      setArrayVec2InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¤ÂºÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂÃ¦ÂÂ°Ã§Â»Â[uniformName]Ã§ÂÂÃ§Â¬Â¬[item]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY]',
      setArrayVec3InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¤Â¸ÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂÃ¦ÂÂ°Ã§Â»Â[uniformName]Ã§ÂÂÃ§Â¬Â¬[item]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY][numberZ]',
      setArrayVec4InShader: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ¥ÂÂÃ§Â»Â´Ã¥ÂÂÃ©ÂÂÃ¦ÂÂ°Ã§Â»Â[uniformName]Ã§ÂÂÃ§Â¬Â¬[item]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸Âº[numberX][numberY][numberZ][numberW]',
      setArrayMatrixInShaderArray: 'Ã¥Â°Â[shader]Ã¤Â¸Â­Ã§ÂÂÃ§ÂÂ©Ã©ÂÂµÃ¦ÂÂ°Ã§Â»Â[uniformName]Ã§ÂÂÃ§Â¬Â¬[item]Ã©Â¡Â¹Ã¨Â®Â¾Ã¤Â¸Âº[array]',
      pen: 'Ã§ÂÂ»Ã§Â¬Â',
      simple3D: 'Ã§Â®ÂÃ¥ÂÂ3d',
      videoSensing: 'Ã¨Â§ÂÃ©Â¢ÂÃ¤Â¾Â¦Ã¦ÂµÂ',
      width: 'Ã¥Â®Â½Ã¥ÂºÂ¦',
      height: 'Ã©Â«ÂÃ¥ÂºÂ¦',
      autoReRender: 'Ã¨ÂÂªÃ¥ÂÂ¨Ã©ÂÂÃ¦ÂÂ°Ã¦Â¸Â²Ã¦ÂÂ',
      compatibilityMode: 'Ã¥ÂÂ¼Ã¥Â®Â¹Ã¦Â¨Â¡Ã¥Â¼Â',
      multiRender: 'Ã¥Â¤ÂÃ©ÂÂÃ¦Â¸Â²Ã¦ÂÂ',
      performanceMode: 'Ã¦ÂÂ§Ã¨ÂÂ½Ã¦Â¨Â¡Ã¥Â¼Â(Ã¦ÂµÂÃ¨Â¯Â)',
      applyScratchEffects: 'Ã¨Â¿ÂÃ§ÂÂ¨scratchÃ§ÂÂ¹Ã¦ÂÂ',
      on: 'Ã¥Â¼ÂÃ¥ÂÂ¯',
      off: 'Ã¥ÂÂ³Ã©ÂÂ­',
      vertex: 'Ã©Â¡Â¶Ã§ÂÂ¹',
      fragment: 'Ã§ÂÂÃ¥ÂÂ',
      _default: 'Ã©Â»ÂÃ¨Â®Â¤',
      additive: 'Ã¥ÂÂ Ã¦Â³Â',
      subtractive: 'Ã¥Â·Â®Ã¥ÂÂ¼',
      multiply: 'Ã¦Â­Â£Ã§ÂÂÃ¥ÂÂ Ã¥ÂºÂ',
      invert: 'Ã¥ÂÂÃ¨ÂÂ²',
      disable: 'Ã§Â¦ÂÃ§ÂÂ¨',
      "usefulExtensions": "Useful Extensions",
      "tutorialTitle": "Undertale Fangame Tools 1.0 — Tutorial",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "close": "Close",
      "penPlusDocumentation": "Pen+ Documentation"},
    en: {
      "penPlusDocumentation": "Pen+ Documentation",
      "openShaderEditor": "Shader editor",
      "addDefaultShaders": "Add default shaders",
      "openShaderTutorial": "Tutorial",
      "openAboutMenu": "About Extension",
      "basic": "Basic",
      "setStageShader": "use [shader] on the screen",
      "setStageShaderAlt": "use [shader] on the screen",
      "setSpriteShader": "use [shader] on myself",
      "setSpriteShaderProtection": "turn shader protection [state] on myself",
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
      "tutorialBasic": "1. Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite.",
      "tutorialUniforms": "4. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "5. Built-in border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "6. Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "7. Settings",
      "tutorialSettingsText": "auto re-render updates animated shaders; multi render allows multiple screen passes; compatibility mode restores the old renderer path.",
      "tutorialTips": "8. Tips",
      "tutorialTipsText": "If a sprite shader does not work, compile it for sprite use first. If the project lags, lower the shader FPS limit.",
      "close": "Close",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Credits",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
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
      "tutorialBasic": "1. Podstawowy workflow",
      "tutorialBasicText": "Otwórz Edytor shaderów albo zaimportuj shader .pps, potem wybierz go z menu shaderów.",
      "tutorialScreen": "2. Shadery ekranu",
      "tutorialScreenText": "Shadery ekranu działają na wyrenderowany obraz sceny. Użyj bloku „użyj [shader] na ekranie”. Można nakładać kilka shaderów.",
      "tutorialDefaultScreen": "Domyślne shadery ekranu",
      "tutorialDefaultScreenText": "Kliknij Dodaj domyślne shadery, żeby dodać wbudowane PPS-y tak jak przy ręcznym imporcie. rgb + bloom i screen offset są do ekranu.",
      "tutorialSprite": "3. Shadery duszków",
      "tutorialSpriteText": "Shadery duszków działają tylko na wybranym duszku. Skompiluj shader raz, potem użyj go na duszku. Są dobre do animowanych teł na dużych duszkach tła.",
      "tutorialSpriteDefault": "Wbudowany shader bg smoke jest przykładem shadera tła. Dodaj domyślne, skompiluj bg smoke do użycia na duszku, potem użyj go na dużym duszku tła.",
      "tutorialUniforms": "4. Uniformy",
      "tutorialUniformsText": "Uniformy to ustawienia shaderów. Używaj bloków uniformów, żeby zmieniać wartości w trakcie projektu.",
      "tutorialBorder": "5. Wbudowany border blur",
      "tutorialBorderText": "Border blur tworzy rozmyte obramowanie wokół głównego ekranu. Szerokość białego separatora kontroluje czystą linię ramki.",
      "tutorialFps": "6. Limit FPS auto-renderu",
      "tutorialFpsText": "Auto-render shaderów jest domyślnie limitowany, żeby uniknąć lagów przy wysokim FPS TurboWarp.",
      "tutorialSettings": "7. Ustawienia",
      "tutorialSettingsText": "auto re-render aktualizuje animowane shadery; multi render pozwala na kilka passów ekranu; compatibility mode przywraca starą ścieżkę renderera.",
      "tutorialTips": "8. Porady",
      "tutorialTipsText": "Jeśli shader duszka nie działa, najpierw skompiluj go do użycia na duszku. Jeśli projekt laguje, obniż limit FPS shaderów.",
      "close": "Zamknij",
      "aboutTitle": "Undertale Fangame Tools v1.0 Beta",
      "aboutCredits": "Autorzy",
      "creditOriginal": "Original Shaded - Pen+ Group",
      "creditExtra": "v8 alpha 3 Shaded Extra - by _DestrainJurY_",
      "creditPost": "PostAIO (clipping) - Xxy_",
      "creditBorder": "Original border shader and some new blending options - lolminnion0",
      "creditFangame": "Fangame Tools Extension by block18c",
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
      "tutorialBasic": "1. Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite.",
      "tutorialUniforms": "4. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "5. Built-in border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "6. Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "7. Settings",
      "tutorialSettingsText": "auto re-render updates animated shaders; multi render allows multiple screen passes; compatibility mode restores the old renderer path.",
      "tutorialTips": "8. Tips",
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
      "tutorialBasic": "1. Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite.",
      "tutorialUniforms": "4. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "5. Built-in border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "6. Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "7. Settings",
      "tutorialSettingsText": "auto re-render updates animated shaders; multi render allows multiple screen passes; compatibility mode restores the old renderer path.",
      "tutorialTips": "8. Tips",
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
      "tutorialBasic": "1. Basic workflow",
      "tutorialBasicText": "Open Shader editor or import a .pps shader, then choose it from the shader menu.",
      "tutorialScreen": "2. Screen shaders",
      "tutorialScreenText": "Screen shaders affect the rendered stage image. Use “use [shader] on the screen”. Multiple screen shaders can be stacked.",
      "tutorialDefaultScreen": "Default screen shaders",
      "tutorialDefaultScreenText": "Click Add default shaders to add the bundled PPS shaders exactly like importing them manually. rgb + bloom and screen offset are meant for screen use.",
      "tutorialSprite": "3. Sprite shaders",
      "tutorialSpriteText": "Sprite shaders are applied only to one sprite. Compile once, then use the shader on that sprite. They are good for animated backgrounds on large background sprites.",
      "tutorialSpriteDefault": "The bundled bg smoke shader is an example background shader. Add defaults, compile bg smoke for sprite use, then use it on a large background sprite.",
      "tutorialUniforms": "4. Uniforms",
      "tutorialUniformsText": "Uniforms are shader settings. Use the uniform blocks to change values while the project is running.",
      "tutorialBorder": "5. Built-in border blur",
      "tutorialBorderText": "Border blur creates a blurred border around the main screen. Separator width and color control the clean frame line.",
      "tutorialFps": "6. Auto-render FPS limit",
      "tutorialFpsText": "Shader auto-render is capped by default to avoid lag at very high TurboWarp FPS.",
      "tutorialSettings": "7. Settings",
      "tutorialSettingsText": "auto re-render updates animated shaders; multi render allows multiple screen passes; compatibility mode restores the old renderer path.",
      "tutorialTips": "8. Tips",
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
uniform vec2 u_skinSize;
#endif
#ifdef ENABLE_mosaic
uniform float u_mosaic;
#endif
#ifdef ENABLE_ghost
uniform float u_ghost;
#endif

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

const float epsilon = 1e-3;

#if !defined(DRAW_MODE_silhouette) && (defined(ENABLE_color))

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

void main()
{
  #if !(defined(DRAW_MODE_line) || defined(DRAW_MODE_background))
  vec2 texcoord0 = v_texCoord;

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
    float r = pow(min(vecLength, 1.0), u_fisheye) * max(1.0, vecLength);
    vec2 unit = vec / vecLength;

    texcoord0 = kCenter + r * unit * kCenter;
  }
  #endif

  gl_FragColor = texture2D(u_skin, texcoord0);

  vec2 tpos = vec2(spritePos.x - spriteTexwh.x / 2.0 + texcoord0.x * spriteTexwh.x, spritePos.y + spriteTexwh.y / 2.0 - texcoord0.y * spriteTexwh.y);
  vec2 rcfix = vec2(spriteTexwh.x / 2.0 - spriteRCenter.x * spriteSize.x / 100.0, spriteRCenter.y * spriteSize.y / 100.0 - spriteTexwh.y / 2.0);
  vec2 dxy = tpos - spritePos + rcfix;
  vec2 pos;
  float cosv = cos(radians(spriteDir - 90.0)), sinv = sin(radians(spriteDir - 90.0));
  pos.x = spritePos.x + (dxy.x * cosv + dxy.y * sinv);
  pos.y = spritePos.y + (-dxy.x * sinv + dxy.y * cosv);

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

  #if defined(ENABLE_color) || defined(ENABLE_brightness)
  gl_FragColor.rgb = clamp(gl_FragColor.rgb / (gl_FragColor.a + epsilon), 0.0, 1.0);

  #ifdef ENABLE_color
  {
    vec3 hsv = convertRGB2HSV(gl_FragColor.xyz);

    const float minLightness = 0.11 / 2.0;
    const float minSaturation = 0.09;
    if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);
    else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);

    hsv.x = mod(hsv.x + u_color, 1.0);
    if (hsv.x < 0.0) hsv.x += 1.0;

    gl_FragColor.rgb = convertHSV2RGB(hsv);
  }
  #endif

  #ifdef ENABLE_brightness
  gl_FragColor.rgb = clamp(gl_FragColor.rgb + vec3(u_brightness), vec3(0), vec3(1));
  #endif

  gl_FragColor.rgb *= gl_FragColor.a + epsilon;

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
attribute vec2 a_texCoord;
#endif

attribute vec2 a_position;

varying vec2 v_texCoord;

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
  gl_Position = u_projectionMatrix * u_modelMatrix * vec4(a_position, 0, 1);
  v_texCoord = a_texCoord;
  #endif
}`;


  const defaultVertexShader100 = "//Base Variables\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n \nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\n\nvarying highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Vertex Shader\nvoid main() {\ngl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\nv_color = a_color;\nv_texCoord = a_texCoord;\n}";
  const defaultFragmentShader100 = "//Base Variables\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\n\nvarying highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Fragment Shader\nvoid main() {\ngl_FragColor = texture2D(u_skin,v_texCoord);\n}";
  const defaultVertexShader300 = "#version 300 es\n//Base Variables\nin highp vec4 a_position;\nin highp vec4 a_color;\nin highp vec2 a_texCoord;\n \nout highp vec4 v_color;\nout highp vec2 v_texCoord;\n\nout highp float v_depth;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Vertex Shader\nvoid main() {\ngl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\nv_color = a_color;\nv_texCoord = a_texCoord;\n}";
  const defaultFragmentShader300 = "#version 300 es\n//Base Variables\nin highp vec4 v_color;\nin highp vec2 v_texCoord;\n\nin highp float v_depth;\nout highp vec4 fragColor;\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\n\n//Pen+ Textures\nuniform mediump vec2 u_res;\n\n//Base functions\nhighp float log10(highp float a) {\n  return log(a)/log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n  highp float huePrime = mod(hue,360.0);\n  highp float c = (value/100.0) * (saturation/100.0);\n  highp float x = c * (1.0 - abs(mod(huePrime/60.0, 2.0) - 1.0));\n  highp float m = (value/100.0) - c;\n  highp float r = 0.0;\n  highp float g = 0.0;\n  highp float b = 0.0;\n  \n  if (huePrime >= 0.0 && huePrime < 60.0) {\n      r = c;\n      g = x;\n      b = 0.0;\n  } else if (huePrime >= 60.0 && huePrime < 120.0) {\n      r = x;\n      g = c;\n      b = 0.0;\n  } else if (huePrime >= 120.0 && huePrime < 180.0) {\n      r = 0.0;\n      g = c;\n      b = x;\n  } else if (huePrime >= 180.0 && huePrime < 240.0) {\n      r = 0.0;\n      g = x;\n      b = c;\n  } else if (huePrime >= 240.0 && huePrime < 300.0) {\n      r = x;\n      g = 0.0;\n      b = c;\n  } else if (huePrime >= 300.0 && huePrime < 360.0) {\n      r = c;\n      g = 0.0;\n      b = x;\n  }\n  r += m;\n  g += m;\n  b += m;\n  return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n      (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n      (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n      invec4.zw\n    );\n  }\n    \nuniform sampler2D u_skin;\n\n//Fragment Shader\nvoid main() {\nfragColor = texture(u_skin,v_texCoord);\n}";
  const scratchEffectsShaderPrefix = "uniform highp float u_fisheye;\nuniform highp float u_whirl;\nuniform highp float u_pixelate;\nuniform highp vec2 u_skinSize;\nuniform highp float u_mosaic;\nuniform highp float u_ghost;\nuniform highp float u_brightness;\nuniform highp float u_color;\nconst highp vec2 scratch3_kCenter = vec2(0.5, 0.5);\nconst highp float scratch3_epsilon = 1e-3;\nhighp vec2 scratch3_uv_replacement = vec2(0,0);\nhighp vec3 scratch3_convertRGB2HSV(highp vec3 rgb)\n{\n  const highp vec4 hueOffsets = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);\n  highp vec4 temp1 = rgb.b > rgb.g ? vec4(rgb.bg, hueOffsets.wz) : vec4(rgb.gb, hueOffsets.xy);\n  highp vec4 temp2 = rgb.r > temp1.x ? vec4(rgb.r, temp1.yzx) : vec4(temp1.xyw, rgb.r);\n  highp float m = min(temp2.y, temp2.w);\n  highp float C = temp2.x - m;\n  highp float V = temp2.x;\n  return vec3(\n    abs(temp2.z + (temp2.w - temp2.y) / (6.0 * C + scratch3_epsilon)),\n    C / (temp2.x + scratch3_epsilon),\n    V);\n}\nhighp vec3 scratch3_convertHue2RGB(highp float hue)\n{\n  highp float r = abs(hue * 6.0 - 3.0) - 1.0;\n  highp float g = 2.0 - abs(hue * 6.0 - 2.0);\n  highp float b = 2.0 - abs(hue * 6.0 - 4.0);\n  return clamp(vec3(r, g, b), 0.0, 1.0);\n}\nhighp vec3 scratch3_convertHSV2RGB(highp vec3 hsv)\n{\n  highp vec3 rgb = scratch3_convertHue2RGB(hsv.x);\n  highp float c = hsv.z * hsv.y;\n  return rgb * c + hsv.z - c;\n}\nhighp vec2 scratch3_apply_UV_Effects(highp vec2 scratch3_input_uv) {\n  if (u_mosaic > 0.0) {\n    scratch3_input_uv = fract(u_mosaic * scratch3_input_uv);\n  }\n  if (u_pixelate > 0.0) {\n    highp vec2 pixelTexelSize = u_skinSize / u_pixelate;\n    scratch3_input_uv = (floor(scratch3_input_uv * pixelTexelSize) + scratch3_kCenter) / pixelTexelSize;\n  }\n  if (u_whirl != 0.0) {\n    const highp float kRadius = 0.5;\n    highp vec2 offset = scratch3_input_uv - scratch3_kCenter;\n    highp float offsetMagnitude = length(offset);\n    highp float whirlFactor = max(1.0 - (offsetMagnitude / kRadius), 0.0);\n    highp float whirlActual = u_whirl * whirlFactor * whirlFactor;\n    highp float sinWhirl = sin(whirlActual);\n    highp float cosWhirl = cos(whirlActual);\n    highp mat2 rotationMatrix = mat2(\n      cosWhirl, -sinWhirl,\n      sinWhirl, cosWhirl\n    );\n    scratch3_input_uv = rotationMatrix * offset + scratch3_kCenter;\n  }\n  if (u_fisheye != 0.0) {\n    highp vec2 vec = (scratch3_input_uv - scratch3_kCenter) / scratch3_kCenter;\n    highp float vecLength = length(vec);\n    highp float r = pow(min(vecLength, 1.0), u_fisheye) * max(1.0, vecLength);\n    highp vec2 unit = vec / vecLength;\n    scratch3_input_uv = scratch3_kCenter + r * unit * scratch3_kCenter;\n  }\n  return scratch3_input_uv;\n}\nhighp vec4 scratch3_apply_color_Effects(highp vec4 scratch3_input_color) {\n  scratch3_input_color.rgb = clamp(scratch3_input_color.rgb / (scratch3_input_color.a + scratch3_epsilon), 0.0, 1.0);\n  {\n    highp vec3 hsv = scratch3_convertRGB2HSV(scratch3_input_color.xyz);\n    const highp float minLightness = 0.11 / 2.0;\n    const highp float minSaturation = 0.09;\n    if (hsv.z < minLightness) hsv = vec3(0.0, 1.0, minLightness);\n    else if (hsv.y < minSaturation) hsv = vec3(0.0, minSaturation, hsv.z);\n    hsv.x = mod(hsv.x + u_color, 1.0);\n    if (hsv.x < 0.0) hsv.x += 1.0;\n    scratch3_input_color.rgb = scratch3_convertHSV2RGB(hsv);\n  }\n  scratch3_input_color.rgb = clamp(scratch3_input_color.rgb + vec3(u_brightness), vec3(0), vec3(1));\n  scratch3_input_color.rgb *= scratch3_input_color.a + scratch3_epsilon;\n  scratch3_input_color *= u_ghost;\n  return scratch3_input_color;\n}"
  const clippingShaderPrefix = `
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
void sc_clip(highp vec2 uv) { highp vec2 p = sc_sprite_pos(uv); if (sc_r0 && !sc_in_rect(p, sc_r1, sc_r2, sc_rdir)) discard; if (sc_ir0 && sc_in_rect(p, sc_ir1, sc_ir2, sc_irdir)) discard; if (sc_o0 && !sc_in_oval(p, sc_o1, sc_o2, sc_odir)) discard; if (sc_io0 && sc_in_oval(p, sc_io1, sc_io2, sc_iodir)) discard; if (sc_t0 && !sc_in_tri(p, sc_t1, sc_t2, sc_t3, sc_tdir)) discard; if (sc_it0 && sc_in_tri(p, sc_it1, sc_it2, sc_it3, sc_itdir)) discard; }
`;

  function addShaderPrefix(source, prefix) {
    if (source.includes("#version 300 es")) return "#version 300 es\n" + prefix + source.replace("#version 300 es", "");
    return prefix + source;
  }
  function injectClippingCall(source, uvExpression) {
    return source.replace(/void\s+main\s*\(\s*\)\s*\{/, match => `${match}\n  sc_clip(${uvExpression});`);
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

        console.log(dataInitilizer);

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

//<<<<<<< Updated upstream
//=======
            case gl.SAMPLER_2D:
              declaration.type = "sampler2D"
              break;

            case gl.SAMPLER_3D:
              declaration.type = "sampler3D"
              break;

            case gl.SAMPLER_CUBE:
              declaration.type = "samplerCube"
              break;

//>>>>>>> Stashed changes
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
  // Full-screen quad texture UV has Y flipped compared with real gl_FragCoord.
  // Use bottom-left screen coordinates here so screen shaders behave the same
  // before and after enabling the border.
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

  function getBorderLocalScreenProgram(shaderName) {
    const shader = penPlus && penPlus.shaders ? penPlus.shaders[shaderName] : null;
    if (!shader || !shader.projectData) return null;

    const vert = shader.projectData.vertShader;
    const frag = makeBorderLocalFragCoordSource(shader.projectData.fragShader);
    const key = shaderName + "::" + (shader.modifyDate || 0) + "::borderLocalFragCoord";
    if (!borderLocalScreenPrograms[key]) {
      borderLocalScreenPrograms[key] = twgl.createProgramInfo(gl, [vert, frag]);
    }
    return borderLocalScreenPrograms[key];
  }

  function makeBorderLocalSpriteFragCoordSource(fragmentSource) {
    if (!fragmentSource || fragmentSource.indexOf("gl_FragCoord") < 0) return fragmentSource;

    const defineBlock = `
#ifndef FANGAME_TOOLS_BORDER_LOCAL_SPRITE_FRAGCOORD
#define FANGAME_TOOLS_BORDER_LOCAL_SPRITE_FRAGCOORD
uniform highp vec2 u_borderMainScreenOffset;
highp vec4 fangameToolsLocalSpriteFragCoord() {
  return vec4(gl_FragCoord.xy - u_borderMainScreenOffset, gl_FragCoord.z, gl_FragCoord.w);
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
  let performanceMode = false;
  let applyScratchEffects = true;
  let modificationTarget = null;
  let spriteDirection = null;
  let spriteShaders = {};
  let shaderProtectedSprites = {};
  let recompiledShaders = {};
  let recompiledShadersBorderLocal = {};
  let skins = {};
  let textures = {};
  let renderShadersList = [];
  let renderSpriteShadersList = {};
  let blendList = {};
  let bufferInfo = {};
  let uniformOverrides = {};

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

  function hasActiveSpriteShaders() {
    if (spriteShaders && Object.keys(spriteShaders).length > 0) return true;
    const drawables = renderer && renderer._allDrawables ? renderer._allDrawables : {};
    for (const id of Object.keys(drawables)) {
      if (drawables[id] && drawables[id].spriteShader) return true;
    }
    return false;
  }

  function isShaderProtectedDrawable(drawableID) {
    return !!(shaderProtectedSprites && shaderProtectedSprites[drawableID]);
  }

  function hasShaderProtectedSprites() {
    if (!shaderProtectedSprites) return false;
    return Object.keys(shaderProtectedSprites).some(id => shaderProtectedSprites[id]);
  }

  function drawShaderProtectedSprites(targetFramebuffer) {
    if (!hasShaderProtectedSprites()) return;
    const gl = renderer._gl;
    twgl.bindFramebufferInfo(gl, targetFramebuffer || null);
    gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
    resetDrawableBlendState();
    renderer._drawThese(renderer._drawList, 'default', renderer._projection, {
      framebufferWidth: gl.canvas.width,
      framebufferHeight: gl.canvas.height,
      skipPrivateSkins: renderer._snapshotCallbacks.length > 0,
      filter: drawableID => isShaderProtectedDrawable(drawableID)
    });
    resetPostProcessState();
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
  // Measure X and Y against the real main-screen rectangle size.
  // Using min(u_res.x,u_res.y) made left/right lines too thick on widescreen/fullscreen.
  highp vec2 pixelScale = max(abs(u_borderScreenSize), vec2(1.0));
  highp vec2 pxDist = vec2(
    min(maskUV.x, 1.0 - maskUV.x) * pixelScale.x,
    min(maskUV.y, 1.0 - maskUV.y) * pixelScale.y
  );
  highp float distPx = min(pxDist.x, pxDist.y);
  highp float w = max(u_borderWidth, 0.0);

  return smoothstep(w + 1.0, max(w - 1.0, 0.0), distPx) * clamp(u_borderOpacity, 0.0, 1.0);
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
      stableBorderBlurProgram = twgl.createProgramInfo(gl, [stableBorderBlurVertex, stableBorderBlurFragment]);
    }
    return stableBorderBlurProgram;
  }

  function renderStableBorderBlur(inputTexture, outputFramebuffer) {
    resetPostProcessState();
    const program = getStableBorderBlurProgram();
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
      u_borderScreenSize: [borderMainRectForLine.w, borderMainRectForLine.h]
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
      return twgl.createProgramInfo(this._gl, [definesText + vert, definesText + frag]);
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
    renderer._shaderManager._shaderCache.default[0] = renderer._shaderManager._buildShader("default", 0);
  }
  installDefaultScratchClippingShader();


  function clearAllShadersAndBorderForStop() {
    clearShaderAutoRenderTimer();
    currentShader = null;
    renderShadersList = [];
    spriteShaders = {};
    shaderProtectedSprites = {};
    renderSpriteShadersList = {};
    textures = {};
    Object.values(renderer._allDrawables || {}).forEach(drawable => { if (drawable && drawable.spriteShader) delete drawable.spriteShader; // v16
    });
    bufferInfo = {};
    uniformOverrides = {};
    stableBorderBlur.enabled = false;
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
    Object.assign(uniforms, { sc_r0: !!drawable.rClip, sc_r1: [t.x - t.w, t.y - t.h], sc_r2: [t.x + t.w, t.y + t.h], sc_rdir: t.dir });
    if (drawable.irClipbox === undefined) drawable.irClipbox = { x: 0, y: 0, w: 0, h: 0, dir: 90 };
    if (drawable.irClip === undefined) drawable.irClip = false; t = drawable.irClipbox;
    Object.assign(uniforms, { sc_ir0: !!drawable.irClip, sc_ir1: [t.x - t.w, t.y - t.h], sc_ir2: [t.x + t.w, t.y + t.h], sc_irdir: t.dir });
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
    Object.assign(uniforms, { sc_stexwh: [drawable._skinScale[0], drawable._skinScale[1]], sc_spos: [drawable._position[0], drawable._position[1]], sc_scenter: [drawable.skin.rotationCenter[0], drawable.skin.rotationCenter[1]], sc_ssize: drawable.scale, sc_sdir: spriteDirection || drawable._direction });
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

  function compileShaderForSprite(shader) {
    if (!penPlus || shader == "____PEN_PLUS__NO__SHADER____") return;
    if (!penPlus.shaders[shader]) return;
    const event = penPlus.shaders[shader].projectData || penPlus.shaders[shader];
    try {
      let convertedVertex = (event.vertShader || event.vertexShader || event.vert || "").replaceAll(GL_POS_FINDER,"gl_Position = u_projectionMatrix * u_modelMatrix * vec4(a_position,0,1);");
      convertedVertex = convertedVertex.replaceAll(GL_POS_VAR,"vec2 a_position;");
      if (convertedVertex.includes("#version 300 es")) {
        convertedVertex = convertedVertex.replaceAll("#version 300 es","");
        convertedVertex = "#version 300 es\nuniform highp mat4 u_projectionMatrix; uniform highp mat4 u_modelMatrix;\n" + convertedVertex;
      } else {
        convertedVertex = "uniform highp mat4 u_projectionMatrix; uniform highp mat4 u_modelMatrix;\n" + convertedVertex;
      }
      const fragSource = event.fragShader || event.fragmentShader || event.frag || penPlus.shaders[shader].fragShader || penPlus.shaders[shader].fragmentShader;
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
  
  class extension {
    //Awesome. (Adapted from https://github.com/TurboWarp/scratch-render/blob/develop/src/RenderWebGL.js#L2056)
    advDrawThese (drawables, drawMode, projection, opts = {}) {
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
          const newShader = drawableShaderProgram
            ? drawableShaderProgram
            : renderer._shaderManager.getShader(drawMode, effectBits);

          if (renderer._regionId !== newShader) {
            renderer._doExitDrawRegion();
            renderer._regionId = newShader;
            currentShader = newShader;
            gl.useProgram(currentShader.program);
            twgl.setBuffersAndAttributes(gl, currentShader, renderer._bufferInfo);
            Object.assign(uniforms, { u_projectionMatrix: projection });
          }

          Object.assign(uniforms, drawable.skin.getUniforms(drawableScale), drawable.getUniforms());
          if (opts.extraUniforms) Object.assign(uniforms, opts.extraUniforms);

          if (drawableShader && drawableShaderProgram && penPlus && penPlus.programs && penPlus.programs[drawableShader]) {
            const pd = { ...(penPlus.programs[drawableShader].uniformDat || {}) };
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
      // No gl_FragCoord rewriting, no local u_res hacks: screen shaders are displayed like original Shaded.
      const needsBuiltinPost = stableBorderBlur.enabled;
      const needsStageBuffer = currentFrameBuffer || needsBuiltinPost;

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
      renderer._drawThese(renderer._drawList, 'default', renderer._projection, {
        framebufferWidth: gl.canvas.width,
        framebufferHeight: gl.canvas.height,
        skipPrivateSkins: snapshotRequested,
        filter: currentFrameBuffer
          ? drawableID => !isShaderProtectedDrawable(drawableID)
          : undefined
      });
      resetPostProcessState();
      if (snapshotRequested) {
        const snapshot = gl.canvas.toDataURL();
        renderer._snapshotCallbacks.forEach(cb => cb(snapshot));
        renderer._snapshotCallbacks = [];
        renderer.dirty = true;
      }

      let finalTextureForBorder = stageBuffer[0].attachments[0];

      // Screen shader display logic.
      // Border OFF: original Shaded full-screen shader path.
      // Border ON: run screen shaders in a local main-screen framebuffer first, then
      // compose that result back into the full canvas before the border pass.
      if (currentFrameBuffer) {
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
          // see v_texCoord/gl_FragCoord/u_res as the main screen workspace, not the whole border canvas.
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
          for (let ii = 0; ii < shaderCount; ++ii) {
            currentShader = renderShadersList[ii];
            if (!penPlus.programs[currentShader]) {
              parentExtension.resetBuffer();
              renderer.dirty = true;
              return;
            }

            const isLast = ii === shaderCount - 1;
            const inputIndex = ii % 2;
            const outputIndex = (ii + 1) % 2;

            if (isLast) {
              twgl.bindFramebufferInfo(gl, null);
            } else {
              twgl.resizeFramebufferInfo(
                gl,
                currentFrameBuffer[outputIndex],
                stageBufferAttachments,
                Scratch.Cast.toNumber(gl.canvas.width),
                Scratch.Cast.toNumber(gl.canvas.height)
              );
              resetPostProcessState();
              twgl.bindFramebufferInfo(gl, currentFrameBuffer[outputIndex]);
            }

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
          }

          drawShaderProtectedSprites(null);
          requestShaderAutoRender();
        }
      }

      if (needsBuiltinPost) {
        renderStableBorderBlur(finalTextureForBorder, null);
        requestShaderAutoRender();
      }

      if (shouldBeDirty) {
        requestShaderAutoRender();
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
      vm.runtime.on("PROJECT_LOADED", penPlus._setupExtensionStorage);
      penPlus._setupExtensionStorage();
      vm.runtime.on("PROJECT_LOADED", () => {
        const checkFrame = () => {
          window.requestAnimationFrame(checkFrame);
        }
        window.requestAnimationFrame(checkFrame);
        setTimeout(() => {
          Object.keys(penPlus.shaders).forEach(name => {
            compileShaderForSprite(name);
          })
        },500)
      });
      setTimeout(() => {
        if (penPlus) {
          Object.keys(penPlus.shaders).forEach(name => {
            compileShaderForSprite(name);
          })
        }
      },500)
      Scratch.vm.runtime.on("EXTENSION_ADDED", this.addSaveListeners);
      window.addEventListener("message", (event) => {
        let eventType = event.data.type;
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
              projectData: event.data.projectData,
              fragShader: event.data.fragShader,
              vertShader: event.data.vertShader,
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
          pps: {"blockDat": {}, "dynamicDat": {"dynamic_variables": [], "dynamic_myblocks": []}, "glsl": "#version 300 es\n// Undertale Fangame Tools 1.0 default shader: bg smoke\n// Type: Sprite shader / background shader\n// What it does:\n// - creates an animated smoke/noise background\n// - works best on a large sprite behind the game\n//\n// How to use:\n// 1. Click \"Add default shaders\".\n// 2. Run: compile [bg smoke] for sprite use.\n// 3. Put a large sprite behind everything.\n// 4. On that sprite, run: use [bg smoke] on myself.\n//\n// Useful tip:\n// - This shader does not need extra uniforms. It animates with project time.\n\nout highp vec4 fragColor;\n\nattribute highp vec4 a_position;\nattribute highp vec4 a_color;\nattribute highp vec2 a_texCoord;\n\nvarying highp vec4 v_color;\nvarying highp vec2 v_texCoord;\nvarying highp float v_depth;\n\nuniform highp float u_timer;\nuniform highp mat4 u_transform;\nuniform highp sampler2D u_skin;\nuniform mediump vec2 u_res;\n\nhighp float log10(highp float a) {\n  return log(a) / log(10.0);\n}\n\nhighp float eulernum(highp float a) {\n    return 2.718 * a;\n}\n\nhighp vec4 pcg4d(highp vec4 v)\n{\n    v = v * 1664525.0 + 1013904223.0;\n    v.x += v.y * v.w;\n    v.y += v.z * v.x;\n    v.z += v.x * v.y;\n    v.w += v.y * v.z;\n    v.x += v.z * v.w;\n    v.y += v.y * v.x;\n    v.z += v.x * v.w;\n    v.w += v.y * v.x;\n    return vec4(v);\n}\n\nhighp vec4 HSVToRGB(highp float hue, highp float saturation, highp float value, highp float a) {\n    highp float huePrime = mod(hue, 360.0);\n    highp float c = (value / 100.0) * (saturation / 100.0);\n    highp float x = c * (1.0 - abs(mod(huePrime / 60.0, 2.0) - 1.0));\n    highp float m = (value / 100.0) - c;\n    highp float r = 0.0;\n    highp float g = 0.0;\n    highp float b = 0.0;\n\n    if (huePrime >= 0.0 && huePrime < 60.0) {\n        r = c;\n        g = x;\n        b = 0.0;\n    } else if (huePrime >= 60.0 && huePrime < 120.0) {\n        r = x;\n        g = c;\n        b = 0.0;\n    } else if (huePrime >= 120.0 && huePrime < 180.0) {\n        r = 0.0;\n        g = c;\n        b = x;\n    } else if (huePrime >= 180.0 && huePrime < 240.0) {\n        r = 0.0;\n        g = x;\n        b = c;\n    } else if (huePrime >= 240.0 && huePrime < 300.0) {\n        r = x;\n        g = 0.0;\n        b = c;\n    } else if (huePrime >= 300.0 && huePrime < 360.0) {\n        r = c;\n        g = 0.0;\n        b = x;\n    }\n    r += m;\n    g += m;\n    b += m;\n    return vec4(r, g, b, a);\n}\n\nhighp vec4 rotation(highp vec4 invec4) {\n    return vec4(\n        (invec4.y) * u_transform[1][0] + (invec4.x) * u_transform[1][1],\n        (invec4.y) * u_transform[1][1] - (invec4.x) * u_transform[1][0],\n        invec4.zw\n    );\n}\n\n#define TIME (u_timer * 5.0)\n\nhighp vec2 hash22(highp vec2 x)\n{\n    return fract(sin(x * mat2(43.37862, 24.58974, 32.37621, 53.32761)) * 4534.3897);\n}\n\nhighp float hash12(highp vec2 x)\n{\n    return fract(sin(dot(x, vec2(43.37861, 34.58761))) * 342.538772);\n}\n\nhighp vec2 getCellPoint(highp vec2 cell)\n{\n    highp float time = TIME * (hash12(cell + 0.123) - 0.5) * 0.5;\n    highp float c = cos(time), s = sin(time);\n    highp vec2 hash = (hash22(cell) - 0.5) * mat2(c, s, -s, c) + 0.5;\n    return hash + cell;\n}\n\nhighp float getCellValue(highp vec2 cell)\n{\n    return hash12(cell);\n}\n\nhighp float makeSmooth(highp float x)\n{\n    highp float mouseX = (v_texCoord.x / u_res.x); // use v_texCoord.x as mouse.x analog\n    if (mouseX == 0.0) mouseX = 1.0 - (cos(u_timer * 0.5) * 0.5 + 0.5);\n    return mix(x * x * (3.0 - 2.0 * x), sqrt(x), mouseX);\n}\n\nhighp float modifiedVoronoiNoise12(highp vec2 uv)\n{\n    highp vec2 rootCell = floor(uv);\n    highp float value = 0.0;\n\n    for (highp float x = -1.0; x <= 1.0; x++)\n    {\n        for (highp float y = -1.0; y <= 1.0; y++)\n        {\n            highp vec2 cell = rootCell + vec2(x, y);\n            highp vec2 cellPoint = getCellPoint(cell);\n            highp float cellValue = getCellValue(cell);\n            highp float cellDist = distance(uv, cellPoint);\n            value += makeSmooth(clamp(1.0 - cellDist, 0.0, 1.0)) * cellValue;\n        }\n    }\n    return value * 0.5;\n}\n\nhighp float layeredNoise12(highp vec2 x)\n{\n    highp float sum = 0.0;\n    highp float maxValue = 0.0;\n\n    for (highp float i = 1.0; i <= 2.0; i *= 2.0)\n    {\n        highp float noise = modifiedVoronoiNoise12(x * i) / i;\n        sum += noise;\n        maxValue += 1.0 / i;\n    }\n\n    return sum / maxValue;\n}\n\nvoid fragment(){\n    highp vec2 uv = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.y;\n    highp vec2 stretchedUV = (gl_FragCoord.xy - 0.5 * u_res.xy) / u_res.xy;\n    highp float vignette = smoothstep(0.55, 0.0, length(stretchedUV));\n    uv.y -= TIME * 0.05;\n    uv *= 6.0;\n\n    highp vec3 navy = vec3(0.1, 0.1, 0.4);\n    highp vec3 red  = vec3(0.9, 0.1, 0.2);\n    highp vec3 violet = vec3(0.6, 0.2, 0.7);\n\n    highp float t = sin(TIME * 0.1 + uv.y * 0.2) * 0.5 + 0.5;\n    highp float t2 = sin(TIME * 0.1 + 0.6 + uv.y * 0.2) * 0.5 + 0.5;\n\n    highp vec3 col = mix(navy, red, t);\n    col = mix(col, violet, t * t);\n\n    highp vec3 col2 = mix(navy, red, t2);\n    col2 = mix(col2, violet, t2 * t2);\n\n    uv += layeredNoise12(uv);\n\n    highp float noise = layeredNoise12(uv);\n    noise *= vignette;\n    highp vec3 finalColor = mix(col, col2 * 0.2, 1.0 - noise * 2.0);\n    finalColor = smoothstep(-0.14, 1.1, finalColor);\n\n    fragColor = vec4(finalColor, 1.0);\n}//Vertex Shader\nvoid vertex() {\n  gl_Position = (rotation(a_position) + vec4(u_transform[0][2],u_transform[0][3],0,0)) * vec4(a_position.w * u_transform[0][0],a_position.w * -u_transform[0][1],1,1) - vec4(0,0,1,0);\n  v_color = a_color;\n  v_texCoord = a_texCoord;\n}", "isText": true, "savedVarState": {}}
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
          <h2>${t("tutorialStart", "Start")}</h2>
          <p>${t("tutorialStartText", "Undertale Fangame Tools gives you screen shaders, sprite shaders, border blur, blending tools and a few default effects. You can use it for battle screens, animated backgrounds, UI effects and full-screen post-processing.")}</p>
          <p>${t("tutorialStartText2", "Basic workflow: add or import a shader, choose where it renders, then adjust its uniforms.")}</p>

          <ol>
            <li>${t("tutorialStartStep1", "Open the Shader editor, import a .pps file, or press Add default shaders.")}</li>
            <li>${t("tutorialStartStep2", "Use a screen shader for full-screen effects, or a sprite shader for one object.")}</li>
            <li>${t("tutorialStartStep3", "Use uniform blocks to control strength, movement, colors, clipping or animation values.")}</li>
          </ol>

          <div class="note">${t("tutorialQuickNote", "Tip: compile sprite shaders once, not every frame. After compiling, you can reuse the shader on the sprite whenever you need it.")}</div>

          <hr>

          <h2>${t("tutorialScreen", "Screen shaders")}</h2>
          <p>${t("tutorialScreenText", "Screen shaders affect the whole stage after it is drawn.")}</p>
          <p>${t("tutorialScreenUse", "Use")} <span class="code">${t("tutorialScreenBlock", "use [shader] on the screen")}</span>.</p>
          <p>${t("tutorialScreenText2", "They are good for glow, color correction, screen distortion, blur, RGB split, battle effects, flashes and screen-wide transitions.")}</p>

          <h3>${t("tutorialScreenStacking", "Stacking screen shaders")}</h3>
          <p>${t("tutorialScreenStackingText", "When multi render is enabled, every screen shader is applied in order. This lets you combine effects, for example RGB split first and then a distortion shader.")}</p>

          <hr>

          <h2>${t("tutorialSprite", "Sprite shaders")}</h2>
          <p>${t("tutorialSpriteText", "Sprite shaders affect only one sprite, so they are good for effects on single objects.")}</p>
          <p>${t("tutorialSpriteUse", "First use")} <span class="code">${t("tutorialSpriteCompileBlock", "compile [shader] for sprite use")}</span>, ${t("tutorialSpriteThen", "then use")} <span class="code">${t("tutorialSpriteUseBlock", "use [shader] on myself")}</span>.</p>
          <p>${t("tutorialSpriteText2", "Good uses include animated backgrounds, aura effects, special enemies, UI layers, magic effects and character-specific visuals.")}</p>

          <div class="note">${t("tutorialSpriteNote", "For an animated background, put a large sprite behind the game and apply a sprite shader to it.")}</div>

          <hr>

          <h2>${t("tutorialDefaults", "Default shaders")}</h2>
          <p>${t("tutorialDefaultsText", "The Add default shaders button imports the bundled PPS shaders automatically.")}</p>

          <h3><span class="shader-name">rgb + bloom</span></h3>
          <p>${t("tutorialRGBBloom", "A screen shader for RGB split and glow. Useful uniforms: bloom, seperation and seperation_y.")}</p>

          <h3><span class="shader-name">screen offset</span></h3>
          <p>${t("tutorialScreenOffset", "A screen shader for distortion and offset effects. It also has optional clipping, so you can distort only part of the screen.")}</p>

          <h3><span class="shader-name">bg smoke</span></h3>
          <p>${t("tutorialBGSmoke", "A sprite shader made for animated background smoke. Compile it for sprite use, put it on a large background sprite, and place that sprite behind the game.")}</p>

          <hr>

          <h2>${t("tutorialProtection", "Shader protection")}</h2>
          <p>${t("tutorialProtectionText", "Shader protection keeps a sprite above screen effects. Use it for elements that should stay clear.")}</p>
          <p>${t("tutorialProtectionUse", "Use")} <span class="code">${t("tutorialProtectionBlock", "turn shader protection [on/off] on myself")}</span>.</p>
          <p>${t("tutorialProtectionExamples", "Good examples are dialogue portraits, UI buttons, icons, health bars and important foreground sprites.")}</p>

          <hr>

          <h2>${t("tutorialBorder", "Border blur")}</h2>
          <p>${t("tutorialBorderText", "Built-in border blur creates a main screen with a blurred outside area for fangame layouts.")}</p>
          <p>${t("tutorialBorderText2", "Stage size controls the main screen proportions. Separator width, opacity and color control the clean frame line between the game screen and the blurred border.")}</p>

          <h3>${t("tutorialBorderOrder", "Render order")}</h3>
          <p>${t("tutorialBorderOrderText", "Screen shaders run first, protected sprites are drawn after them, and the border blur is drawn last.")}</p>

          <hr>

          <h2>${t("tutorialUniforms", "Uniforms")}</h2>
          <p>${t("tutorialUniformsText", "Uniforms are live shader settings. A shader can expose numbers, vectors, textures and arrays.")}</p>
          <ul>
            <li>${t("tutorialUniformTip1", "Number uniforms are usually used for strength, speed, blur, brightness or offsets.")}</li>
            <li>${t("tutorialUniformTip2", "Vector uniforms are useful for positions, colors, sizes and directions.")}</li>
            <li>${t("tutorialUniformTip3", "Uniform names must match exactly. If a value does not change anything, check the spelling.")}</li>
          </ul>

          <hr>

          <h2>${t("tutorialPerformance", "Performance")}</h2>
          <p>${t("tutorialPerformanceText", "Shaders can be heavy, especially full-screen ones. Keep the auto-render FPS limit reasonable and avoid stacking too many effects on weak devices.")}</p>
          <ul>
            <li>${t("tutorialPerfTip1", "60 FPS is usually enough for animated shaders.")}</li>
            <li>${t("tutorialPerfTip2", "Use sprite shaders when only one object needs the effect.")}</li>
          </ul>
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
      overlay.style.width = "100%";
      overlay.style.height = "100%";
      overlay.style.background = "rgba(0,0,0,0.65)";
      overlay.style.zIndex = "100000";
      overlay.style.display = "flex";
      overlay.style.alignItems = "center";
      overlay.style.justifyContent = "center";
      overlay.style.fontFamily = "Arial, sans-serif";

      const modal = document.createElement("div");
      modal.style.width = "min(720px, 88vw)";
      modal.style.maxHeight = "82vh";
      modal.style.overflowY = "auto";
      modal.style.background = "#151515";
      modal.style.color = "#f4f4f4";
      modal.style.border = "2px solid rgba(255,255,255,0.25)";
      modal.style.borderRadius = "12px";
      modal.style.boxShadow = "0 18px 60px rgba(0,0,0,0.55)";
      modal.style.padding = "24px";
      modal.style.lineHeight = "1.5";

      const close = document.createElement("button");
      close.textContent = t("close", "Close");
      close.style.float = "right";
      close.style.cursor = "pointer";
      close.style.border = "0";
      close.style.borderRadius = "8px";
      close.style.padding = "8px 14px";
      close.style.background = "#ff6680";
      close.style.color = "white";
      close.style.fontWeight = "bold";
      close.onclick = () => document.body.removeChild(overlay);

      const content = document.createElement("div");
      content.innerHTML = `
        <h1 style="margin-top:0;">${t("aboutTitle", "Undertale Fangame Tools v1.0 Beta")}</h1>
        <p style="opacity:.8;margin-top:-8px;">${t("aboutCredits", "Credits")}</p>
        <div style="display:grid;gap:10px;margin-top:18px;">
          <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;"><b>${t("creditOriginal", "Original Shaded - Pen+ Group")}</b></div>
          <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;"><b>${t("creditExtra", "v8 alpha 3 Shaded Extra - by _DestrainJurY_")}</b></div>
          <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;"><b>${t("creditPost", "PostAIO (clipping) - Xxy_")}</b></div>
          <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;"><b>${t("creditBorder", "Original border shader and some new blending options - lolminnion0")}</b></div>
          <div style="background:rgba(255,255,255,.07);border-radius:10px;padding:12px 14px;"><b>${t("creditFangame", "Fangame Tools Extension by block18c")}</b></div>
        </div>
      `;

      modal.appendChild(close);
      modal.appendChild(content);
      overlay.appendChild(modal);
      overlay.onclick = (e) => {
        if (e.target === overlay) document.body.removeChild(overlay);
      };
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
      currentFrameBuffer = null;
      currentShader = null;
      renderShadersList = [];
      stableBorderBlur.enabled = false;
      for (const drawableID of Object.keys(spriteShaders)) delete spriteShaders[drawableID];
      for (const drawableID of Object.keys(renderSpriteShadersList)) delete renderSpriteShadersList[drawableID];
      for (const drawableID of Object.keys(textures)) delete textures[drawableID];
      for (const drawableID of Object.keys(bufferInfo)) delete bufferInfo[drawableID];
      renderer.dirty = true;
    }
    resetBuffer() {
      currentFrameBuffer = null;
      currentShader = null;
      renderShadersList = [];
      renderer.dirty = true;
    }
    setStageShaderAlt(args, util) {
      this.setStageShader(args, util);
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
        // Avoid duplicates because the same hat/script can run many times.
        if (!renderShadersList.includes(shader)) renderShadersList.push(shader);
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
      drawable.spriteShader = shader;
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
      if (shader == "____PEN_PLUS__NO__SHADER____") {
        delete spriteShaders[drawableID];
        renderer.dirty = true;
        return;
      }
      if (!penPlus.shaders[shader]) {
        delete spriteShaders[drawableID];
        renderer.dirty = true;
        return;
      }
      spriteShaders[drawableID] = shader;
      renderer.dirty = true;
      
      //Get the current sprite from stage.
      const drawable = renderer._allDrawables[drawableID];
      const drawableScale = drawable.scale;
      drawable.updateScale([
        200 / gl.canvas.width * renderer._nativeSize[0],
        200 / gl.canvas.height * renderer._nativeSize[1]
      ]);
      const imageData = renderer.extractDrawableScreenSpace(drawableID).imageData;
      skins[drawableID] = renderer.createBitmapSkin(imageData);
      renderer._allDrawables[drawableID].skin = renderer._allSkins[skins[drawableID]];
      drawable.updateScale(drawableScale);
      
      delete spriteShaders[drawableID];
      renderer.dirty = true;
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
      if (shader == "____PEN_PLUS__NO__SHADER____") {
        delete spriteShaders[DesiredID];
        renderer.dirty = true;
        return;
      }
      if (!penPlus.shaders[shader]) {
        delete spriteShaders[DesiredID];
        renderer.dirty = true;
        return;
      }
      spriteShaders[DesiredID] = shader;
      renderer.dirty = true;
    }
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
    clearClipbox({}, util) { const d = renderer._allDrawables[util.target.drawableID]; if (!d) return; d.rClip = d.irClip = d.oClip = d.ioClip = d.tClip = d.itClip = false; markDrawableDirty(util.target); }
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
      this.resetBuffer();
    }
    clearSpriteShader({}, util) {
      const drawableID = util.target.drawableID;
      if (skins[drawableID]) {
        for (const target of runtime.targets) {
          if (renderer._allDrawables[drawableID].skin.id == skins[drawableID]) target.updateAllDrawableProperties();
        }
        renderer.destroySkin(skins[drawableID]);
        skins[drawableID] = null;
      }
      delete spriteShaders[drawableID];
      delete renderSpriteShadersList[drawableID];
      delete textures[drawableID];
      if (renderer._allDrawables[drawableID]) delete renderer._allDrawables[drawableID].spriteShader;
      delete bufferInfo[drawableID];
      renderer.dirty = true;
    }
    setSetting({ setting, value }) {
      switch (setting) {
        case "apply scratch effects":
          applyScratchEffects = value == "on" ? true : false;
          break;
        
        case "performance mode":
          performanceMode = value == "on" ? true : false;
          break;
        
        case "multi render":
          multiRender = value == "on" ? true : false;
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
      const importshader = new Object();
      importshader[name] = {"projectData":{"blockDat":{},"dynamicDat":{"dynamic_variables":[],"dynamic_myblocks":[]},"glsl":"//It seems like you don't import shader form .pps file.So here is nothing to edit.If you want to edit shader here,you can import shader from .pps file.","isText":true},"vertShader":vert.replace(/\\n/g, '\r\n').replace(/\\t/g, "  "),"fragShader":frag.replace(/\\n/g, '\r\n').replace(/\\t/g, "  ")};
      if (penPlus) {
        Object.keys(importshader).forEach(shaderName => {
          if (!penPlus.shaders[shaderName]) {
            penPlus.saveShader(shaderName,{
              projectData: importshader[shaderName].projectData,
              vertShader: importshader[shaderName].vertShader,
              fragShader: importshader[shaderName].fragShader,
              name: shaderName
            });
          }
        });
        //Detect if the shader can be used.
        let testShader = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(testShader, importshader[name].vertShader);
        gl.compileShader(testShader);
        if (!gl.getShaderParameter(testShader, gl.COMPILE_STATUS)) {
          penPlus.deleteShader(name);
          alert(gl.getShaderInfoLog(testShader));
          return null;
        }
        testShader = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(testShader, importshader[name].fragShader);
        gl.compileShader(testShader);
        if (!gl.getShaderParameter(testShader, gl.COMPILE_STATUS)) {
          penPlus.deleteShader(name);
          alert(gl.getShaderInfoLog(testShader));
          return null;
        }
      }
    }
    importShaderFromPPS({ name, file }) {
      const glsl = JSON.parse(file).glsl.replace(/\\n/g, '\r\n').replace(/\\t/g, "  ");
      let vertexShader = glsl.includes("void vertex") ? glsl.replace(/\s*void\s+fragment\s*\(\)\s*\{[\s\S]*?\}/gm, "").replace(/void vertex/g,"void main").replace(/(gl_FragColor\.*[xyzw]*\s*[+*/-]*=.*;)/g, "").replace(/(gl_FragColor)/g, "vec4(1)").replace(/(gl_FragCoord)/g, "vec2(1)") : defaultVertexShader100;
      let fragmentShader = glsl.includes("void fragment") ? glsl.replace(/\s*void\s+vertex\s*\(\)\s*\{[\s\S]*?\}/gm, "").replace(/attribute.*;/g,"").replace(/void fragment/g,"void main").replace(/(gl_Position\.*[xyzw]*\s*[+*/-]*=.*;)/g, "").replace(/(gl_Position)/g, "vec4(1)").replace(/(v_color\.*[xyzw]*\s*[+*/-]*=.*;)/g, "") : defaultFragmentShader100;
      if (glsl.includes("#version 300 es")) {
        vertexShader = glsl.includes("void vertex") ? vertexShader.replace(/attribute/g,"in").replace(/varying/g,"out").replace(/layout.*\(.*location.*=.*\d\).*out.*;/g, "") : defaultVertexShader300;
        fragmentShader = glsl.includes("void fragment") ? fragmentShader.replace(/varying/g,"in").replace(/gl_FragColor/g,"fragColor") : defaultFragmentShader300;
      }
      const importshader = new Object();
      importshader[name] = {"projectData":{"blockDat":{},"dynamicDat":{"dynamic_variables":[],"dynamic_myblocks":[]},"glsl":glsl,"isText":true},"vertShader":vertexShader,"fragShader":fragmentShader};
      if (penPlus) {
        Object.keys(importshader).forEach(shaderName => {
          if (!penPlus.shaders[shaderName]) {
            penPlus.saveShader(shaderName,{
              projectData: importshader[shaderName].projectData,
              vertShader: importshader[shaderName].vertShader,
              fragShader: importshader[shaderName].fragShader,
              name: shaderName
            });
          }
        });
        //Detect if the shader can be used.
        let testShader = gl.createShader(gl.VERTEX_SHADER);
        gl.shaderSource(testShader, importshader[name].vertShader);
        gl.compileShader(testShader);
        if (!gl.getShaderParameter(testShader, gl.COMPILE_STATUS)) {
          penPlus.deleteShader(name);
          alert(gl.getShaderInfoLog(testShader));
          return null;
        }
        testShader = gl.createShader(gl.FRAGMENT_SHADER);
        gl.shaderSource(testShader, importshader[name].fragShader);
        gl.compileShader(testShader);
        if (!gl.getShaderParameter(testShader, gl.COMPILE_STATUS)) {
          penPlus.deleteShader(name);
          alert(gl.getShaderInfoLog(testShader));
          return null;
        }
      }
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
        return JSON.stringify(renderShadersList);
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
      const color = Scratch.Cast.toRgbColorObject(args.color)
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      ctx.font = args.font;
      const m = ctx.measureText(args.text);
      canvas.width = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
      canvas.height = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = args.font;
      ctx.fillStyle = `rgba(${color.r},${color.g},${color.b},${(color.a ?? 255) / 255})`;
      ctx.fillText(args.text, m.actualBoundingBoxLeft, m.fontBoundingBoxAscent);
      return twgl.createTexture(gl,{src:ctx.canvas,flipY:false});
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
      const allCurrentInstances = this._getShaderInstances(shader);
      if (targetKeys.length > 0 && targetKeys.length >= allCurrentInstances.length && allCurrentInstances.every(k => targetKeys.includes(k))) {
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
      
      targetKeys.forEach(key => {
        if (!uniformOverrides[key]) {
          uniformOverrides[key] = { ...penPlus.programs[shader].uniformDat };
          uniformOverrides[key][uniformName] = [...penPlus.programs[shader].uniformDat[uniformName]];
        } else if (uniformOverrides[key][uniformName] === penPlus.programs[shader].uniformDat[uniformName]) {
          uniformOverrides[key][uniformName] = [...penPlus.programs[shader].uniformDat[uniformName]];
        }
        updateArray(uniformOverrides[key]);
      });
      
      const allCurrentInstances = this._getShaderInstances(shader);
      if (targetKeys.length > 0 && targetKeys.length >= allCurrentInstances.length && allCurrentInstances.every(k => targetKeys.includes(k))) {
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
