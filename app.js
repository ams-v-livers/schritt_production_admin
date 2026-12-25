/* ============================================================
   SCHRITT PRODUCTION ADMIN
   localStorage test version
============================================================ */

const STORAGE_KEY =
  "schritt_production_admin_v3";


/* ============================================================
   TALENT COLORS

   既にカラーコードをこちらで持っているライバー。
   管理画面の「登録カラー」で使用します。
============================================================ */

const TALENT_COLORS = {

  sora: {
    main: "#ff9700",
    sub: "#ffc36e"
  },

  rin: {
    main: "#7a69ee",
    sub: "#b39bff"
  },

  mio: {
    main: "#ff8965",
    sub: "#f45a75"
  },

  ren: {
    main: "#4d91cb",
    sub: "#1b3a62"
  },

  luna: {
    main: "#d076d3",
    sub: "#6958cc"
  }

};


/* ============================================================
   COLOR PRESETS
============================================================ */

const BACKGROUND_PRESETS = {

  orange: {
    label: "ORANGE",
    main: "#ff9700",
    sub: "#ffc36e"
  },

  pink: {
    label: "PINK",
    main: "#ff7898",
    sub: "#ffc0cf"
  },

  purple: {
    label: "PURPLE",
    main: "#735ee9",
    sub: "#b498ff"
  },

  blue: {
    label: "BLUE",
    main: "#2b70aa",
    sub: "#163d70"
  },

  aqua: {
    label: "AQUA",
    main: "#4fb9ca",
    sub: "#a9ebef"
  },

  green: {
    label: "GREEN",
    main: "#72b891",
    sub: "#c4e7cc"
  },

  yellow: {
    label: "YELLOW",
    main: "#f0be3f",
    sub: "#ffe7a1"
  },

  red: {
    label: "RED",
    main: "#e65e5e",
    sub: "#ffaaa1"
  }

};


const DEFAULT_IMAGE_SETTINGS = {

  scale: 100,

  positionX: 50,

  positionY: 50,

  imageMode:
    "transparent"

};


const DEFAULT_BACKGROUND = {

  mode:
    "auto",

  main:
    "#ff9500",

  sub:
    "#ffb34d",

  preset:
    "orange",

  imageId:
    ""

};


/* ============================================================
   DEFAULT DATA
============================================================ */

const DEFAULT_DATA = {

  talents: [

    {

      id:
        "sora",

      colorKey:
        "sora",

      name:
        "SORA",

      reading:
        "ソラ",

      birthday:
        "08.08",

      type:
        "V",

      platforms: [
        "IRIAM"
      ],

      iriamGeneration:
        "1期生",

      message:
        "今日も楽しく配信中！",

      bio:
        "明るい雑談とリスナーとのコミュニケーションを中心に活動しています。",

      image:
        "",

      links: {

        X: "",

        IRIAM: "",

        TikTok: "",

        Mirrativ: "",

        YouTube: "",

        Twitch: ""

      },

      imageSettings: {
        ...DEFAULT_IMAGE_SETTINGS
      },

      background: {
        ...DEFAULT_BACKGROUND,
        mode:
          "auto"
      },

      published:
        true

    },


    {

      id:
        "rin",

      colorKey:
        "rin",

      name:
        "RIN",

      reading:
        "リン",

      birthday:
        "11.20",

      type:
        "V",

      platforms: [
        "Mirrativ"
      ],

      iriamGeneration:
        "",

      message:
        "ゲームと雑談が大好き！",

      bio:
        "ゲームや雑談を中心に活動しています。",

      image:
        "",

      links: {

        X: "",

        IRIAM: "",

        TikTok: "",

        Mirrativ: "",

        YouTube: "",

        Twitch: ""

      },

      imageSettings: {
        ...DEFAULT_IMAGE_SETTINGS
      },

      background: {
        ...DEFAULT_BACKGROUND,
        mode:
          "auto"
      },

      published:
        true

    },


    {

      id:
        "mio",

      colorKey:
        "mio",

      name:
        "MIO",

      reading:
        "ミオ",

      birthday:
        "09.21",

      type:
        "REAL",

      platforms: [
        "TikTok"
      ],

      iriamGeneration:
        "",

      message:
        "雑談・美容を中心に活動中。",

      bio:
        "TikTok LIVEで雑談・美容・ライフスタイルを中心に活動しています。",

      image:
        "",

      links: {

        X: "",

        IRIAM: "",

        TikTok: "",

        Mirrativ: "",

        YouTube: "",

        Twitch: ""

      },

      imageSettings: {
        ...DEFAULT_IMAGE_SETTINGS
      },

      background: {
        ...DEFAULT_BACKGROUND,
        mode:
          "auto"
      },

      published:
        true

    },


    {

      id:
        "ren",

      colorKey:
        "ren",

      name:
        "REN",

      reading:
        "レン",

      birthday:
        "03.14",

      type:
        "REAL",

      platforms: [
        "TikTok"
      ],

      iriamGeneration:
        "",

      message:
        "ゲーム・雑談配信中！",

      bio:
        "ゲーム・雑談・趣味を中心に活動しています。",

      image:
        "",

      links: {

        X: "",

        IRIAM: "",

        TikTok: "",

        Mirrativ: "",

        YouTube: "",

        Twitch: ""

      },

      imageSettings: {
        ...DEFAULT_IMAGE_SETTINGS
      },

      background: {
        ...DEFAULT_BACKGROUND,
        mode:
          "auto"
      },

      published:
        true

    },


    {

      id:
        "luna",

      colorKey:
        "luna",

      name:
        "LUNA",

      reading:
        "ルナ",

      birthday:
        "12.03",

      type:
        "V",

      platforms: [
        "IRIAM",
        "TikTok"
      ],

      iriamGeneration:
        "2期生",

      message:
        "歌と雑談で会いにきてね。",

      bio:
        "IRIAM・TikTokで雑談・歌・ショートコンテンツなどで活動しています。",

      image:
        "",

      links: {

        X: "",

        IRIAM: "",

        TikTok: "",

        Mirrativ: "",

        YouTube: "",

        Twitch: ""

      },

      imageSettings: {
        ...DEFAULT_IMAGE_SETTINGS
      },

      background: {
        ...DEFAULT_BACKGROUND,
        mode:
          "auto"
      },

      published:
        true

    }

  ],


  topLiver: {

    talentId:
      "mio",

    displayName:
      "MIO",

    message:
      "雑談・美容を中心に活動中。",

    image:
      "",

    liveUrl:
      "",

    published:
      true

  },


  news: [

    {

      id:
        "news-1",

      title:
        "公式サイトをリニューアルしました。",

      category:
        "NEWS",

      body:
        "しゅりっとプロダクション公式サイトをリニューアルしました。",

      date:
        "2026-12-01",

      image:
        "",

      url:
        "",

      published:
        true

    }

  ],


  events: [

    {

      id:
        "event-1",

      type:
        "office",

      platform:
        "",

      title:
        "事務所イベント サンプル",

      description:
        "所属ライバー向けの事務所イベントです。",

      startDate:
        "2026-12-10",

      endDate:
        "2026-12-20",

      status:
        "開催予定",

      image:
        "",

      url:
        "",

      published:
        true

    },


    {

      id:
        "event-2",

      type:
        "platform",

      platform:
        "IRIAM",

      title:
        "IRIAMイベント サンプル",

      description:
        "IRIAM向けプラットフォームイベントです。",

      startDate:
        "2026-12-15",

      endDate:
        "2026-12-22",

      status:
        "開催予定",

      image:
        "",

      url:
        "",

      published:
        true

    }

  ],


  uploads:
    [],


  backgrounds:
    []

};


let state = loadState();
let cmsRevision = null;
let cmsLastSavedState = null;
let cmsSaveInProgress = false;
let cmsImportCandidate = null;


let currentLiverFilter =
  "ALL";


let editorTempImage = "";
let editorImageRemoved = false;


let editorDetectedTransparency =
  null;


/* ============================================================
   HELPERS
============================================================ */

const $ =
  (
    selector,
    root = document
  ) =>
    root.querySelector(
      selector
    );


const $$ =
  (
    selector,
    root = document
  ) =>
    [
      ...root.querySelectorAll(
        selector
      )
    ];


function clone(value) {

  return JSON.parse(
    JSON.stringify(
      value
    )
  );

}


function normalizeState(raw) {

  const next =
    raw
    ||
    clone(
      DEFAULT_DATA
    );


  next.talents =
    Array.isArray(
      next.talents
    )
      ? next.talents
      : [];


  next.news =
    Array.isArray(
      next.news
    )
      ? next.news
      : [];


  next.events =
    Array.isArray(
      next.events
    )
      ? next.events
      : [];


  next.uploads =
    Array.isArray(
      next.uploads
    )
      ? next.uploads
      : [];


  next.backgrounds =
    Array.isArray(
      next.backgrounds
    )
      ? next.backgrounds
      : [];


  next.topLiver =
    next.topLiver
    ||
    clone(
      DEFAULT_DATA.topLiver
    );


  next.talents =
    next.talents.map(
      talent => ({

        ...talent,

        colorKey:
          talent.colorKey
          ||
          "",

        platforms:
          Array.isArray(
            talent.platforms
          )
            ? talent.platforms
            : [],

        links: {

          X: "",

          IRIAM: "",

          TikTok: "",

          Mirrativ: "",

          YouTube: "",

          Twitch: "",

          ...(
            talent.links
            ||
            {}
          )

        },

        imageSettings: {

          ...DEFAULT_IMAGE_SETTINGS,

          ...(
            talent.imageSettings
            ||
            {}
          )

        },

        background: {

          ...DEFAULT_BACKGROUND,

          ...(
            talent.background
            ||
            {}
          )

        }

      })
    );


  next.talents.forEach(t => {
    delete t.bio;
    for (const k of Object.keys(t.links || {})) if (t.links[k] === "#") t.links[k] = "";
  });
  if (next.topLiver?.liveUrl === "#") next.topLiver.liveUrl = "";
  for (const item of [...next.news, ...next.events]) if (item.url === "#") item.url = "";
  return next;

}


function loadState() {
  // Default data is never published automatically. The official HP's existing
  // content is imported after successful ADMIN authentication.
  return normalizeState(clone(DEFAULT_DATA));
}

async function saveState(message = "") {
  if (!cmsEnabled()) {
    alert("Supabaseが未設定のため保存できません。");
    return;
  }
  if (cmsSaveInProgress) {
    toast("保存処理中です。");
    return;
  }
  cmsSaveInProgress = true;
  $("#adminView")?.classList.add("cms-saving");
  try {
    const prepared = await cmsPrepareStateForStorage(state);
    cmsRevision = await cmsWritePrivateState(prepared, cmsRevision);
    state = normalizeState(prepared);
    cmsLastSavedState = clone(state);
    renderAll();
    toast(message || "保存しました。公式HPにも反映されます。");
  } catch (error) {
    console.error("CMS保存失敗", error);
    if (cmsLastSavedState) {
      state = normalizeState(clone(cmsLastSavedState));
      renderAll();
    }
    alert("保存できませんでした。変更は公開HPに反映されていません。\n" + (error.message || error));
  } finally {
    cmsSaveInProgress = false;
    $("#adminView")?.classList.remove("cms-saving");
  }
}


