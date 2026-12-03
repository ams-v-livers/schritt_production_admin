/* ============================================================
   SCHRITT PRODUCTION ADMIN
   LOCAL STORAGE TEST VERSION
============================================================ */


const DEMO_LOGIN = {

  email:
    "admin@schritt.local",

  password:
    "schritt123"

};


const STORAGE_KEY =
  "schritt_production_admin_v2";


const LOGIN_KEY =
  "schritt_production_admin_login";



/* ============================================================
   TALENT COLORS

   管理画面から変更しません。
   本番では公開HP側のコード管理にします。
============================================================ */

const TALENT_COLORS = {

  sora: {

    main:
      "#ff9700",

    sub:
      "#ffc36e"

  },


  rin: {

    main:
      "#7a69ee",

    sub:
      "#b39bff"

  },


  mio: {

    main:
      "#ff8965",

    sub:
      "#f45a75"

  },


  ren: {

    main:
      "#4d91cb",

    sub:
      "#1b3a62"

  },


  luna: {

    main:
      "#d076d3",

    sub:
      "#6958cc"

  },


  default: {

    main:
      "#ff9500",

    sub:
      "#ffb34d"

  }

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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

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
    []


};



let state =
  loadState();


let currentLiverFilter =
  "ALL";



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



function loadState() {

  try {

    const saved =
      localStorage.getItem(
        STORAGE_KEY
      );


    return saved

      ? JSON.parse(
          saved
        )

      : clone(
          DEFAULT_DATA
        );

  }

  catch(error) {

    return clone(
      DEFAULT_DATA
    );

  }

}



