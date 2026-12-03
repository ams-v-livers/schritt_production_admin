<!DOCTYPE html>
<html lang="ja">

<head>

  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <meta
    name="robots"
    content="noindex,nofollow"
  >

  <meta
    name="theme-color"
    content="#173f87"
  >

  <title>
    Schritt Production Admin
  </title>

  <link
    rel="preconnect"
    href="https://fonts.googleapis.com"
  >

  <link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin
  >

  <link
    href="https://fonts.googleapis.com/css2?family=Montserrat:wght@600;700;800;900&family=Noto+Sans+JP:wght@400;500;600;700;800;900&display=swap"
    rel="stylesheet"
  >

  <link
    rel="stylesheet"
    href="./style.css"
  >

</head>


<body>


<div id="app">


  <!-- =========================================================
       LOGIN
  ========================================================== -->

  <section
    id="loginView"
    class="login-view"
  >

    <div
      class="login-decoration login-decoration-a"
    ></div>

    <div
      class="login-decoration login-decoration-b"
    ></div>


    <div class="login-card">


      <div class="login-brand">

        <span class="mini-label">
          SCHRITT PRODUCTION
        </span>

        <h1>
          ADMIN<span>.</span>
        </h1>

        <p>
          運営専用コンテンツ管理
        </p>

      </div>


      <form
        id="loginForm"
        class="login-form"
      >

        <label>

          <span>
            EMAIL
          </span>

          <input
            id="loginEmail"
            type="email"
            autocomplete="email"
            required
          >

        </label>


        <label>

          <span>
            PASSWORD
          </span>

          <input
            id="loginPassword"
            type="password"
            autocomplete="current-password"
            required
          >

        </label>


        <button
          type="submit"
          class="primary-button login-button"
        >

          LOGIN

          <span>
            ✦
          </span>

        </button>

      </form>


      <p
        id="loginMessage"
        class="login-message"
      ></p>


    </div>

  </section>



  <!-- =========================================================
       ADMIN
  ========================================================== -->

  <section
    id="adminView"
    class="admin-view hidden"
  >


    <!-- =======================================================
         SIDEBAR
    ======================================================== -->

    <aside class="sidebar">


      <div class="sidebar-brand">

        <span>
          SCHRITT
        </span>

        <strong>
          ADMIN.
        </strong>

        <small>
          CONTENT MANAGEMENT
        </small>

      </div>


      <nav class="sidebar-menu">


        <button
          class="side-link active"
          data-panel="dashboard"
        >

          <span>
            01
          </span>

          DASHBOARD

        </button>


        <button
          class="side-link"
          data-panel="livers"
        >

          <span>
            02
          </span>

          LIVER

        </button>


        <button
          class="side-link"
          data-panel="top"
        >

          <span>
            03
          </span>

          TOP LIVER

        </button>


        <button
          class="side-link"
          data-panel="news"
        >

          <span>
            04
          </span>

          NEWS

        </button>


        <button
          class="side-link"
          data-panel="office"
        >

          <span>
            05
          </span>

          OFFICE EVENT

        </button>


        <button
          class="side-link"
          data-panel="platform"
        >

          <span>
            06
          </span>

          PF EVENT

        </button>


        <button
          class="side-link"
          data-panel="images"
        >

          <span>
            07
          </span>

          IMAGE

        </button>


      </nav>


      <div class="sidebar-bottom">

        <button
          id="resetDemoButton"
          class="sidebar-small-button"
        >
          DATA RESET
        </button>


        <button
          id="logoutButton"
          class="sidebar-small-button logout"
        >
          LOGOUT
        </button>

      </div>


    </aside>



    <!-- =======================================================
         MAIN
    ======================================================== -->

    <main class="admin-main">


      <!-- =====================================================
           HEADER
      ====================================================== -->

      <header class="admin-header">

        <div>

          <span class="mini-label">
            SCHRITT PRODUCTION / ADMIN
          </span>

          <h2 id="pageTitle">
            DASHBOARD
          </h2>

        </div>


        <div class="connection-status">

          <span class="status-dot"></span>

          LOCAL DATA

        </div>

      </header>



      <!-- =====================================================
           DASHBOARD
      ====================================================== -->

      <section
        id="panel-dashboard"
        class="panel active"
      >


        <div class="stat-grid">


          <article class="stat-card">

            <span>
              ALL LIVER
            </span>

            <strong id="statLivers">
              0
            </strong>

          </article>


          <article class="stat-card">

            <span>
              PUBLISHED
            </span>

            <strong id="statPublished">
              0
            </strong>

          </article>


          <article class="stat-card">

            <span>
              NEWS
            </span>

            <strong id="statNews">
              0
            </strong>

          </article>


          <article class="stat-card">

            <span>
              EVENT
            </span>

            <strong id="statEvents">
              0
            </strong>

          </article>


        </div>


        <div class="dashboard-grid">


          <article class="dashboard-section">


            <div class="dashboard-section-head">

              <div>

                <span class="mini-label">
                  CURRENT
                </span>

                <h3>
                  TOP LIVER
                </h3>

              </div>

            </div>


            <div
              id="dashboardTop"
              class="dashboard-top"
            ></div>


          </article>


          <article class="dashboard-help">

            <span class="help-symbol">
              ✦
            </span>


            <div>

              <span class="mini-label">
                ADMIN GUIDE
              </span>

              <h3>
                コードを触らず更新
              </h3>

              <p>
                ライバー情報、プロフィール画像、
                TOPライバー、NEWS、事務所イベント、
                PFイベントをここから管理します。
              </p>

              <p>
                ライバー画像背景のメインカラーは
                管理画面から変更せず、
                公式HP側のコードで管理します。
              </p>

            </div>


          </article>


        </div>


      </section>



      <!-- =====================================================
           LIVER
      ====================================================== -->

      <section
        id="panel-livers"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              CREATOR DATABASE
            </span>

            <p>
              所属ライバーのプロフィール・画像・PFを管理
            </p>

          </div>


          <button
            id="addLiverButton"
            class="primary-button"
          >
            ＋ ADD LIVER
          </button>


        </div>


        <div
          id="liverFilters"
          class="filter-row"
        ></div>


        <div
          id="liverGrid"
          class="liver-grid"
        ></div>


      </section>



      <!-- =====================================================
           TOP LIVER
      ====================================================== -->

      <section
        id="panel-top"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              MONTHLY UPDATE
            </span>

            <p>
              月1回のTOPライバー更新
            </p>

          </div>


        </div>


        <div id="topPanelContent"></div>


      </section>



      <!-- =====================================================
           NEWS
      ====================================================== -->

      <section
        id="panel-news"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              INFORMATION
            </span>

            <p>
              公式HPのお知らせを管理
            </p>

          </div>


          <button
            id="addNewsButton"
            class="primary-button"
          >
            ＋ ADD NEWS
          </button>


        </div>


        <div
          id="newsList"
          class="content-list"
        ></div>


      </section>



      <!-- =====================================================
           OFFICE EVENT
      ====================================================== -->

      <section
        id="panel-office"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              SCHRITT EVENT
            </span>

            <p>
              事務所イベントを管理
            </p>

          </div>


          <button
            id="addOfficeEventButton"
            class="primary-button"
          >
            ＋ ADD EVENT
          </button>


        </div>


        <div
          id="officeEventList"
          class="content-list"
        ></div>


      </section>



      <!-- =====================================================
           PLATFORM EVENT
      ====================================================== -->

      <section
        id="panel-platform"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              PLATFORM EVENT
            </span>

            <p>
              IRIAM / TikTok / Mirrativのイベント管理
            </p>

          </div>


          <button
            id="addPlatformEventButton"
            class="primary-button"
          >
            ＋ ADD PF EVENT
          </button>


        </div>


        <div
          id="platformEventList"
          class="content-list"
        ></div>


      </section>



      <!-- =====================================================
           IMAGE
      ====================================================== -->

      <section
        id="panel-images"
        class="panel"
      >


        <div class="panel-toolbar">


          <div>

            <span class="mini-label">
              STORAGE
            </span>

            <p>
              使用中 / アップロード済み画像
            </p>

          </div>


          <button
            id="uploadImageButton"
            class="primary-button"
          >
            ＋ UPLOAD IMAGE
          </button>


        </div>


        <div
          id="imageLibrary"
          class="image-library"
        ></div>


      </section>


    </main>


  </section>



  <!-- =========================================================
       MODAL
  ========================================================== -->

  <div
    id="modal"
    class="modal hidden"
  >


    <div
      id="modalCard"
      class="modal-card"
    >


      <button
        id="modalClose"
        class="modal-close"
        type="button"
      >
        ×
      </button>


      <div id="modalBody"></div>


    </div>


  </div>



  <!-- =========================================================
       TOAST
  ========================================================== -->

  <div
    id="toast"
    class="toast"
  ></div>


</div>


<script src="./app.js"></script>


</body>

</html>