function uid(
  prefix = "item"
) {

  return (
    `${prefix}-`
    +
    Date.now()
    +
    "-"
    +
    Math.random()
      .toString(16)
      .slice(2)
  );

}


function esc(
  value = ""
) {

  return String(
    value
  )

    .replaceAll(
      "&",
      "&amp;"
    )

    .replaceAll(
      "<",
      "&lt;"
    )

    .replaceAll(
      ">",
      "&gt;"
    )

    .replaceAll(
      '"',
      "&quot;"
    )

    .replaceAll(
      "'",
      "&#039;"
    );

}


function getTalent(id) {

  return state.talents.find(
    talent =>
      talent.id === id
  );

}


function getTalentRegisteredColors(
  talent
) {

  return (

    talent?.colorKey

    &&

    TALENT_COLORS[
      talent.colorKey
    ]

  )

    ? TALENT_COLORS[
        talent.colorKey
      ]

    : null;

}


function getBackgroundImage(id) {

  return state.backgrounds.find(
    item =>
      item.id === id
  );

}


function getTalentBackground(
  talent
) {

  const bg = {

    ...DEFAULT_BACKGROUND,

    ...(
      talent?.background
      ||
      {}
    )

  };


  const registered =
    getTalentRegisteredColors(
      talent
    );


  if(
    bg.mode ===
    "image"
  ) {

    const selected =
      getBackgroundImage(
        bg.imageId
      );


    if(
      selected?.image
    ) {

      return {

        type:
          "image",

        value:
          selected.image

      };

    }

  }


  if(
    bg.mode ===
    "custom"
  ) {

    return {

      type:
        "gradient",

      value:
        `linear-gradient(
          145deg,
          ${bg.main || "#ff9500"},
          ${bg.sub || "#ffb34d"}
        )`

    };

  }


  if(
    bg.mode ===
    "preset"
  ) {

    const preset =
      BACKGROUND_PRESETS[
        bg.preset
      ]
      ||
      BACKGROUND_PRESETS.orange;


    return {

      type:
        "gradient",

      value:
        `linear-gradient(
          145deg,
          ${preset.main},
          ${preset.sub}
        )`

    };

  }


  if(
    bg.mode ===
    "none"
  ) {

    return {

      type:
        "gradient",

      value:
        "#f0f0f0"

    };

  }


  if(
    registered
  ) {

    return {

      type:
        "gradient",

      value:
        `linear-gradient(
          145deg,
          ${registered.main},
          ${registered.sub}
        )`

    };

  }


  const fallbackPreset =
    BACKGROUND_PRESETS[
      bg.preset
    ]
    ||
    BACKGROUND_PRESETS.orange;


  return {

    type:
      "gradient",

    value:
      `linear-gradient(
        145deg,
        ${fallbackPreset.main},
        ${fallbackPreset.sub}
      )`

  };

}


function stageBackgroundStyle(
  talent
) {

  const result =
    getTalentBackground(
      talent
    );


  if(
    result.type ===
    "image"
  ) {

    return (
      `background-image:url('${result.value}');`
      +
      `background-size:cover;`
      +
      `background-position:center;`
    );

  }


  return (
    `background:${result.value};`
  );

}


function typeLabel(type) {

  return type ===
    "V"

    ? "V CREATOR"

    : "REAL LIVER";

}


function formatDate(date) {

  return date

    ? date.replaceAll(
        "-",
        "."
      )

    : "未設定";

}


function badge(
  text,
  extra = ""
) {

  return `

    <span class="tag ${extra}">
      ${esc(text)}
    </span>

  `;

}


/* ============================================================
   STAGE
============================================================ */

function stageHtml(
  talent,
  imageOverride = null,
  showGrid = false
) {

  if(
    !talent
  ) {

    return "";

  }


  const settings = {

    ...DEFAULT_IMAGE_SETTINGS,

    ...(
      talent.imageSettings
      ||
      {}
    )

  };


  const image =

    imageOverride !== null

      ? imageOverride

      : talent.image;


  const isFull =
    settings.imageMode ===
    "full";


  const background =

    isFull

      ? `
        <div
          class="stage-background"
          style="background:#ececec;"
        ></div>
      `

      : `
        <div
          class="stage-background"
          style="${stageBackgroundStyle(talent)}"
        ></div>
      `;


  const imageHtml =

    image

      ? `

        <img
          class="
            stage-image
            ${
              isFull
                ? "full-image"
                : ""
            }
          "
          src="${image}"
          alt="${esc(
            talent.name
            ||
            ""
          )}"
          style="
            left:${Number(settings.positionX) || 50}%;
            top:${Number(settings.positionY) || 50}%;
            transform:
              translate(-50%,-50%)
              scale(${(Number(settings.scale) || 100) / 100});
          "
        >

      `

      : `

        <div class="stage-placeholder">

          ${esc(
            (
              talent.name
              ||
              "?"
            )
              .charAt(0)
            ||
            "?"
          )}

        </div>

      `;


  return `

    <div class="talent-stage">

      ${background}

      ${imageHtml}

      ${
        showGrid

          ? `
            <div class="stage-grid"></div>
          `

          : ""
      }

    </div>

  `;

}


/* ============================================================
   IMAGE
============================================================ */

async function fileToDataURL(
  file,
  maxSide = 1800,
  quality = 0.88
) {

  if(
    !file
  ) {

    return "";

  }


  const source =
    await new Promise(
      (
        resolve,
        reject
      ) => {

        const reader =
          new FileReader();


        reader.onload =
          () =>
            resolve(
              reader.result
            );


        reader.onerror =
          reject;


        reader.readAsDataURL(
          file
        );

      }
    );


  if(
    !file.type.startsWith(
      "image/"
    )
  ) {

    return source;

  }


  const image =
    await new Promise(
      (
        resolve,
        reject
      ) => {

        const img =
          new Image();


        img.onload =
          () =>
            resolve(
              img
            );


        img.onerror =
          reject;


        img.src =
          source;

      }
    );


  const scale =
    Math.min(

      1,

      maxSide /
      Math.max(
        image.width,
        image.height
      )

    );


  const canvas =
    document.createElement(
      "canvas"
    );


  canvas.width =
    Math.max(

      1,

      Math.round(
        image.width
        *
        scale
      )

    );


  canvas.height =
    Math.max(

      1,

      Math.round(
        image.height
        *
        scale
      )

    );


  const ctx =
    canvas.getContext(
      "2d"
    );


  ctx.drawImage(

    image,

    0,
    0,

    canvas.width,
    canvas.height

  );


  const outputType =

    file.type ===
    "image/png"

      ? "image/png"

      : "image/webp";


  return (

    outputType ===
    "image/png"

      ? canvas.toDataURL(
          outputType
        )

      : canvas.toDataURL(
          outputType,
          quality
        )

  );

}


/* ============================================================
   TRANSPARENCY
============================================================ */

async function detectTransparency(
  file
) {

  if(
    !file
    ||
    !file.type.startsWith(
      "image/"
    )
  ) {

    return false;

  }


  if(
    file.type ===
    "image/jpeg"

    ||

    file.type ===
    "image/jpg"
  ) {

    return false;

  }


  const url =
    URL.createObjectURL(
      file
    );


  try {

    const image =
      await new Promise(
        (
          resolve,
          reject
        ) => {

          const img =
            new Image();


          img.onload =
            () =>
              resolve(
                img
              );


          img.onerror =
            reject;


          img.src =
            url;

        }
      );


    const max =
      220;


    const ratio =
      Math.min(

        1,

        max /
        Math.max(
          image.width,
          image.height
        )

      );


    const canvas =
      document.createElement(
        "canvas"
      );


    canvas.width =
      Math.max(

        1,

        Math.round(
          image.width
          *
          ratio
        )

      );


    canvas.height =
      Math.max(

        1,

        Math.round(
          image.height
          *
          ratio
        )

      );


    const ctx =
      canvas.getContext(

        "2d",

        {
          willReadFrequently:
            true
        }

      );


    ctx.drawImage(

      image,

      0,
      0,

      canvas.width,
      canvas.height

    );


    const data =
      ctx.getImageData(

        0,
        0,

        canvas.width,
        canvas.height

      )
        .data;


    for(
      let i = 3;
      i < data.length;
      i += 4
    ) {

      if(
        data[i] <
        250
      ) {

        return true;

      }

    }


    return false;

  }

  catch(error) {

    return false;

  }

  finally {

    URL.revokeObjectURL(
      url
    );

  }

}


/* ============================================================
   UPLOAD MEMORY
============================================================ */

function rememberUpload(
  label,
  image,
  usage
) {

  if(
    !image
  ) {

    return;

  }


  state.uploads.unshift({

    id:
      uid(
        "img"
      ),

    label,

    image,

    usage,

    createdAt:
      new Date()
        .toISOString()

  });


  state.uploads =
    state.uploads.slice(
      0,
      40
    );

}


/* ============================================================
   AUTH
============================================================ */

function showLogin() {
  $("#cmsSetupView")?.classList.add("hidden");

  $("#loginView")
    .classList
    .remove(
      "hidden"
    );


  $("#adminView")
    .classList
    .add(
      "hidden"
    );

}


function showAdmin() {
  $("#cmsSetupView")?.classList.add("hidden");

  $("#loginView")
    .classList
    .add(
      "hidden"
    );


  $("#adminView")
    .classList
    .remove(
      "hidden"
    );


  renderAll();

}


function cmsSetImportCandidate(raw, source) {
  if (!raw || typeof raw !== "object" ||
      !["talents","news","events"].every(k => Array.isArray(raw[k])) ||
      !["talents","news","events","uploads","backgrounds"].every(k =>
        raw[k] == null || (Array.isArray(raw[k]) &&
          raw[k].every(item => item && typeof item === "object" && !Array.isArray(item)))))
    throw new Error("ADMINのバックアップデータ形式ではありません。");
  cmsImportCandidate = clone(raw);
  $("#cmsSetupSource").textContent = source + " / ライバー " + raw.talents.length +
    "名 / NEWS " + raw.news.length + "件 / イベント " + raw.events.length +
    "件 / 登録画像 " + (raw.uploads || []).length + "件 / 背景 " + (raw.backgrounds || []).length + "件";
  $("#cmsSetupNames").textContent = raw.talents.map(t => t.name || "名称未設定").join(" / ");
  $("#cmsSetupBackup").disabled = false;
  $("#cmsSetupImport").disabled = false;
  $("#cmsSetupStatus").textContent = "内容を確認し、先にバックアップを保存してください。";
}
function cmsDownloadBackup(raw) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(raw,null,2)], {type:"application/json"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "schritt-admin-backup-" + new Date().toISOString().slice(0,10) + ".json";
  document.body.appendChild(link); link.click(); link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
function cmsShowFirstSetup() {
  cmsImportCandidate = null;
  $("#loginView").classList.add("hidden");
  $("#adminView").classList.add("hidden");
  $("#cmsSetupView").classList.remove("hidden");
  $("#cmsSetupBackup").disabled = true;
  $("#cmsSetupImport").disabled = true;
  $("#cmsSetupNames").textContent = "";
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) {
      cmsSetImportCandidate(JSON.parse(stored), "このブラウザに保存されていたADMINデータ");
      return;
    }
    $("#cmsSetupSource").textContent = "このブラウザに既存ADMINデータが見つかりません。";
    $("#cmsSetupStatus").textContent = "以前のADMINを使ったブラウザでログインするか、バックアップJSONを選択してください。";
  } catch (error) {
    $("#cmsSetupSource").textContent = "既存ADMINデータを読み込めませんでした。";
    $("#cmsSetupStatus").textContent = error.message || String(error);
  }
}
async function cmsImportInitialState() {
  if (cmsSaveInProgress || !cmsImportCandidate || cmsRevision !== null) return;
  if (!confirm("表示中のデータをSupabaseに初回登録します。公開設定がONの情報は公開用データにも保存されます。よろしいですか？")) return;
  cmsSaveInProgress = true;
  const controls = $$("#cmsSetupView button, #cmsSetupView input");
  controls.forEach(el => el.disabled = true);
  $("#cmsSetupStatus").textContent = "画像をアップロードし、初回データを保存しています。画面を閉じないでください。";
  try {
    await cmsAssertEditor();
    if (await cmsReadPrivateState()) throw new Error("既に他の運営が初回登録しました。再ログインしてください。");
    const prepared = await cmsPrepareStateForStorage(normalizeState(clone(cmsImportCandidate)));
    cmsRevision = await cmsWritePrivateState(prepared, null);
    state = normalizeState(prepared);
    cmsLastSavedState = clone(state);
    cmsImportCandidate = null;
    $(".connection-status").textContent = "SUPABASE CONNECTED";
    showAdmin();
    alert("初回登録が完了しました。旧ブラウザデータは削除していません。");
  } catch (error) {
    console.error("初回登録失敗",error);
    $("#cmsSetupStatus").textContent = "初回登録できませんでした。既存ブラウザデータは保持しています。 " + (error.message || error);
  } finally {
    cmsSaveInProgress = false;
    controls.forEach(el => el.disabled = false);
    $("#cmsSetupBackup").disabled = !cmsImportCandidate;
    $("#cmsSetupImport").disabled = !cmsImportCandidate;
  }
}