function saveState(
  message = ""
) {

  try {

    localStorage.setItem(

      STORAGE_KEY,

      JSON.stringify(
        state
      )

    );


    renderAll();


    if(message) {

      toast(
        message
      );

    }

  }

  catch(error) {

    alert(
      "保存容量を超えました。画像サイズを小さくしてください。"
    );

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

  return String(value)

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



function getTalentColors(
  talent
) {

  return (

    TALENT_COLORS[
      talent?.colorKey
    ]

    ||

    TALENT_COLORS.default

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

    <span
      class="tag ${extra}"
    >

      ${esc(text)}

    </span>

  `;

}



/* ============================================================
   IMAGE
============================================================ */

async function fileToDataURL(
  file,
  maxSide = 1400,
  quality = 0.86
) {

  if(!file) {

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


  return canvas.toDataURL(
    "image/webp",
    quality
  );

}



function rememberUpload(
  label,
  image,
  usage
) {

  if(!image) {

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
   LOGIN
============================================================ */

function showLogin() {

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



function initAuth() {

  if(
    sessionStorage.getItem(
      LOGIN_KEY
    )
    ===
    "1"
  ) {

    showAdmin();

  }

  else {

    showLogin();

  }

}



/* ============================================================
   PANEL
============================================================ */

function setPanel(name) {

  $$(".panel")
    .forEach(
      panel => {

        panel
          .classList
          .remove(
            "active"
          );

      }
    );


  $$(".side-link")
    .forEach(
      button => {

        button
          .classList
          .remove(
            "active"
          );

      }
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

    dashboard:
      "DASHBOARD",

    livers:
      "LIVER MANAGEMENT",

    top:
      "TOP LIVER",

    news:
      "NEWS",

    office:
      "OFFICE EVENT",

    platform:
      "PF EVENT",

    images:
      "IMAGE LIBRARY"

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

      state.talents

        .filter(
          item =>
            item.published
        )

        .length;


  $("#statNews")
    .textContent =
      state.news.length;


  $("#statEvents")
    .textContent =
      state.events.length;


  const top =
    getTalent(
      state
        .topLiver
        .talentId
    );


  if(!top) {

    $("#dashboardTop")
      .innerHTML = `

        <div class="empty-state">
          TOPライバーが未設定です。
        </div>

      `;


    return;

  }


  const colors =
    getTalentColors(
      top
    );


  const imageHtml =

    state.topLiver.image

      ? `

        <img
          src="${state.topLiver.image}"
          alt=""
        >

      `

      : top.image

        ? `

          <img
            src="${top.image}"
            alt=""
          >

        `

        : `

          <div class="card-initial">
            ${esc(
              top.name
                .charAt(0)
            )}
          </div>

        `;


  $("#dashboardTop")
    .innerHTML = `

      <div
        class="dashboard-top-visual"

        style="
          background:
          linear-gradient(
            145deg,
            ${colors.main},
            ${colors.sub}
          );
        "
      >

        ${imageHtml}

      </div>


      <div class="dashboard-top-copy">

        <span class="mini-label">
          MONTHLY TOP LIVER
        </span>


        <h3>

          ${esc(
            state
              .topLiver
              .displayName
            ||
            top.name
          )}

        </h3>


        <p>

          ${esc(
            state
              .topLiver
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
            top.platforms.includes(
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


  return talent
    .platforms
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
              talent => {

                const colors =
                  getTalentColors(
                    talent
                  );


                return `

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


                    <div
                      class="liver-card-visual"

                      style="
                        background:
                        linear-gradient(
                          145deg,
                          ${colors.main},
                          ${colors.sub}
                        );
                      "
                    >


                      ${
                        talent.image

                          ? `

                            <img
                              src="${talent.image}"
                              alt="${esc(
                                talent.name
                              )}"
                            >

                          `

                          : `

                            <div class="card-initial">

                              ${esc(
                                talent.name
                                  .charAt(0)
                              )}

                            </div>

                          `
                      }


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
                          talent.message
                          ||
                          talent.bio
                          ||
                          ""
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
                          EDIT
                        </button>


                        <button
                          class="ghost-button"
                          data-toggle-liver="${talent.id}"
                        >

                          ${
                            talent.published
                              ? "HIDE"
                              : "SHOW"
                          }

                        </button>


                        <button
                          class="danger-button"
                          data-delete-liver="${talent.id}"
                        >
                          DELETE
                        </button>


                      </div>


                    </div>


                  </article>

                `;

              }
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


  const talentOptions =
    state.talents

      .map(
        talent => `

          <option
            value="${talent.id}"

            ${
              top.talentId ===
              talent.id

                ? "selected"

                : ""
            }
          >

            ${esc(
              talent.name
            )}

          </option>

        `
      )

      .join("");


  const talent =
    getTalent(
      top.talentId
    );


  const colors =
    getTalentColors(
      talent
    );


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

              ${talentOptions}

            </select>

          </label>


          <label>

            <span>
              TOPで表示する名前
            </span>

            <input
              id="topDisplayName"

              maxlength="40"

              value="${esc(
                top.displayName
                ||
                ""
              )}"
            >

          </label>


          <label>

            <span>
              TOP用一言
            </span>

            <input
              id="topMessage"

              maxlength="40"

              value="${esc(
                top.message
                ||
                ""
              )}"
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

              value="${esc(
                top.liveUrl
                ||
                ""
              )}"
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
              未設定の場合はプロフィール画像を使用します。
            </small>

          </label>


          <div class="form-actions">

            <button
              class="primary-button"
              type="submit"
            >
              SAVE TOP LIVER ✦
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


          <div
            class="top-preview-visual"

            style="
              background:
              linear-gradient(
                145deg,
                ${colors.main},
                ${colors.sub}
              );
            "
          >


            ${
              top.image

                ? `

                  <img
                    src="${top.image}"
                    alt=""
                  >

                `

                : talent?.image

                  ? `

                    <img
                      src="${talent.image}"
                      alt=""
                    >

                  `

                  : `

                    <div class="card-initial">

                      ${
                        talent

                          ? esc(
                              talent.name
                                .charAt(0)
                            )

                          : "?"
                      }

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


        if(selected) {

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
    state
      .topLiver
      .image;


  if(file) {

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

                        : `

                          <span>
                            N
                          </span>

                        `
                    }

                  </div>


                  <div class="list-main">


                    <div class="tag-row">

                      ${badge(
                        item.category
                        ||
                        "NEWS",
                        "orange"
                      )}

                      ${badge(
                        formatDate(
                          item.date
                        )
                      )}

                      ${badge(

                        item.published
                          ? "公開"
                          : "非公開",

                        item.published
                          ? "green"
                          : "gray"

                      )}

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
                      EDIT
                    </button>


                    <button
                      class="ghost-button"
                      data-toggle-news="${item.id}"
                    >

                      ${
                        item.published
                          ? "HIDE"
                          : "SHOW"
                      }

                    </button>


                    <button
                      class="danger-button"
                      data-delete-news="${item.id}"
                    >
                      DELETE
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
   EVENT
============================================================ */

function renderEvents(type) {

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

                      : `

                        <span>
                          E
                        </span>

                      `
                  }

                </div>


                <div class="list-main">


                  <div class="tag-row">


                    ${badge(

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

                    )}


                    ${badge(
                      item.status
                      ||
                      "開催予定"
                    )}


                    ${badge(

                      item.published
                        ? "公開"
                        : "非公開",

                      item.published
                        ? "green"
                        : "gray"

                    )}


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
                    EDIT
                  </button>


                  <button
                    class="ghost-button"
                    data-toggle-event="${item.id}"
                  >

                    ${
                      item.published
                        ? "HIDE"
                        : "SHOW"
                    }

                  </button>


                  <button
                    class="danger-button"
                    data-delete-event="${item.id}"
                  >
                    DELETE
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
   IMAGE LIBRARY
============================================================ */

function renderImages() {

  const derived =
    [];


  state.talents
    .forEach(
      talent => {

        if(talent.image) {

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

        if(item.image) {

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

        if(item.image) {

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

    ||

    {

      id:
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

        X:
          "",

        IRIAM:
          "",

        TikTok:
          "",

        Mirrativ:
          "",

        YouTube:
          "",

        Twitch:
          ""

      },

      published:
        true

    };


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

          value="${esc(
            current.id
          )}"
        >


        <label>

          <span>
            タレント名
          </span>

          <input
            id="liverName"

            required

            maxlength="50"

            value="${esc(
              current.name
            )}"
          >

        </label>


        <label>

          <span>
            読み方 / 英字表記
          </span>

          <input
            id="liverReading"

            maxlength="50"

            value="${esc(
              current.reading
            )}"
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

            value="${esc(
              current.birthday
            )}"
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

            ${platformCheckboxes(
              current.platforms
            )}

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

            value="${esc(
              current.iriamGeneration
            )}"
          >

        </label>


        <label class="full-span">

          <span>
            一言（20字以内）
          </span>

          <input
            id="liverMessage"

            maxlength="20"

            value="${esc(
              current.message
            )}"
          >

        </label>


        <label class="full-span">

          <span>
            プロフィール
          </span>

          <textarea
            id="liverBio"
            rows="5"
          >${esc(
            current.bio
          )}</textarea>

        </label>


        <label class="full-span">

          <span>
            プロフィール画像
          </span>

          <input
            id="liverImageInput"

            type="file"

            accept="image/*"
          >

          <small class="help">
            背景カラーは管理画面から変更しません。
          </small>

        </label>


        ${
          current.image

            ? `

              <div
                class="current-image full-span"
              >

                <img
                  src="${current.image}"
                  alt=""
                >

                <button
                  id="removeLiverImage"

                  type="button"

                  class="ghost-button"
                >

                  画像を解除

                </button>

              </div>

            `

            : ""
        }


        <div
          class="section-divider full-span"
        >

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

                    value="${esc(
                      current.links?.[key]
                      ||
                      ""
                    )}"
                  >

                </label>

              `
            )

            .join("")
        }


        <label
          class="switch-row full-span"
        >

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


        <div
          class="form-actions full-span"
        >

          <button
            class="primary-button"
            type="submit"
          >
            SAVE LIVER ✦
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
                .checked;


            $("#iriamGenerationField")
              .classList
              .toggle(
                "hidden",
                !hasIriam
              );


            if(
              !hasIriam
            ) {

              $("#liverIriamGeneration")
                .value =
                  "";

            }

          }
        );

      }
    );


  $("#removeLiverImage")
    ?.addEventListener(
      "click",
      () => {

        if(
          !talent
        ) {

          return;

        }


        talent.image =
          "";


        saveState();


        closeModal();


        openLiverEditor(
          talent.id
        );

      }
    );


  $("#liverForm")
    .addEventListener(
      "submit",
      saveLiverForm
    );

}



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


  const file =
    $("#liverImageInput")
      .files[0];


  let image =
    existing?.image
    ||
    "";


  if(file) {

    image =
      await fileToDataURL(
        file
      );


    rememberUpload(

      $("#liverName")
        .value
        .trim()

      ||

      "プロフィール画像",

      image,

      "PROFILE"

    );

  }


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


  const next = {

    id,

    colorKey:
      existing?.colorKey
      ||
      (
        TALENT_COLORS[id]

          ? id

          : "default"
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

    bio:
      $("#liverBio")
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

    published:
      $("#liverPublished")
        .checked

  };


  if(existing) {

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


  return state.talents
    .some(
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
        row.id === id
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

          value="${esc(
            item.id
          )}"
        >


        <label class="full-span">

          <span>
            タイトル
          </span>

          <input
            id="newsTitle"

            required

            value="${esc(
              item.title
            )}"
          >

        </label>


        <label>

          <span>
            カテゴリ
          </span>

          <input
            id="newsCategory"

            value="${esc(
              item.category
            )}"
          >

        </label>


        <label>

          <span>
            公開日
          </span>

          <input
            id="newsDate"

            type="date"

            value="${esc(
              item.date
            )}"
          >

        </label>


        <label class="full-span">

          <span>
            本文
          </span>

          <textarea
            id="newsBody"
            rows="6"
          >${esc(
            item.body
          )}</textarea>

        </label>


        <label class="full-span">

          <span>
            詳細URL
          </span>

          <input
            id="newsUrl"

            type="url"

            placeholder="https://"

            value="${esc(
              item.url
            )}"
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


        ${
          item.image

            ? `

              <div class="current-image full-span">

                <img
                  src="${item.image}"
                  alt=""
                >

              </div>

            `

            : ""
        }


        <label
          class="switch-row full-span"
        >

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


        <div
          class="form-actions full-span"
        >

          <button
            class="primary-button"
            type="submit"
          >
            SAVE NEWS ✦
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
        item.id === id
    );


  const file =
    $("#newsImageInput")
      .files[0];


  let image =
    existing?.image
    ||
    "";


  if(file) {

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


  if(existing) {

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
        item.id === id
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

          value="${esc(
            item.id
          )}"
        >


        <input
          id="eventType"

          type="hidden"

          value="${esc(
            item.type
          )}"
        >


        <label class="full-span">

          <span>
            イベント名
          </span>

          <input
            id="eventTitle"

            required

            value="${esc(
              item.title
            )}"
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

            value="${esc(
              item.startDate
            )}"
          >

        </label>


        <label>

          <span>
            終了日
          </span>

          <input
            id="eventEnd"

            type="date"

            value="${esc(
              item.endDate
            )}"
          >

        </label>


        <label class="full-span">

          <span>
            説明
          </span>

          <textarea
            id="eventDescription"

            rows="5"
          >${esc(
            item.description
          )}</textarea>

        </label>


        <label class="full-span">

          <span>
            詳細URL
          </span>

          <input
            id="eventUrl"

            type="url"

            placeholder="https://"

            value="${esc(
              item.url
            )}"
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


        ${
          item.image

            ? `

              <div
                class="current-image full-span"
              >

                <img
                  src="${item.image}"
                  alt=""
                >

              </div>

            `

            : ""
        }


        <label
          class="switch-row full-span"
        >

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


        <div
          class="form-actions full-span"
        >

          <button
            class="primary-button"
            type="submit"
          >
            SAVE EVENT ✦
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
        item.id === id
    );


  const file =
    $("#eventImageInput")
      .files[0];


  let image =
    existing?.image
    ||
    "";


  if(file) {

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


  if(existing) {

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
   IMAGE UPLOAD
============================================================ */

function openStandaloneImageUploader() {

  openModal(
    `

      <div class="modal-title-row">

        <span class="mini-label">
          IMAGE LIBRARY
        </span>

        <h2>
          UPLOAD IMAGE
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
            UPLOAD ✦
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


  node
    .classList
    .add(
      "show"
    );


  clearTimeout(
    toast.timer
  );


  toast.timer =
    setTimeout(
      () => {

        node
          .classList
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


  $("#loginForm")
    .addEventListener(
      "submit",
      event => {

        event.preventDefault();


        const email =
          $("#loginEmail")
            .value
            .trim();


        const password =
          $("#loginPassword")
            .value;


        if(
          email ===
          DEMO_LOGIN.email

          &&

          password ===
          DEMO_LOGIN.password
        ) {

          sessionStorage.setItem(
            LOGIN_KEY,
            "1"
          );


          $("#loginMessage")
            .textContent =
              "";


          showAdmin();


          return;

        }


        $("#loginMessage")
          .textContent =
            "メールアドレスまたはパスワードが違います。";

      }
    );



  $("#logoutButton")
    .addEventListener(
      "click",
      () => {

        sessionStorage.removeItem(
          LOGIN_KEY
        );


        showLogin();

      }
    );



  $$(".side-link")
    .forEach(
      button => {

        button.addEventListener(
          "click",
          () => {

            setPanel(
              button.dataset.panel
            );

          }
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


      if(filter) {

        currentLiverFilter =
          filter.dataset
            .liverFilter;


        renderLivers();

      }



      const editLiver =
        event.target.closest(
          "[data-edit-liver]"
        );


      if(editLiver) {

        openLiverEditor(
          editLiver.dataset
            .editLiver
        );

      }



      const toggleLiver =
        event.target.closest(
          "[data-toggle-liver]"
        );


      if(toggleLiver) {

        const item =
          getTalent(
            toggleLiver.dataset
              .toggleLiver
          );


        if(item) {

          item.published =
            !item.published;


          saveState();

        }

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


      if(editNews) {

        openNewsEditor(
          editNews.dataset
            .editNews
        );

      }



      const toggleNews =
        event.target.closest(
          "[data-toggle-news]"
        );


      if(toggleNews) {

        const item =
          state.news.find(
            row =>
              row.id ===
              toggleNews.dataset
                .toggleNews
          );


        if(item) {

          item.published =
            !item.published;


          saveState();

        }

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


      if(editEvent) {

        const item =
          state.events.find(
            row =>
              row.id ===
              editEvent.dataset
                .editEvent
          );


        if(item) {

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


      if(toggleEvent) {

        const item =
          state.events.find(
            row =>
              row.id ===
              toggleEvent.dataset
                .toggleEvent
          );


        if(item) {

          item.published =
            !item.published;


          saveState();

        }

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


    }
  );



  $("#addLiverButton")
    .addEventListener(
      "click",
      () => {

        openLiverEditor();

      }
    );



  $("#addNewsButton")
    .addEventListener(
      "click",
      () => {

        openNewsEditor();

      }
    );



  $("#addOfficeEventButton")
    .addEventListener(
      "click",
      () => {

        openEventEditor(
          "office"
        );

      }
    );



  $("#addPlatformEventButton")
    .addEventListener(
      "click",
      () => {

        openEventEditor(
          "platform"
        );

      }
    );



  $("#uploadImageButton")
    .addEventListener(
      "click",
      openStandaloneImageUploader
    );



  $("#resetDemoButton")
    .addEventListener(
      "click",
      () => {

        if(
          !confirm(
            "保存内容を初期状態へ戻しますか？"
          )
        ) {

          return;

        }


        state =
          clone(
            DEFAULT_DATA
          );


        localStorage.removeItem(
          STORAGE_KEY
        );


        renderAll();


        toast(
          "データを初期化しました"
        );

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
   INITIALIZE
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