async function initAuth() {
  showLogin();
  const messageNode = $("#loginMessage");
  if (!cmsEnabled()) {
    messageNode.textContent = "Supabase未設定：cms-config.jsにURLと公開キーを設定してください。";
    return;
  }
  try {
    const session = await cmsSession();
    if (!session) return;
    await cmsAssertEditor();
    const record = await cmsReadPrivateState();
    cmsRevision = record?.revision ?? null;
    if (!record) { cmsShowFirstSetup(); return; }
    state = normalizeState(clone(record.content));
    cmsLastSavedState = clone(state);
    $(".connection-status").textContent = "SUPABASE CONNECTED";
    showAdmin();
  } catch (error) {
    console.error("CMS認証失敗", error);
    messageNode.textContent = "管理者ログインを確認できません：" + (error.message || error);
    showLogin();
  }
}


/* ============================================================
   PANEL/* ============================================================
   PANEL
============================================================ */

function setPanel(name) {

  $$(".panel")
    .forEach(
      panel =>
        panel.classList.remove(
          "active"
        )
    );


  $$(".side-link")
    .forEach(
      button =>
        button.classList.remove(
          "active"
        )
    );


  $(
    `#panel-${name}`
  )
    ?.classList
    .add(
      "active"
    );


  $(
    `[data-panel="${name}"]`
  )
    ?.classList
    .add(
      "active"
    );


  const titles = {

    dashboard: "ダッシュボード",
    livers: "ライバー管理",
    top: "月間TOPライバー",
    news: "ニュース管理",
    office: "事務所内イベント",
    platform: "PFイベント",
    images: "画像管理"

  };


  $("#pageTitle")
    .textContent =
      titles[name]
      ||
      "ADMIN";

}


/* ============================================================
   MODAL
============================================================ */

function openModal(
  html,
  wide = false
) {

  $("#modalBody")
    .innerHTML =
      html;


  $("#modalCard")
    .classList
    .toggle(
      "wide",
      wide
    );


  $("#modal")
    .classList
    .remove(
      "hidden"
    );


  document.body
    .classList
    .add(
      "modal-open"
    );

}


function closeModal() {

  $("#modal")
    .classList
    .add(
      "hidden"
    );


  $("#modalBody")
    .innerHTML =
      "";


  document.body
    .classList
    .remove(
      "modal-open"
    );


  editorTempImage = "";
  editorImageRemoved = false;
  editorDetectedTransparency = null;

}


/* ============================================================
   DASHBOARD
============================================================ */

function renderDashboard() {

  $("#statLivers")
    .textContent =
      state.talents.length;


  $("#statPublished")
    .textContent =
      state.talents.filter(
        item =>
          item.published
      ).length;


  $("#statNews")
    .textContent =
      state.news.length;


  $("#statEvents")
    .textContent =
      state.events.length;


  const top =
    getTalent(
      state.topLiver
        .talentId
    );


  if(
    !top
  ) {

    $("#dashboardTop")
      .innerHTML =
        `
          <div class="empty-state">
            TOPライバーが未設定です。
          </div>
        `;


    return;

  }


  const previewTalent = {

    ...top,

    image:
      state.topLiver.image
      ||
      top.image

  };


  $("#dashboardTop")
    .innerHTML = `

      <div class="dashboard-top-visual">

        ${stageHtml(
          previewTalent
        )}

      </div>


      <div class="dashboard-top-copy">

        <span class="mini-label">
          MONTHLY TOP LIVER
        </span>


        <h3>

          ${esc(
            state.topLiver
              .displayName
            ||
            top.name
          )}

        </h3>


        <p>

          ${esc(
            state.topLiver
              .message
            ||
            top.message
            ||
            ""
          )}

        </p>


        <div class="tag-row">

          ${
            top.platforms

              .map(
                platform =>
                  badge(
                    platform
                  )
              )

              .join("")
          }


          ${
            top.platforms
              .includes(
                "IRIAM"
              )

            &&
            top.iriamGeneration

              ? badge(
                  `IRIAM ${top.iriamGeneration}`,
                  "orange"
                )

              : ""
          }

        </div>

      </div>

    `;

}


/* ============================================================
   LIVER FILTER
============================================================ */

function matchesLiverFilter(
  talent,
  filter
) {

  if(
    filter ===
    "ALL"
  ) {

    return true;

  }


  if(
    filter ===
    "V"
  ) {

    return (
      talent.type ===
      "V"
    );

  }


  if(
    filter ===
    "REAL"
  ) {

    return (
      talent.type ===
      "REAL"
    );

  }


  return talent.platforms
    .includes(
      filter
    );

}


function renderLiverFilters() {

  const filters = [

    [
      "ALL",
      "ALL"
    ],

    [
      "IRIAM",
      "IRIAM"
    ],

    [
      "TikTok",
      "TikTok"
    ],

    [
      "Mirrativ",
      "Mirrativ"
    ],

    [
      "V",
      "V CREATOR"
    ],

    [
      "REAL",
      "REAL LIVER"
    ]

  ];


  $("#liverFilters")
    .innerHTML =

      filters

        .map(
          (
            [
              value,
              label
            ]
          ) => `

            <button
              class="
                filter-chip
                ${
                  currentLiverFilter
                  ===
                  value

                    ? "active"

                    : ""
                }
              "
              data-liver-filter="${value}"
            >
              ${label}
            </button>

          `
        )

        .join("");

}


/* ============================================================
   LIVER LIST
============================================================ */

function renderLivers() {

  renderLiverFilters();


  const list =
    state.talents.filter(
      talent =>
        matchesLiverFilter(
          talent,
          currentLiverFilter
        )
    );


  $("#liverGrid")
    .innerHTML =

      list.length

        ? list

            .map(
              talent => `

                <article
                  class="
                    liver-card
                    ${
                      talent.published
                        ? ""
                        : "is-hidden"
                    }
                  "
                >

                  <div class="liver-card-visual">

                    ${stageHtml(
                      talent
                    )}

                    <span class="type-pill">

                      ${typeLabel(
                        talent.type
                      )}

                    </span>

                    <span
                      class="
                        publish-dot
                        ${
                          talent.published
                            ? "on"
                            : "off"
                        }
                      "
                    >

                      ${
                        talent.published
                          ? "公開"
                          : "非公開"
                      }

                    </span>

                  </div>


                  <div class="liver-card-body">

                    <h3>

                      ${esc(
                        talent.name
                      )}

                    </h3>

                    <small>

                      ${esc(
                        talent.reading
                      )}

                    </small>

                    <p>

                      ${esc(
                        talent.message || ""
                      )}

                    </p>


                    <div class="tag-row">

                      ${
                        talent.platforms
                          .includes(
                            "IRIAM"
                          )

                        &&
                        talent.iriamGeneration

                          ? badge(
                              `IRIAM ${talent.iriamGeneration}`,
                              "orange"
                            )

                          : ""
                      }


                      ${
                        talent.platforms

                          .map(
                            platform =>
                              badge(
                                platform
                              )
                          )

                          .join("")
                      }

                    </div>


                    <div class="card-actions">

                      <button
                        class="ghost-button"
                        data-edit-liver="${talent.id}"
                      >
                        編集
                      </button>

                      <button
                        class="ghost-button"
                        data-toggle-liver="${talent.id}"
                      >

                        ${
                          talent.published
                            ? "非公開"
                            : "公開"
                        }

                      </button>

                      <button
                        class="danger-button"
                        data-delete-liver="${talent.id}"
                      >
                        削除
                      </button>

                    </div>

                  </div>

                </article>

              `
            )

            .join("")

        : `
          <div class="empty-state">
            該当するライバーはいません。
          </div>
        `;

}


/* ============================================================
   TOP LIVER
============================================================ */

function renderTopPanel() {

  const top =
    state.topLiver;


  const talent =
    getTalent(
      top.talentId
    );


  const options =
    state.talents

      .map(
        item => `

          <option
            value="${item.id}"

            ${
              item.id ===
              top.talentId

                ? "selected"

                : ""
            }
          >
            ${esc(
              item.name
            )}
          </option>

        `
      )

      .join("");


  const previewTalent =

    talent

      ? {

          ...talent,

          image:
            top.image
            ||
            talent.image

        }

      : null;


  $("#topPanelContent")
    .innerHTML = `

      <div class="two-pane">


        <form
          id="topForm"
          class="editor-card form-grid"
        >

          <div class="editor-head">

            <div>

              <span class="mini-label">
                MONTHLY UPDATE
              </span>

              <h3>
                TOP LIVER
              </h3>

            </div>


            <label class="switch-row">

              <input
                id="topPublished"
                type="checkbox"
                ${
                  top.published
                    ? "checked"
                    : ""
                }
              >

              <span>
                公開
              </span>

            </label>

          </div>


          <label>

            <span>
              TOPライバーを選択
            </span>

            <select
              id="topTalentId"
              required
            >
              ${options}
            </select>

          </label>


          <label>

            <span>
              TOPで表示する名前
            </span>

            <input
              id="topDisplayName"
              maxlength="40"
              value="${
                esc(
                  top.displayName
                  ||
                  ""
                )
              }"
            >

          </label>


          <label>

            <span>
              TOP用一言
            </span>

            <input
              id="topMessage"
              maxlength="40"
              value="${
                esc(
                  top.message
                  ||
                  ""
                )
              }"
            >

          </label>


          <label>

            <span>
              LIVE URL
            </span>

            <input
              id="topLiveUrl"
              type="url"
              placeholder="https://"
              value="${
                esc(
                  top.liveUrl
                  ||
                  ""
                )
              }"
            >

          </label>


          <label>

            <span>
              TOP専用画像
            </span>

            <input
              id="topImageInput"
              type="file"
              accept="image/*"
            >

            <small class="help">
              未設定の場合はプロフィール画像を使用します。背景・表示位置は選択したライバーの個別設定を使用します。
            </small>

          </label>


          <div class="form-actions">

            <button
              class="primary-button"
              type="submit"
            >
              TOPライバーを保存 ✦
            </button>

            ${
              top.image

                ? `
                  <button
                    id="removeTopImage"
                    class="ghost-button"
                    type="button"
                  >
                    画像を解除
                  </button>
                `

                : ""
            }

          </div>

        </form>


        <div class="preview-card">

          <span class="mini-label">
            PREVIEW
          </span>

          <div class="top-preview-visual">

            ${
              previewTalent

                ? stageHtml(
                    previewTalent
                  )

                : `
                  <div class="empty-state">
                    未設定
                  </div>
                `
            }

          </div>


          <div class="top-preview-copy">

            <div class="tag-row">

              ${
                talent

                  ? talent.platforms

                      .map(
                        platform =>
                          badge(
                            platform
                          )
                      )

                      .join("")

                  : ""
              }

            </div>


            <h3>

              ${esc(
                top.displayName
                ||
                talent?.name
                ||
                "未設定"
              )}

            </h3>


            <p>

              ${esc(
                top.message
                ||
                talent?.message
                ||
                ""
              )}

            </p>

          </div>

        </div>

      </div>

    `;


  $("#topForm")
    ?.addEventListener(
      "submit",
      saveTopForm
    );


  $("#topTalentId")
    ?.addEventListener(
      "change",
      event => {

        const selected =
          getTalent(
            event.target.value
          );


        state.topLiver
          .talentId =
            event.target.value;


        if(
          selected
        ) {

          state.topLiver
            .displayName =
              selected.name;


          state.topLiver
            .message =
              selected.message
              ||
              "";

        }


        renderTopPanel();

      }
    );


  $("#removeTopImage")
    ?.addEventListener(
      "click",
      () => {

        state.topLiver
          .image =
            "";


        saveState(
          "TOP画像を解除しました"
        );

      }
    );

}


async function saveTopForm(
  event
) {

  event.preventDefault();


  const file =
    $("#topImageInput")
      .files[0];


  let image =
    state.topLiver
      .image;


  if(
    file
  ) {

    image =
      await fileToDataURL(
        file
      );


    rememberUpload(

      "TOP画像",

      image,

      "TOP LIVER"

    );

  }


  state.topLiver = {

    talentId:
      $("#topTalentId")
        .value,

    displayName:
      $("#topDisplayName")
        .value
        .trim(),

    message:
      $("#topMessage")
        .value
        .trim(),

    liveUrl:
      $("#topLiveUrl")
        .value
        .trim(),

    image,

    published:
      $("#topPublished")
        .checked

  };


  saveState(
    "TOPライバーを保存しました"
  );

}


/* ============================================================
   NEWS
============================================================ */

function renderNews() {

  const items =
    [
      ...state.news
    ]

      .sort(
        (
          a,
          b
        ) =>
          (
            b.date
            ||
            ""
          )
            .localeCompare(
              a.date
              ||
              ""
            )
      );


  $("#newsList")
    .innerHTML =

      items.length

        ? items

            .map(
              item => `

                <article class="list-card">

                  <div class="list-thumb">

                    ${
                      item.image

                        ? `
                          <img
                            src="${item.image}"
                            alt=""
                          >
                        `

                        : "N"
                    }

                  </div>


                  <div class="list-main">

                    <div class="tag-row">

                      ${
                        badge(
                          item.category
                          ||
                          "NEWS",
                          "orange"
                        )
                      }

                      ${
                        badge(
                          formatDate(
                            item.date
                          )
                        )
                      }

                      ${
                        badge(

                          item.published
                            ? "公開"
                            : "非公開",

                          item.published
                            ? "green"
                            : "gray"

                        )
                      }

                    </div>


                    <h3>

                      ${esc(
                        item.title
                      )}

                    </h3>


                    <p>

                      ${esc(
                        item.body
                        ||
                        ""
                      )}

                    </p>

                  </div>


                  <div class="list-actions">

                    <button
                      class="ghost-button"
                      data-edit-news="${item.id}"
                    >
                      編集
                    </button>

                    <button
                      class="ghost-button"
                      data-toggle-news="${item.id}"
                    >

                      ${
                        item.published
                          ? "非公開"
                          : "公開"
                      }

                    </button>

                    <button
                      class="danger-button"
                      data-delete-news="${item.id}"
                    >
                      削除
                    </button>

                  </div>

                </article>

              `
            )

            .join("")

        : `
          <div class="empty-state">
            NEWSはまだありません。
          </div>
        `;

}


/* ============================================================
   EVENTS
============================================================ */

function renderEvents(
  type
) {

  const target =

    type ===
    "office"

      ? $("#officeEventList")

      : $("#platformEventList");


  const items =
    state.events

      .filter(
        event =>
          event.type ===
          type
      )

      .sort(
        (
          a,
          b
        ) =>
          (
            b.startDate
            ||
            ""
          )
            .localeCompare(
              a.startDate
              ||
              ""
            )
      );


  target.innerHTML =

    items.length

      ? items

          .map(
            item => `

              <article class="list-card">

                <div class="list-thumb event-thumb">

                  ${
                    item.image

                      ? `
                        <img
                          src="${item.image}"
                          alt=""
                        >
                      `

                      : "E"
                  }

                </div>


                <div class="list-main">

                  <div class="tag-row">

                    ${
                      badge(

                        type ===
                        "office"

                          ? "OFFICE"

                          : (
                              item.platform
                              ||
                              "PF"
                            ),

                        type ===
                        "office"

                          ? "orange"

                          : ""

                      )
                    }

                    ${
                      badge(
                        item.status
                        ||
                        "開催予定"
                      )
                    }

                    ${
                      badge(

                        item.published
                          ? "公開"
                          : "非公開",

                        item.published
                          ? "green"
                          : "gray"

                      )
                    }

                  </div>


                  <h3>

                    ${esc(
                      item.title
                    )}

                  </h3>


                  <p>

                    ${esc(
                      formatDate(
                        item.startDate
                      )
                    )}

                    -

                    ${esc(
                      formatDate(
                        item.endDate
                      )
                    )}

                  </p>


                  <p>

                    ${esc(
                      item.description
                      ||
                      ""
                    )}

                  </p>

                </div>


                <div class="list-actions">

                  <button
                    class="ghost-button"
                    data-edit-event="${item.id}"
                  >
                    編集
                  </button>

                  <button
                    class="ghost-button"
                    data-toggle-event="${item.id}"
                  >

                    ${
                      item.published
                        ? "非公開"
                        : "公開"
                    }

                  </button>

                  <button
                    class="danger-button"
                    data-delete-event="${item.id}"
                  >
                    削除
                  </button>

                </div>

              </article>

            `
          )

          .join("")

      : `
        <div class="empty-state">
          イベントはまだありません。
        </div>
      `;

}


/* ============================================================
   BACKGROUND LIBRARY
============================================================ */

function renderBackgroundLibrary() {

  $("#backgroundLibrary")
    .innerHTML =

      state.backgrounds.length

        ? state.backgrounds

            .map(
              item => `

                <article class="background-card">

                  <div class="background-card-visual">

                    <img
                      src="${item.image}"
                      alt=""
                    >

                  </div>


                  <div class="background-card-copy">

                    <span>
                      BACKGROUND
                    </span>

                    <strong>

                      ${esc(
                        item.name
                      )}

                    </strong>


                    <div class="background-card-actions">

                      <button
                        class="danger-button"
                        data-delete-background="${item.id}"
                      >
                        削除
                      </button>

                    </div>

                  </div>

                </article>

              `
            )

            .join("")

        : `
          <div class="empty-state">
            背景画像はまだありません。<br>
            「＋ ADD BACKGROUND」から追加できます。
          </div>
        `;

}


/* ============================================================
   IMAGE LIBRARY
============================================================ */

function renderImages() {

  const derived =
    [];


  state.talents
    .forEach(
      talent => {

        if(
          talent.image
        ) {

          derived.push({

            label:
              talent.name,

            image:
              talent.image,

            usage:
              "PROFILE"

          });

        }

      }
    );


  if(
    state.topLiver.image
  ) {

    derived.push({

      label:
        "TOP LIVER",

      image:
        state.topLiver.image,

      usage:
        "TOP"

    });

  }


  state.news
    .forEach(
      item => {

        if(
          item.image
        ) {

          derived.push({

            label:
              item.title,

            image:
              item.image,

            usage:
              "NEWS"

          });

        }

      }
    );


  state.events
    .forEach(
      item => {

        if(
          item.image
        ) {

          derived.push({

            label:
              item.title,

            image:
              item.image,

            usage:
              "EVENT"

          });

        }

      }
    );


  const uploads = [

    ...state.uploads,

    ...derived

  ];


  $("#imageLibrary")
    .innerHTML =

      uploads.length

        ? uploads

            .map(
              (
                item,
                index
              ) => `

                <article class="image-card">

                  <div class="image-card-visual">

                    <img
                      src="${item.image}"
                      alt=""
                    >

                  </div>


                  <div class="image-card-copy">

                    <span>

                      ${esc(
                        item.usage
                        ||
                        "IMAGE"
                      )}

                    </span>

                    <strong>

                      ${esc(
                        item.label
                        ||
                        `IMAGE ${index + 1}`
                      )}

                    </strong>

                  </div>

                </article>

              `
            )

            .join("")

        : `
          <div class="empty-state">
            アップロード画像はまだありません。
          </div>
        `;

}


/* ============================================================
   RENDER ALL
============================================================ */

function renderAll() {

  renderDashboard();

  renderLivers();

  renderTopPanel();

  renderNews();

  renderEvents(
    "office"
  );

  renderEvents(
    "platform"
  );

  renderBackgroundLibrary();

  renderImages();

}


/* ============================================================
   PLATFORM CHECKBOX
============================================================ */

function platformCheckboxes(
  selected = []
) {

  return [

    "IRIAM",

    "TikTok",

    "Mirrativ",

    "YouTube",

    "Twitch"

  ]

    .map(
      platform => `

        <label class="check-chip">

          <input
            type="checkbox"
            name="platforms"
            value="${platform}"
            ${
              selected.includes(
                platform
              )
                ? "checked"
                : ""
            }
          >

          <span>
            ${platform}
          </span>

        </label>

      `
    )

    .join("");

}


/* ============================================================
   PRESET
============================================================ */

function presetCards(
  currentPreset
) {

  return Object.entries(
    BACKGROUND_PRESETS
  )

    .map(
      (
        [
          key,
          preset
        ]
      ) => `

        <button
          type="button"
          class="
            preset-card
            ${
              currentPreset ===
              key

                ? "active"

                : ""
            }
          "
          data-preset-key="${key}"
        >

          <div
            class="preset-swatch"
            style="
              background:
              linear-gradient(
                145deg,
                ${preset.main},
                ${preset.sub}
              );
            "
          ></div>

          <span>
            ${preset.label}
          </span>

        </button>

      `
    )

    .join("");

}


/* ============================================================
   BACKGROUND IMAGE CHOICE
============================================================ */

function backgroundImageChoices(
  currentId
) {

  if(
    !state.backgrounds.length
  ) {

    return `
      <div class="empty-state">
        背景画像がありません。IMAGEページから追加してください。
      </div>
    `;

  }


  return state.backgrounds

    .map(
      item => `

        <button
          type="button"
          class="
            background-choice
            ${
              currentId ===
              item.id

                ? "active"

                : ""
            }
          "
          data-background-image-id="${item.id}"
        >

          <div
            class="background-choice-thumb"
            style="
              background-image:
              url('${item.image}')
            "
          ></div>

          <span>
            ${esc(
              item.name
            )}
          </span>

        </button>

      `
    )

    .join("");

}


/* ============================================================
   EDITOR SNAPSHOT
============================================================ */

function editorTalentSnapshot(
  current
) {

  return {

    ...current,

    name:
      $("#liverName")
        ?.value
        ?.trim()

      ||
      current.name

      ||
      "PREVIEW",

    image: editorImageRemoved ? "" : (editorTempImage || current.image || ""),

    imageSettings: {

      scale:
        Number(
          $("#imageScale")
            ?.value

          ||
          current.imageSettings
            ?.scale

          ||
          100
        ),

      positionX:
        Number(
          $("#imagePositionX")
            ?.value

          ||
          current.imageSettings
            ?.positionX

          ||
          50
        ),

      positionY:
        Number(
          $("#imagePositionY")
            ?.value

          ||
          current.imageSettings
            ?.positionY

          ||
          50
        ),

      imageMode:
        $("#imageMode")
          ?.value

        ||
        current.imageSettings
          ?.imageMode

        ||
        "transparent"

    },

    background: {

      mode:
        $(
          "input[name='backgroundMode']:checked"
        )
          ?.value

        ||
        current.background
          ?.mode

        ||
        "auto",

      main:
        $("#customColorMain")
          ?.value

        ||
        current.background
          ?.main

        ||
        "#ff9500",

      sub:
        $("#customColorSub")
          ?.value

        ||
        current.background
          ?.sub

        ||
        "#ffb34d",

      preset:
        $(
          "[data-preset-key].active"
        )
          ?.dataset
          .presetKey

        ||
        current.background
          ?.preset

        ||
        "orange",

      imageId:
        $(
          "[data-background-image-id].active"
        )
          ?.dataset
          .backgroundImageId

        ||
        current.background
          ?.imageId

        ||
        ""

    }

  };

}


/* ============================================================
   EDITOR PREVIEW
============================================================ */

function refreshLiverEditorPreview(
  current
) {

  const preview =
    $("#liverLivePreview");


  if(
    !preview
  ) {

    return;

  }


  const snapshot =
    editorTalentSnapshot(
      current
    );


  preview.innerHTML =
    stageHtml(

      snapshot,

      snapshot.image,

      true

    );


  const scale =
    Number(
      $("#imageScale")
        ?.value
      ||
      100
    );


  const x =
    Number(
      $("#imagePositionX")
        ?.value
      ||
      50
    );


  const y =
    Number(
      $("#imagePositionY")
        ?.value
      ||
      50
    );


  if(
    $("#imageScaleOutput")
  ) {

    $("#imageScaleOutput")
      .textContent =
        `${scale}%`;

  }


  if(
    $("#imagePositionXOutput")
  ) {

    $("#imagePositionXOutput")
      .textContent =
        `${x}%`;

  }


  if(
    $("#imagePositionYOutput")
  ) {

    $("#imagePositionYOutput")
      .textContent =
        `${y}%`;

  }


  const settingsBox =
    $("#backgroundSettingsBox");


  if(
    settingsBox
  ) {

    settingsBox
      .classList
      .toggle(

        "is-disabled",

        snapshot
          .imageSettings
          .imageMode ===
          "full"

      );

  }


  refreshBackgroundOptionVisibility();

}


/* ============================================================
   BACKGROUND OPTION VISIBILITY
============================================================ */

function refreshBackgroundOptionVisibility() {

  const mode =
    $(
      "input[name='backgroundMode']:checked"
    )
      ?.value

    ||
    "auto";


  $("#customColorArea")
    ?.classList
    .toggle(
      "hidden",
      mode !==
      "custom"
    );


  $("#presetArea")
    ?.classList
    .toggle(
      "hidden",
      mode !==
      "preset"
    );


  $("#backgroundImageArea")
    ?.classList
    .toggle(
      "hidden",
      mode !==
      "image"
    );

}


/* ============================================================
   LIVER EDITOR
============================================================ */

function openLiverEditor(
  id = ""
) {

  const talent =

    id

      ? getTalent(
          id
        )

      : null;


  const current =

    talent

      ? clone(
          talent
        )

      : {

          id:
            "",

          colorKey:
            "",

          name:
            "",

          reading:
            "",

          birthday:
            "",

          type:
            "V",

          platforms:
            [],

          iriamGeneration:
            "",

          message:
            "",

          bio:
            "",

          image:
            "",

          links: {

            X: "",

            IRIAM: "",

            TikTok: "",

            Mirrativ: "",

            YouTube: "",

            Twitch: ""

          },

          imageSettings: {
            ...DEFAULT_IMAGE_SETTINGS
          },

          background: {

            ...DEFAULT_BACKGROUND,

            mode:
              "preset"

          },

          published:
            true

        };


  current.imageSettings = {

    ...DEFAULT_IMAGE_SETTINGS,

    ...(
      current.imageSettings
      ||
      {}
    )

  };


  current.background = {

    ...DEFAULT_BACKGROUND,

    ...(
      current.background
      ||
      {}
    )

  };


  editorTempImage = current.image || "";
  editorImageRemoved = false;


  editorDetectedTransparency =
    null;


  const registered =
    getTalentRegisteredColors(
      current
    );


  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">
          LIVER MANAGEMENT
        </span>

        <h2>

          ${
            talent
              ? "EDIT LIVER"
              : "ADD LIVER"
          }

        </h2>

      </div>


      <form
        id="liverForm"
        class="form-grid two-col"
      >

        <input
          id="liverId"
          type="hidden"
          value="${
            esc(
              current.id
            )
          }"
        >


        <label>

          <span>
            タレント名
          </span>

          <input
            id="liverName"
            required
            maxlength="50"
            value="${
              esc(
                current.name
              )
            }"
          >

        </label>


        <label>

          <span>
            読み方 / 英字表記
          </span>

          <input
            id="liverReading"
            maxlength="50"
            value="${
              esc(
                current.reading
              )
            }"
          >

        </label>


        <label>

          <span>
            誕生日
          </span>

          <input
            id="liverBirthday"
            placeholder="09.21"
            maxlength="10"
            value="${
              esc(
                current.birthday
              )
            }"
          >

        </label>


        <label>

          <span>
            分類
          </span>

          <select id="liverType">

            <option
              value="V"
              ${
                current.type ===
                "V"

                  ? "selected"

                  : ""
              }
            >
              Vクリエイター
            </option>

            <option
              value="REAL"
              ${
                current.type ===
                "REAL"

                  ? "selected"

                  : ""
              }
            >
              リアルライバー
            </option>

          </select>

        </label>


        <fieldset class="full-span">

          <legend>
            配信PFタグ
          </legend>

          <div class="check-grid">

            ${
              platformCheckboxes(
                current.platforms
              )
            }

          </div>

        </fieldset>


        <label
          id="iriamGenerationField"
          class="
            full-span
            ${
              current.platforms
                .includes(
                  "IRIAM"
                )

                ? ""

                : "hidden"
            }
          "
        >

          <span>
            IRIAM 〇期生
          </span>

          <input
            id="liverIriamGeneration"
            placeholder="例：1期生"
            value="${
              esc(
                current.iriamGeneration
              )
            }"
          >

        </label>


        <label class="full-span">

          <span>
            一言（20字以内）
          </span>

          <input
            id="liverMessage"
            maxlength="20"
            value="${
              esc(
                current.message
              )
            }"
          >

        </label>





        <div class="section-divider full-span">

          <span>
            PROFILE IMAGE / DISPLAY
          </span>

        </div>


        <div class="image-editor-layout full-span">


          <div class="live-preview-card">

            <span class="mini-label">
              LIVE PREVIEW
            </span>

            <h4>
              画像表示プレビュー
            </h4>

            <div
              id="liverLivePreview"
              class="profile-preview-stage"
            ></div>


            <div class="preview-meta">

              <small>
                実際のカードと同じ比率で確認
              </small>

              <span
                id="transparencyBadge"
                class="tag gray"
              >
                未判定
              </span>

            </div>

          </div>


          <div class="form-grid">


            <label>

              <span>
                プロフィール画像
              </span>

              <input
                id="liverImageInput"
                type="file"
                accept="image/*"
              >

              <small class="help">
                PNG / WebPの透過はアップロード時に自動判定します。手動変更も可能です。
              </small>

            </label>


            <div class="image-mode-box">

              <label>

                <span>
                  画像の扱い
                </span>

                <select id="imageMode">

                  <option
                    value="transparent"
                    ${
                      current
                        .imageSettings
                        .imageMode ===
                      "transparent"

                        ? "selected"

                        : ""
                    }
                  >
                    透過立ち絵として扱う
                  </option>

                  <option
                    value="full"
                    ${
                      current
                        .imageSettings
                        .imageMode ===
                      "full"

                        ? "selected"

                        : ""
                    }
                  >
                    背景込み画像として扱う
                  </option>

                </select>

              </label>

            </div>


            <div class="crop-controls">


              <div class="range-row">

                <strong>
                  拡大率
                </strong>

                <input
                  id="imageScale"
                  type="range"
                  min="60"
                  max="220"
                  step="1"
                  value="${
                    Number(
                      current
                        .imageSettings
                        .scale
                    )
                    ||
                    100
                  }"
                >

                <output id="imageScaleOutput">

                  ${
                    Number(
                      current
                        .imageSettings
                        .scale
                    )
                    ||
                    100
                  }%

                </output>

              </div>


              <div class="range-row">

                <strong>
                  左右位置
                </strong>

                <input
                  id="imagePositionX"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value="${
                    Number(
                      current
                        .imageSettings
                        .positionX
                    )
                    ||
                    50
                  }"
                >

                <output id="imagePositionXOutput">

                  ${
                    Number(
                      current
                        .imageSettings
                        .positionX
                    )
                    ||
                    50
                  }%

                </output>

              </div>


              <div class="range-row">

                <strong>
                  上下位置
                </strong>

                <input
                  id="imagePositionY"
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value="${
                    Number(
                      current
                        .imageSettings
                        .positionY
                    )
                    ||
                    50
                  }"
                >

                <output id="imagePositionYOutput">

                  ${
                    Number(
                      current
                        .imageSettings
                        .positionY
                    )
                    ||
                    50
                  }%

                </output>

              </div>


              <div class="form-actions">

                <button
                  id="resetImagePosition"
                  class="ghost-button"
                  type="button"
                >
                  表示位置をRESET
                </button>


                ${
                  current.image

                    ? `
                      <button
                        id="removeLiverImage"
                        class="danger-button"
                        type="button"
                      >
                        画像を解除
                      </button>
                    `

                    : ""
                }

              </div>

            </div>


            <div
              id="backgroundSettingsBox"
              class="
                background-settings
                ${
                  current
                    .imageSettings
                    .imageMode ===
                  "full"

                    ? "is-disabled"

                    : ""
                }
              "
            >

              <span class="mini-label">
                BACKGROUND
              </span>

              <p class="help">
                透過立ち絵の背景を選びます。既存カラーがある子は「登録カラー」をそのまま使用できます。
              </p>


              ${
                registered

                  ? `

                    <div class="registered-color-note">

                      <strong>
                        登録カラーあり
                      </strong>

                      <br>

                      MAIN
                      ${registered.main}

                      /

                      SUB
                      ${registered.sub}

                    </div>

                  `

                  : `

                    <div class="registered-color-note">

                      <strong>
                        登録カラーなし
                      </strong>

                      <br>

                      カラーパレット / プリセット / 背景画像から選択してください。

                    </div>

                  `
              }


              <div class="background-mode-row">


                <label class="check-chip">

                  <input
                    type="radio"
                    name="backgroundMode"
                    value="auto"
                    ${
                      current
                        .background
                        .mode ===
                      "auto"

                        ? "checked"

                        : ""
                    }
                    ${
                      registered
                        ? ""
                        : "disabled"
                    }
                  >

                  <span>
                    登録カラー
                  </span>

                </label>


                <label class="check-chip">

                  <input
                    type="radio"
                    name="backgroundMode"
                    value="custom"
                    ${
                      current
                        .background
                        .mode ===
                      "custom"

                        ? "checked"

                        : ""
                    }
                  >

                  <span>
                    カラーパレット
                  </span>

                </label>


                <label class="check-chip">

                  <input
                    type="radio"
                    name="backgroundMode"
                    value="preset"
                    ${
                      current
                        .background
                        .mode ===
                      "preset"

                        ? "checked"

                        : ""
                    }
                  >

                  <span>
                    プリセット
                  </span>

                </label>


                <label class="check-chip">

                  <input
                    type="radio"
                    name="backgroundMode"
                    value="image"
                    ${
                      current
                        .background
                        .mode ===
                      "image"

                        ? "checked"

                        : ""
                    }
                  >

                  <span>
                    背景画像
                  </span>

                </label>

              </div>


              <div
                id="customColorArea"
                class="${
                  current
                    .background
                    .mode ===
                  "custom"

                    ? ""

                    : "hidden"
                }"
              >

                <div class="color-pair">


                  <div class="color-field">

                    <input
                      id="customColorMain"
                      type="color"
                      value="${
                        esc(
                          current
                            .background
                            .main
                          ||
                          "#ff9500"
                        )
                      }"
                    >

                    <input
                      id="customColorMainText"
                      type="text"
                      value="${
                        esc(
                          current
                            .background
                            .main
                          ||
                          "#ff9500"
                        )
                      }"
                      maxlength="7"
                    >

                  </div>


                  <div class="color-field">

                    <input
                      id="customColorSub"
                      type="color"
                      value="${
                        esc(
                          current
                            .background
                            .sub
                          ||
                          "#ffb34d"
                        )
                      }"
                    >

                    <input
                      id="customColorSubText"
                      type="text"
                      value="${
                        esc(
                          current
                            .background
                            .sub
                          ||
                          "#ffb34d"
                        )
                      }"
                      maxlength="7"
                    >

                  </div>

                </div>

              </div>


              <div
                id="presetArea"
                class="${
                  current
                    .background
                    .mode ===
                  "preset"

                    ? ""

                    : "hidden"
                }"
              >

                <div class="preset-grid">

                  ${
                    presetCards(
                      current
                        .background
                        .preset
                    )
                  }

                </div>

              </div>


              <div
                id="backgroundImageArea"
                class="${
                  current
                    .background
                    .mode ===
                  "image"

                    ? ""

                    : "hidden"
                }"
              >

                <div class="background-choice-grid">

                  ${
                    backgroundImageChoices(
                      current
                        .background
                        .imageId
                    )
                  }

                </div>

              </div>

            </div>

          </div>

        </div>


        <div class="section-divider full-span">

          <span>
            X / 配信PFリンク
          </span>

        </div>


        ${
          [

            "X",

            "IRIAM",

            "TikTok",

            "Mirrativ",

            "YouTube",

            "Twitch"

          ]

            .map(
              key => `

                <label>

                  <span>
                    ${key}
                  </span>

                  <input
                    id="link${key}"
                    type="url"
                    placeholder="https://"
                    value="${
                      esc(
                        current.links?.[key]
                        ||
                        ""
                      )
                    }"
                  >

                </label>

              `
            )

            .join("")
        }


        <label class="switch-row full-span">

          <input
            id="liverPublished"
            type="checkbox"
            ${
              current.published
                ? "checked"
                : ""
            }
          >

          <span>
            公開する
          </span>

        </label>


        <div class="form-actions full-span">

          <button
            class="primary-button"
            type="submit"
          >
            ライバー情報を保存 ✦
          </button>

          <button
            class="ghost-button"
            type="button"
            data-close-modal
          >
            キャンセル
          </button>

        </div>

      </form>

    `,
    true
  );


  bindLiverEditorControls(
    current,
    talent
  );


  refreshLiverEditorPreview(
    current
  );

}


/* ============================================================
   LIVER EDITOR EVENTS
============================================================ */

function bindLiverEditorControls(
  current,
  originalTalent
) {

  $$(
    "input[name='platforms']"
  )
    .forEach(
      input => {

        input.addEventListener(
          "change",
          () => {

            const hasIriam =
              $(
                "input[name='platforms'][value='IRIAM']"
              )
                ?.checked;


            $("#iriamGenerationField")
              ?.classList
              .toggle(
                "hidden",
                !hasIriam
              );


            if(
              !hasIriam
              &&
              $("#liverIriamGeneration")
            ) {

              $("#liverIriamGeneration")
                .value =
                  "";

            }

          }
        );

      }
    );


  [

    "#imageScale",

    "#imagePositionX",

    "#imagePositionY",

    "#imageMode",

    "#liverName"

  ]
    .forEach(
      selector => {

        $(selector)
          ?.addEventListener(
            "input",
            () =>
              refreshLiverEditorPreview(
                current
              )
          );


        $(selector)
          ?.addEventListener(
            "change",
            () =>
              refreshLiverEditorPreview(
                current
              )
          );

      }
    );


  $("#liverImageInput")
    ?.addEventListener(
      "change",
      async event => {

        const file =
          event.target
            .files[0];


        if(
          !file
        ) {

          return;

        }


        editorTempImage =
          await fileToDataURL(
            file
          );


        editorDetectedTransparency =
          await detectTransparency(
            file
          );


        $("#imageMode")
          .value =

            editorDetectedTransparency

              ? "transparent"

              : "full";


        const badgeNode =
          $("#transparencyBadge");


        if(
          badgeNode
        ) {

          badgeNode.className =
            `tag ${
              editorDetectedTransparency

                ? "green"

                : "orange"
            }`;


          badgeNode.textContent =

            editorDetectedTransparency

              ? "透過あり"

              : "背景込み / 非透過";

        }


        refreshLiverEditorPreview(
          current
        );

      }
    );


  $("#resetImagePosition")
    ?.addEventListener(
      "click",
      () => {

        $("#imageScale")
          .value =
            100;


        $("#imagePositionX")
          .value =
            50;


        $("#imagePositionY")
          .value =
            50;


        refreshLiverEditorPreview(
          current
        );

      }
    );


  $("#removeLiverImage")?.addEventListener("click", () => {
    editorTempImage = "";
    editorImageRemoved = true;
    refreshLiverEditorPreview(current);
    toast("画像を解除しました。保存すると確定します。");
  });

  $$(
    "input[name='backgroundMode']"
  )
    .forEach(
      input => {

        input.addEventListener(
          "change",
          () =>
            refreshLiverEditorPreview(
              current
            )
        );

      }
    );


  $$(
    "[data-preset-key]"
  )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            $$(
              "[data-preset-key]"
            )
              .forEach(
                item =>
                  item.classList.remove(
                    "active"
                  )
              );


            button.classList.add(
              "active"
            );


            const radio =
              $(
                "input[name='backgroundMode'][value='preset']"
              );


            if(
              radio
            ) {

              radio.checked =
                true;

            }


            refreshLiverEditorPreview(
              current
            );

          }
        );

      }
    );


  $$(
    "[data-background-image-id]"
  )
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            $$(
              "[data-background-image-id]"
            )
              .forEach(
                item =>
                  item.classList.remove(
                    "active"
                  )
              );


            button.classList.add(
              "active"
            );


            const radio =
              $(
                "input[name='backgroundMode'][value='image']"
              );


            if(
              radio
            ) {

              radio.checked =
                true;

            }


            refreshLiverEditorPreview(
              current
            );

          }
        );

      }
    );


  const bindColorPair =
    (
      colorSelector,
      textSelector
    ) => {

      const color =
        $(
          colorSelector
        );


      const text =
        $(
          textSelector
        );


      color
        ?.addEventListener(
          "input",
          () => {

            if(
              text
            ) {

              text.value =
                color.value;

            }


            refreshLiverEditorPreview(
              current
            );

          }
        );


      text
        ?.addEventListener(
          "change",
          () => {

            if(
              /^#[0-9a-fA-F]{6}$/
                .test(
                  text.value
                )
            ) {

              if(
                color
              ) {

                color.value =
                  text.value;

              }


              refreshLiverEditorPreview(
                current
              );

            }

          }
        );

    };


  bindColorPair(
    "#customColorMain",
    "#customColorMainText"
  );


  bindColorPair(
    "#customColorSub",
    "#customColorSubText"
  );


  $("#liverForm")
    ?.addEventListener(
      "submit",
      saveLiverForm
    );

}


/* ============================================================
   SAVE LIVER
============================================================ */

async function saveLiverForm(
  event
) {

  event.preventDefault();


  const existingId =
    $("#liverId")
      .value;


  const existing =

    existingId

      ? getTalent(
          existingId
        )

      : null;


  const platforms =
    $$(
      "input[name='platforms']:checked"
    )

      .map(
        input =>
          input.value
      );


  const name =
    $("#liverName")
      .value
      .trim();


  const id =

    existingId

    ||

    slugify(
      name
    )

    ||

    uid(
      "liver"
    );


  const file =
    $("#liverImageInput")
      .files[0];


  let image = editorImageRemoved ? "" : (editorTempImage || existing?.image || "");


  if(
    file
    &&
    image
  ) {

    rememberUpload(

      name
      ||
      "プロフィール画像",

      image,

      "PROFILE"

    );

  }


  const backgroundMode =
    $(
      "input[name='backgroundMode']:checked"
    )
      ?.value

    ||
    "preset";


  const selectedPreset =
    $(
      "[data-preset-key].active"
    )
      ?.dataset
      .presetKey

    ||
    "orange";


  const selectedBackgroundImage =
    $(
      "[data-background-image-id].active"
    )
      ?.dataset
      .backgroundImageId

    ||
    "";


  const next = {

    id,

    colorKey:
      existing?.colorKey
      ||
      (
        TALENT_COLORS[id]

          ? id

          : ""
      ),

    name,

    reading:
      $("#liverReading")
        .value
        .trim(),

    birthday:
      $("#liverBirthday")
        .value
        .trim(),

    type:
      $("#liverType")
        .value,

    platforms,

    iriamGeneration:

      platforms.includes(
        "IRIAM"
      )

        ? $("#liverIriamGeneration")
            .value
            .trim()

        : "",

    message:
      $("#liverMessage")
        .value
        .trim(),



    image,

    links: {

      X:
        $("#linkX")
          .value
          .trim(),

      IRIAM:
        $("#linkIRIAM")
          .value
          .trim(),

      TikTok:
        $("#linkTikTok")
          .value
          .trim(),

      Mirrativ:
        $("#linkMirrativ")
          .value
          .trim(),

      YouTube:
        $("#linkYouTube")
          .value
          .trim(),

      Twitch:
        $("#linkTwitch")
          .value
          .trim()

    },

    imageSettings: {

      scale:
        Number(
          $("#imageScale")
            .value
        ),

      positionX:
        Number(
          $("#imagePositionX")
            .value
        ),

      positionY:
        Number(
          $("#imagePositionY")
            .value
        ),

      imageMode:
        $("#imageMode")
          .value

    },

    background: {

      mode:
        backgroundMode,

      main:
        $("#customColorMain")
          .value,

      sub:
        $("#customColorSub")
          .value,

      preset:
        selectedPreset,

      imageId:
        selectedBackgroundImage

    },

    published:
      $("#liverPublished")
        .checked

  };


  if(
    existing
  ) {

    Object.assign(
      existing,
      next
    );

  }

  else {

    state.talents.push(
      next
    );

  }


  closeModal();


  saveState(
    "ライバー情報を保存しました"
  );

}


/* ============================================================
   SLUG
============================================================ */

function slugify(value) {

  const slug =
    String(
      value
      ||
      ""
    )

      .trim()

      .toLowerCase()

      .replace(
        /[^a-z0-9_-]+/g,
        "-"
      )

      .replace(
        /^-+|-+$/g,
        ""
      );


  if(
    !slug
  ) {

    return "";

  }


  return state.talents.some(
    item =>
      item.id ===
      slug
  )

    ? uid(
        "liver"
      )

    : slug;

}


/* ============================================================
   NEWS EDITOR
============================================================ */

function openNewsEditor(
  id = ""
) {

  const item =
    state.news.find(
      row =>
        row.id ===
        id
    )

    ||

    {

      id:
        "",

      title:
        "",

      category:
        "NEWS",

      body:
        "",

      date:
        new Date()
          .toISOString()
          .slice(
            0,
            10
          ),

      image:
        "",

      url:
        "",

      published:
        true

    };


  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">
          NEWS
        </span>

        <h2>

          ${
            id
              ? "EDIT NEWS"
              : "ADD NEWS"
          }

        </h2>

      </div>


      <form
        id="newsForm"
        class="form-grid two-col"
      >

        <input
          id="newsId"
          type="hidden"
          value="${
            esc(
              item.id
            )
          }"
        >


        <label class="full-span">

          <span>
            タイトル
          </span>

          <input
            id="newsTitle"
            required
            value="${
              esc(
                item.title
              )
            }"
          >

        </label>


        <label>

          <span>
            カテゴリ
          </span>

          <input
            id="newsCategory"
            value="${
              esc(
                item.category
              )
            }"
          >

        </label>


        <label>

          <span>
            公開日
          </span>

          <input
            id="newsDate"
            type="date"
            value="${
              esc(
                item.date
              )
            }"
          >

        </label>


        <label class="full-span">

          <span>
            本文
          </span>

          <textarea
            id="newsBody"
            rows="6"
          >${
            esc(
              item.body
            )
          }</textarea>

        </label>


        <label class="full-span">

          <span>
            詳細URL
          </span>

          <input
            id="newsUrl"
            type="url"
            placeholder="https://"
            value="${
              esc(
                item.url
              )
            }"
          >

        </label>


        <label class="full-span">

          <span>
            画像
          </span>

          <input
            id="newsImageInput"
            type="file"
            accept="image/*"
          >

        </label>


        <label class="switch-row full-span">

          <input
            id="newsPublished"
            type="checkbox"
            ${
              item.published
                ? "checked"
                : ""
            }
          >

          <span>
            公開する
          </span>

        </label>


        <div class="form-actions full-span">

          <button
            class="primary-button"
            type="submit"
          >
            ニュースを保存 ✦
          </button>

          <button
            class="ghost-button"
            type="button"
            data-close-modal
          >
            キャンセル
          </button>

        </div>

      </form>

    `,
    true
  );


  $("#newsForm")
    .addEventListener(
      "submit",
      saveNewsForm
    );

}


async function saveNewsForm(
  event
) {

  event.preventDefault();


  const id =
    $("#newsId")
      .value;


  const existing =
    state.news.find(
      item =>
        item.id ===
        id
    );


  const file =
    $("#newsImageInput")
      .files[0];


  let image =
    existing?.image
    ||
    "";


  if(
    file
  ) {

    image =
      await fileToDataURL(
        file
      );


    rememberUpload(

      $("#newsTitle")
        .value
        .trim()

      ||

      "NEWS画像",

      image,

      "NEWS"

    );

  }


  const next = {

    id:
      id
      ||
      uid(
        "news"
      ),

    title:
      $("#newsTitle")
        .value
        .trim(),

    category:
      $("#newsCategory")
        .value
        .trim()

      ||

      "NEWS",

    body:
      $("#newsBody")
        .value
        .trim(),

    date:
      $("#newsDate")
        .value,

    image,

    url:
      $("#newsUrl")
        .value
        .trim(),

    published:
      $("#newsPublished")
        .checked

  };


  if(
    existing
  ) {

    Object.assign(
      existing,
      next
    );

  }

  else {

    state.news.push(
      next
    );

  }


  closeModal();


  saveState(
    "NEWSを保存しました"
  );

}


/* ============================================================
   EVENT EDITOR
============================================================ */

function openEventEditor(
  type,
  id = ""
) {

  const existing =
    state.events.find(
      item =>
        item.id ===
        id
    );


  const item =

    existing

    ||

    {

      id:
        "",

      type,

      platform:

        type ===
        "platform"

          ? "IRIAM"

          : "",

      title:
        "",

      description:
        "",

      startDate:
        "",

      endDate:
        "",

      status:
        "開催予定",

      image:
        "",

      url:
        "",

      published:
        true

    };


  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">

          ${
            type ===
            "office"

              ? "OFFICE EVENT"

              : "PF EVENT"
          }

        </span>

        <h2>

          ${
            id
              ? "EDIT EVENT"
              : "ADD EVENT"
          }

        </h2>

      </div>


      <form
        id="eventForm"
        class="form-grid two-col"
      >

        <input
          id="eventId"
          type="hidden"
          value="${
            esc(
              item.id
            )
          }"
        >

        <input
          id="eventType"
          type="hidden"
          value="${
            esc(
              item.type
            )
          }"
        >


        <label class="full-span">

          <span>
            イベント名
          </span>

          <input
            id="eventTitle"
            required
            value="${
              esc(
                item.title
              )
            }"
          >

        </label>


        ${
          type ===
          "platform"

            ? `

              <label>

                <span>
                  PF
                </span>

                <select id="eventPlatform">

                  ${
                    [

                      "IRIAM",

                      "TikTok",

                      "Mirrativ"

                    ]

                      .map(
                        platform => `

                          <option
                            value="${platform}"
                            ${
                              item.platform ===
                              platform

                                ? "selected"

                                : ""
                            }
                          >
                            ${platform}
                          </option>

                        `
                      )

                      .join("")
                  }

                </select>

              </label>

            `

            : `

              <input
                id="eventPlatform"
                type="hidden"
                value=""
              >

            `
        }


        <label>

          <span>
            ステータス
          </span>

          <select id="eventStatus">

            ${
              [

                "開催予定",

                "開催中",

                "終了"

              ]

                .map(
                  status => `

                    <option
                      value="${status}"
                      ${
                        item.status ===
                        status

                          ? "selected"

                          : ""
                      }
                    >
                      ${status}
                    </option>

                  `
                )

                .join("")
            }

          </select>

        </label>


        <label>

          <span>
            開始日
          </span>

          <input
            id="eventStart"
            type="date"
            value="${
              esc(
                item.startDate
              )
            }"
          >

        </label>


        <label>

          <span>
            終了日
          </span>

          <input
            id="eventEnd"
            type="date"
            value="${
              esc(
                item.endDate
              )
            }"
          >

        </label>


        <label class="full-span">

          <span>
            説明
          </span>

          <textarea
            id="eventDescription"
            rows="5"
          >${
            esc(
              item.description
            )
          }</textarea>

        </label>


        <label class="full-span">

          <span>
            詳細URL
          </span>

          <input
            id="eventUrl"
            type="url"
            placeholder="https://"
            value="${
              esc(
                item.url
              )
            }"
          >

        </label>


        <label class="full-span">

          <span>
            イベント画像
          </span>

          <input
            id="eventImageInput"
            type="file"
            accept="image/*"
          >

        </label>


        <label class="switch-row full-span">

          <input
            id="eventPublished"
            type="checkbox"
            ${
              item.published
                ? "checked"
                : ""
            }
          >

          <span>
            公開する
          </span>

        </label>


        <div class="form-actions full-span">

          <button
            class="primary-button"
            type="submit"
          >
            イベントを保存 ✦
          </button>

          <button
            class="ghost-button"
            type="button"
            data-close-modal
          >
            キャンセル
          </button>

        </div>

      </form>

    `,
    true
  );


  $("#eventForm")
    .addEventListener(
      "submit",
      saveEventForm
    );

}


async function saveEventForm(
  event
) {

  event.preventDefault();


  const id =
    $("#eventId")
      .value;


  const existing =
    state.events.find(
      item =>
        item.id ===
        id
    );


  const file =
    $("#eventImageInput")
      .files[0];


  let image =
    existing?.image
    ||
    "";


  if(
    file
  ) {

    image =
      await fileToDataURL(
        file
      );


    rememberUpload(

      $("#eventTitle")
        .value
        .trim()

      ||

      "イベント画像",

      image,

      "EVENT"

    );

  }


  const next = {

    id:
      id
      ||
      uid(
        "event"
      ),

    type:
      $("#eventType")
        .value,

    platform:
      $("#eventPlatform")
        .value,

    title:
      $("#eventTitle")
        .value
        .trim(),

    description:
      $("#eventDescription")
        .value
        .trim(),

    startDate:
      $("#eventStart")
        .value,

    endDate:
      $("#eventEnd")
        .value,

    status:
      $("#eventStatus")
        .value,

    image,

    url:
      $("#eventUrl")
        .value
        .trim(),

    published:
      $("#eventPublished")
        .checked

  };


  if(
    existing
  ) {

    Object.assign(
      existing,
      next
    );

  }

  else {

    state.events.push(
      next
    );

  }


  closeModal();


  saveState(
    "イベントを保存しました"
  );

}


/* ============================================================
   BACKGROUND UPLOAD
============================================================ */

function openBackgroundUploader() {

  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">
          BACKGROUND LIBRARY
        </span>

        <h2>
          背景画像を追加
        </h2>

      </div>


      <form
        id="backgroundUploadForm"
        class="form-grid"
      >

        <label>

          <span>
            背景名
          </span>

          <input
            id="backgroundName"
            required
            placeholder="例：ピンクルーム / 星柄ブルー"
          >

        </label>


        <label>

          <span>
            背景画像
          </span>

          <input
            id="backgroundImageInput"
            type="file"
            accept="image/*"
            required
          >

          <small class="help">
            背景無しで提出された立ち絵に合成して使用します。
          </small>

        </label>


        <div
          id="backgroundUploadPreview"
          class="background-card-visual hidden"
        ></div>


        <div class="form-actions">

          <button
            class="primary-button"
            type="submit"
          >
            背景画像を追加 ✦
          </button>

          <button
            class="ghost-button"
            type="button"
            data-close-modal
          >
            キャンセル
          </button>

        </div>

      </form>

    `
  );


  let temp =
    "";


  $("#backgroundImageInput")
    .addEventListener(
      "change",
      async event => {

        const file =
          event.target
            .files[0];


        if(
          !file
        ) {

          return;

        }


        temp =
          await fileToDataURL(

            file,

            1800,

            0.86

          );


        const preview =
          $("#backgroundUploadPreview");


        preview.classList
          .remove(
            "hidden"
          );


        preview.innerHTML = `

          <img
            src="${temp}"
            alt=""
          >

        `;

      }
    );


  $("#backgroundUploadForm")
    .addEventListener(
      "submit",
      async event => {

        event.preventDefault();


        const file =
          $("#backgroundImageInput")
            .files[0];


        if(
          !temp
          &&
          file
        ) {

          temp =
            await fileToDataURL(

              file,

              1800,

              0.86

            );

        }


        if(
          !temp
        ) {

          return;

        }


        state.backgrounds.unshift({

          id:
            uid(
              "bg"
            ),

          name:
            $("#backgroundName")
              .value
              .trim(),

          image:
            temp,

          createdAt:
            new Date()
              .toISOString()

        });


        closeModal();


        saveState(
          "背景画像を追加しました"
        );

      }
    );

}


/* ============================================================
   GENERAL IMAGE UPLOAD
============================================================ */

function openStandaloneImageUploader() {

  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">
          IMAGE LIBRARY
        </span>

        <h2>
          画像をアップロード
        </h2>

      </div>


      <form
        id="imageUploadForm"
        class="form-grid"
      >

        <label>

          <span>
            画像名
          </span>

          <input
            id="uploadLabel"
            required
            placeholder="例：12月イベントバナー"
          >

        </label>


        <label>

          <span>
            用途
          </span>

          <select id="uploadUsage">

            <option>
              OTHER
            </option>

            <option>
              PROFILE
            </option>

            <option>
              TOP
            </option>

            <option>
              NEWS
            </option>

            <option>
              EVENT
            </option>

          </select>

        </label>


        <label>

          <span>
            画像
          </span>

          <input
            id="standaloneImageInput"
            type="file"
            accept="image/*"
            required
          >

        </label>


        <div class="form-actions">

          <button
            class="primary-button"
            type="submit"
          >
            アップロード ✦
          </button>

          <button
            class="ghost-button"
            type="button"
            data-close-modal
          >
            キャンセル
          </button>

        </div>

      </form>

    `
  );


  $("#imageUploadForm")
    .addEventListener(
      "submit",
      async event => {

        event.preventDefault();


        const file =
          $("#standaloneImageInput")
            .files[0];


        const image =
          await fileToDataURL(
            file
          );


        rememberUpload(

          $("#uploadLabel")
            .value
            .trim(),

          image,

          $("#uploadUsage")
            .value

        );


        closeModal();


        saveState(
          "画像を追加しました"
        );

      }
    );

}


/* ============================================================
   TOAST
============================================================ */

function toast(message) {

  const node =
    $("#toast");


  node.textContent =
    message;


  node.classList
    .add(
      "show"
    );


  clearTimeout(
    toast.timer
  );


  toast.timer =
    setTimeout(
      () => {

        node.classList
          .remove(
            "show"
          );

      },
      2200
    );

}


/* ============================================================
   EVENTS
============================================================ */

function bindEvents() {
  $("#cmsSetupBackup").addEventListener("click", () => cmsImportCandidate && cmsDownloadBackup(cmsImportCandidate));
  $("#cmsSetupFile").addEventListener("change", async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try { cmsSetImportCandidate(JSON.parse(await file.text()), "バックアップJSON"); }
    catch (error) { $("#cmsSetupStatus").textContent = error.message || String(error); }
    finally { event.target.value = ""; }
  });
  $("#cmsSetupFallback").addEventListener("click", () => {
    if (!confirm("現在のADMINデータではなく、旧公式HP掲載データを初回登録候補にしますか？")) return;
    try { cmsSetImportCandidate(window.CMS_BOOTSTRAP_DATA, "旧公式HP掲載データ"); }
    catch (error) { $("#cmsSetupStatus").textContent = error.message || String(error); }
  });
  $("#cmsSetupImport").addEventListener("click", cmsImportInitialState);
  $("#cmsSetupLogout").addEventListener("click", async () => {
    try { await cmsSignOut(); cmsImportCandidate = null; showLogin(); }
    catch (error) { $("#cmsSetupStatus").textContent = error.message || String(error); }
  });
  $("#cmsBackupCurrent").addEventListener("click", () => cmsDownloadBackup(state));



  $("#loginForm").addEventListener("submit", async event => {
    event.preventDefault();
    const email = $("#loginEmail").value.trim();
    const password = $("#loginPassword").value;
    $("#loginMessage").textContent = "ログインを確認しています...";
    try {
      await cmsSignIn(email, password);
      await cmsAssertEditor();
      $("#loginPassword").value = "";
      $("#loginMessage").textContent = "";
      await initAuth();
    } catch (error) {
      $("#loginMessage").textContent = "ログインできません：" + (error.message || error);
      try { await cmsSignOut(); } catch (_) {}
    }
  });

  $("#logoutButton").addEventListener("click", async () => {
    try { await cmsSignOut(); }
    catch (error) { alert("ログアウトに失敗しました：" + error.message); return; }
    cmsLastSavedState = null;
    cmsRevision = null;
    state = normalizeState(clone(DEFAULT_DATA));
    showLogin();
  });


  $$(".side-link")
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () =>
            setPanel(
              button.dataset.panel
            )
        );

      }
    );


  $("#modalClose")
    .addEventListener(
      "click",
      closeModal
    );


  $("#modal")
    .addEventListener(
      "click",
      event => {

        if(
          event.target ===
          $("#modal")
        ) {

          closeModal();

        }

      }
    );


  $("#addLiverButton")
    .addEventListener(
      "click",
      () =>
        openLiverEditor()
    );


  $("#addNewsButton")
    .addEventListener(
      "click",
      () =>
        openNewsEditor()
    );


  $("#addOfficeEventButton")
    .addEventListener(
      "click",
      () =>
        openEventEditor(
          "office"
        )
    );


  $("#addPlatformEventButton")
    .addEventListener(
      "click",
      () =>
        openEventEditor(
          "platform"
        )
    );


  $("#uploadImageButton")
    .addEventListener(
      "click",
      openStandaloneImageUploader
    );


  $("#addBackgroundButton")
    .addEventListener(
      "click",
      openBackgroundUploader
    );


  document.addEventListener(
    "click",
    event => {


      if(
        event.target.closest(
          "[data-close-modal]"
        )
      ) {

        closeModal();

      }


      const filter =
        event.target.closest(
          "[data-liver-filter]"
        );


      if(
        filter
      ) {

        currentLiverFilter =
          filter.dataset
            .liverFilter;


        renderLivers();

      }


      const editLiver =
        event.target.closest(
          "[data-edit-liver]"
        );


      if(
        editLiver
      ) {

        openLiverEditor(
          editLiver.dataset
            .editLiver
        );

      }


      const toggleLiver =
        event.target.closest(
          "[data-toggle-liver]"
        );


      if(
        toggleLiver
      ) {

        const item =
          getTalent(
            toggleLiver.dataset
              .toggleLiver
          );


        if(
          item
        ) {

          item.published =
            !item.published;

        }


        saveState();

      }


      const deleteLiver =
        event.target.closest(
          "[data-delete-liver]"
        );


      if(
        deleteLiver

        &&

        confirm(
          "このライバーを削除しますか？"
        )
      ) {

        const id =
          deleteLiver.dataset
            .deleteLiver;


        state.talents =
          state.talents.filter(
            item =>
              item.id !==
              id
          );


        if(
          state.topLiver
            .talentId ===
          id
        ) {

          state.topLiver
            .talentId =
              state.talents[0]
                ?.id

              ||
              "";

        }


        saveState(
          "ライバーを削除しました"
        );

      }


      const editNews =
        event.target.closest(
          "[data-edit-news]"
        );


      if(
        editNews
      ) {

        openNewsEditor(
          editNews.dataset
            .editNews
        );

      }


      const toggleNews =
        event.target.closest(
          "[data-toggle-news]"
        );


      if(
        toggleNews
      ) {

        const item =
          state.news.find(
            row =>
              row.id ===
              toggleNews.dataset
                .toggleNews
          );


        if(
          item
        ) {

          item.published =
            !item.published;

        }


        saveState();

      }


      const deleteNews =
        event.target.closest(
          "[data-delete-news]"
        );


      if(
        deleteNews

        &&

        confirm(
          "このNEWSを削除しますか？"
        )
      ) {

        state.news =
          state.news.filter(
            item =>
              item.id !==
              deleteNews.dataset
                .deleteNews
          );


        saveState(
          "NEWSを削除しました"
        );

      }


      const editEvent =
        event.target.closest(
          "[data-edit-event]"
        );


      if(
        editEvent
      ) {

        const item =
          state.events.find(
            row =>
              row.id ===
              editEvent.dataset
                .editEvent
          );


        if(
          item
        ) {

          openEventEditor(
            item.type,
            item.id
          );

        }

      }


      const toggleEvent =
        event.target.closest(
          "[data-toggle-event]"
        );


      if(
        toggleEvent
      ) {

        const item =
          state.events.find(
            row =>
              row.id ===
              toggleEvent.dataset
                .toggleEvent
          );


        if(
          item
        ) {

          item.published =
            !item.published;

        }


        saveState();

      }


      const deleteEvent =
        event.target.closest(
          "[data-delete-event]"
        );


      if(
        deleteEvent

        &&

        confirm(
          "このイベントを削除しますか？"
        )
      ) {

        state.events =
          state.events.filter(
            item =>
              item.id !==
              deleteEvent.dataset
                .deleteEvent
          );


        saveState(
          "イベントを削除しました"
        );

      }


      const deleteBackground =
        event.target.closest(
          "[data-delete-background]"
        );


      if(
        deleteBackground

        &&

        confirm(
          "この背景画像を削除しますか？\nこの背景を使用しているライバーはプリセット背景に切り替わります。"
        )
      ) {

        const id =
          deleteBackground.dataset
            .deleteBackground;


        state.backgrounds =
          state.backgrounds.filter(
            item =>
              item.id !==
              id
          );


        state.talents
          .forEach(
            talent => {

              if(
                talent.background
                  ?.imageId ===
                id
              ) {

                talent.background.mode =
                  "preset";


                talent.background.imageId =
                  "";

              }

            }
          );


        saveState(
          "背景画像を削除しました"
        );

      }

    }
  );


  document.addEventListener(
    "keydown",
    event => {

      if(
        event.key ===
        "Escape"
      ) {

        closeModal();

      }

    }
  );

}


/* ============================================================
   INIT
============================================================ */

function init() {

  bindEvents();


  setPanel(
    "dashboard"
  );


  renderAll();


  initAuth();

}


document.addEventListener(
  "DOMContentLoaded",
  init
);
