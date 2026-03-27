<script setup>
import { useTheme } from "./utils/useTheme";

const { theme, toggleTheme } = useTheme();
const logoSrc = computed(() =>
  theme.value === "dark"
    ? "https://vercel.com/vc-ap-vercel-marketing/_next/static/media/vercel-logotype-dark.92ade1b3.svg?dpl=dpl_HGhoQh2LPKG7i1Hjw99sZiLDuc1R&dpl=dpl_HGhoQh2LPKG7i1Hjw99sZiLDuc1R"
    : "https://vercel.com/vc-ap-vercel-marketing/_next/static/media/vercel-logotype-light.03d65485.svg?dpl=dpl_dZnf4z6cmQXCc42uUDJiZimDBXM3",
);
const images = Array.from({ length: 100 }).map(
  (_, i) =>
    "https://tse2.mm.bing.net/th/id/OIP.qOVNXup8kQ0DZg7RTVN3ZwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
);
const refer = ref(11111);
console.log(
  "%c [ refer ]-15",
  "font-size:13px; background:pink; color:#bf2c9f;",
  refer,
);
const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log(
  "%c [ arr ]-21",
  "font-size:13px; background:#5ec3f4; color:#a2ffff;",
  arr,
);
</script>

<template>
  <div>
    <section class="box-nav">
      <div class="header content">
        <div class="nav_left">
          <div class="logo_img">
            <img :src="logoSrc" alt="" />
          </div>
          <div class="menu">
            <div class="menu_nav">
              Products <i class="iconfont icon-back"></i>
            </div>
            <div class="menu_nav">
              Resources<i class="iconfont icon-back"></i>
            </div>
            <div class="menu_nav">
              Solutions<i class="iconfont icon-back"></i>
            </div>
            <div class="menu_nav">Enterprise</div>
            <div class="menu_nav">Pricing</div>
          </div>
        </div>
        <div class="nav_right">
          <div class="log_btn">Log In</div>
          <div class="log_btn">Contact</div>
          <div class="log_btn sing">Sign Up</div>
        </div>
      </div>
    </section>
    <section class="box-1">
      <div class="stack_module">
        <h1 class="site_title">Build and deploy on the AI Cloud.</h1>
        <div class="site_desc">
          <p>Vercel provides the developer tools and cloud infrastructure</p>
          <p>to build, scale, and secure a faster, more personalized web.</p>
        </div>
        <div class="btn_list">
          <button class="left">
            <span>
              <svg
                aria-label="Vercel logomark"
                height="14"
                role="img"
                viewBox="0 0 74 64"
                aria-hidden="true"
                style="width: auto; overflow: visible"
              >
                <path
                  d="M37.5896 0.25L74.5396 64.25H0.639648L37.5896 0.25Z"
                  fill="var(--ds-background-200)"
                ></path>
              </svg>
            </span>
            Start Deploying
          </button>
          <button class="right">
            <span>
              <svg
                aria-label="Vercel logomark"
                height="14"
                role="img"
                viewBox="0 0 74 64"
                aria-hidden="true"
                style="width: auto; overflow: visible"
              >
                <path
                  d="M37.5896 0.25L74.5396 64.25H0.639648L37.5896 0.25Z"
                  fill="var(--ds-background-200)"
                ></path>
              </svg>
            </span>
            Get a Demo
          </button>
        </div>
        <div class="bg_box"></div>
      </div>
    </section>
    <section class="box-2">
      <div class="stack_module1">
        <div class="btn_nav">
          <span>
            <img
              style="height: 24px; vertical-align: middle"
              src="https://vercel.com/vc-ap-vercel-marketing/_next/static/media/runway-light.233ec216.svg?dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE&dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE"
              alt=""
            />
            build times went from 7m to 40s.
          </span>
          <span>
            <img
              style="height: 32px; vertical-align: middle"
              src="https://vercel.com/vc-ap-vercel-marketing/_next/static/media/leonardo-ai-light.a05b9a8e.svg?dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE&dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE"
              alt=""
            />
            saw a 95% reduction in page
          </span>
          <span>
            load times.
            <img
              style="height: 29px; vertical-align: middle"
              src="https://vercel.com/vc-ap-vercel-marketing/_next/static/media/zapier-light.8c5e4b5c.svg?dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE&dpl=dpl_J7i23xqxMyepK3XxBMZuELs4YNzE"
              alt=""
            />
            saw 24x faster builds.
          </span>
          <div class="span_nav">
            <div class="box active">AI Apps</div>
            <div class="box">Web Apps</div>
            <div class="box">Ecommerce</div>
            <div class="box">Marketing</div>
            <div class="box">Platforms</div>
          </div>
        </div>
        <div class="btn_go">
          <p>
            Get started using our pre-built templates. Easily stream
            long-running LLM responses for a better user experience with
            zero-config infrastructure that's always globally performant.
          </p>
          <button class="btn">
            Deploy AI Apps in seconds
            <span
              ><svg
                class="stories-module__wnRniG__icon"
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                viewBox="0 0 16 16"
                width="16"
                style="color: #ffffff"
              >
                <path
                  d="M2.5 0.5V0H3.5V0.5C3.5 1.60457 4.39543 2.5 5.5 2.5H6V3V3.5H5.5C4.39543 3.5 3.5 4.39543 3.5 5.5V6H3H2.5V5.5C2.5 4.39543 1.60457 3.5 0.5 3.5H0V3V2.5H0.5C1.60457 2.5 2.5 1.60457 2.5 0.5Z"
                  fill="currentColor"
                ></path>
                <path
                  d="M14.5 4.5V5H13.5V4.5C13.5 3.94772 13.0523 3.5 12.5 3.5H12V3V2.5H12.5C13.0523 2.5 13.5 2.05228 13.5 1.5V1H14H14.5V1.5C14.5 2.05228 14.9477 2.5 15.5 2.5H16V3V3.5H15.5C14.9477 3.5 14.5 3.94772 14.5 4.5Z"
                  fill="currentColor"
                ></path>
                <path
                  d="M8.40706 4.92939L8.5 4H9.5L9.59294 4.92939C9.82973 7.29734 11.7027 9.17027 14.0706 9.40706L15 9.5V10.5L14.0706 10.5929C11.7027 10.8297 9.82973 12.7027 9.59294 15.0706L9.5 16H8.5L8.40706 15.0706C8.17027 12.7027 6.29734 10.8297 3.92939 10.5929L3 10.5V9.5L3.92939 9.40706C6.29734 9.17027 8.17027 7.29734 8.40706 4.92939Z"
                  fill="currentColor"
                ></path></svg
            ></span>
          </button>
        </div>
      </div>
    </section>
    <section class="box-3">
      <div class="content">
        <div class="desc_box first">
          <p class="title_1">
            Your product, <br />
            delivered.
          </p>
          <p class="title_2">
            Security, speed, and AI<br />
            included, so you can<br />
            focus on your user.
          </p>
        </div>
        <div class="desc_box second">
          <div class="nav_top">
            <h1 class="title">Agents</h1>
            <p class="desc">
              Deliver more value to users by executing complex workflows.
            </p>
            <div class="jiantou">-></div>
          </div>
          <div class="img">
            <img
              src="https://lishhsx6kmthaacj.public.blob.vercel-storage.com/delivered-web-agents-min.svg"
              alt=""
            />
          </div>
        </div>
        <div class="desc_box three">
          <div class="nav_top">
            <h1 class="title">AI Apps</h1>
            <p class="desc">
              Enrich any product or feature with the<br />
              latest models and tools.
            </p>
            <div class="jiantou">-></div>
          </div>

          <ul class="img">
            <li>
              <span
                ><svg
                  data-testid="geist-icon"
                  height="11"
                  stroke-linejoin="round"
                  style="color: #666666"
                  viewBox="0 0 16 16"
                  width="11"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M7 2H9V0.75V0H10.5V0.75V2H13C13.5523 2 14 2.44772 14 3V5.5H15.25H16V7H15.25H14V9H15.25H16V10.5H15.25H14V13C14 13.5523 13.5523 14 13 14H10.5V15.25V16H9V15.25V14H7V15.25V16H5.5V15.25V14H3C2.44772 14 2 13.5523 2 13V10.5H0.75H0V9H0.75H2V7H0.75H0V5.5H0.75H2V3C2 2.44772 2.44772 2 3 2H5.5V0.75V0H7V0.75V2ZM3.5 8.98228V3.5H12.5V9H10C9.56114 9 9.29513 8.85208 9.13685 8.68588C8.96919 8.50984 8.875 8.26309 8.875 8C8.875 7.73691 8.96919 7.49016 9.13685 7.31412C9.29513 7.14792 9.56114 7 10 7V5.5C8.82792 5.5 7.9118 5.74294 7.16034 6.13019C6.41599 6.51379 5.87229 7.01955 5.42887 7.4794C5.29221 7.62111 5.17056 7.75171 5.05789 7.87267L5.05789 7.87267C4.78031 8.17066 4.55724 8.41014 4.2986 8.6132C4.04734 8.81045 3.80061 8.93775 3.5 8.98228ZM3.5 10.4907V12.5H12.5V10.5H10C9.18886 10.5 8.51737 10.2104 8.05065 9.72037C7.59331 9.24016 7.375 8.61191 7.375 8C7.375 7.91436 7.37928 7.8284 7.38788 7.74258C7.06615 7.96886 6.78522 8.23377 6.50863 8.5206C6.41912 8.61343 6.32548 8.71405 6.22828 8.8185L6.22819 8.8186C5.92315 9.14637 5.58298 9.5119 5.22484 9.79305C4.75982 10.1581 4.20727 10.437 3.5 10.4907Z"
                    fill="#666666"
                  ></path></svg
              ></span>

              Fluid
            </li>
            <li>AI <span class="sdk">SDK</span></li>
            <li>AI <span class="sdk">Gateway</span></li>
            <li class="no_br">Workflow</li>
            <li class="no_br">Sandbox</li>
            <li class="no_br">BotID</li>
          </ul>
        </div>
      </div>
      <div class="content">
        <div class="desc_box second">
          <div class="nav_top">
            <h1 class="title">Web Apps</h1>
            <p class="desc">
              Ship beautiful interfaces that don’t compromise speed or
              functionality.
            </p>
            <div class="jiantou">-></div>
          </div>
          <div class="img">
            <img
              src="https://lishhsx6kmthaacj.public.blob.vercel-storage.com/delivered-web-apps-min.svg"
              alt=""
            />
          </div>
        </div>
        <div class="desc_box second">
          <div class="nav_top">
            <h1 class="title">Composable Commerce</h1>
            <p class="desc">
              Increase conversion with fast,<br />
              branded storefronts.
            </p>
            <div class="jiantou">-></div>
          </div>
          <div class="img">
            <img
              src="https://lishhsx6kmthaacj.public.blob.vercel-storage.com/delivered-commerce-min.svg"
              alt=""
            />
          </div>
        </div>
        <div class="desc_box three">
          <div class="nav_top">
            <h1 class="title">Multi-tenant Platform</h1>
            <p class="desc">
              Serve millions securely across<br />
              isolated environments.
            </p>
            <div class="jiantou">-></div>
          </div>

          <ul class="img">
            <li>
              <span
                ><svg
                  data-testid="geist-icon"
                  height="11"
                  stroke-linejoin="round"
                  style="color: #666666"
                  viewBox="0 0 16 16"
                  width="11"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M7 2H9V0.75V0H10.5V0.75V2H13C13.5523 2 14 2.44772 14 3V5.5H15.25H16V7H15.25H14V9H15.25H16V10.5H15.25H14V13C14 13.5523 13.5523 14 13 14H10.5V15.25V16H9V15.25V14H7V15.25V16H5.5V15.25V14H3C2.44772 14 2 13.5523 2 13V10.5H0.75H0V9H0.75H2V7H0.75H0V5.5H0.75H2V3C2 2.44772 2.44772 2 3 2H5.5V0.75V0H7V0.75V2ZM3.5 8.98228V3.5H12.5V9H10C9.56114 9 9.29513 8.85208 9.13685 8.68588C8.96919 8.50984 8.875 8.26309 8.875 8C8.875 7.73691 8.96919 7.49016 9.13685 7.31412C9.29513 7.14792 9.56114 7 10 7V5.5C8.82792 5.5 7.9118 5.74294 7.16034 6.13019C6.41599 6.51379 5.87229 7.01955 5.42887 7.4794C5.29221 7.62111 5.17056 7.75171 5.05789 7.87267L5.05789 7.87267C4.78031 8.17066 4.55724 8.41014 4.2986 8.6132C4.04734 8.81045 3.80061 8.93775 3.5 8.98228ZM3.5 10.4907V12.5H12.5V10.5H10C9.18886 10.5 8.51737 10.2104 8.05065 9.72037C7.59331 9.24016 7.375 8.61191 7.375 8C7.375 7.91436 7.37928 7.8284 7.38788 7.74258C7.06615 7.96886 6.78522 8.23377 6.50863 8.5206C6.41912 8.61343 6.32548 8.71405 6.22828 8.8185L6.22819 8.8186C5.92315 9.14637 5.58298 9.5119 5.22484 9.79305C4.75982 10.1581 4.20727 10.437 3.5 10.4907Z"
                    fill="#666666"
                  ></path></svg
              ></span>

              Fluid
            </li>
            <li>AI <span class="sdk">SDK</span></li>
            <li>AI <span class="sdk">Gateway</span></li>
            <li class="no_br">Workflow</li>
            <li class="no_br">Sandbox</li>
            <li class="no_br">BotID</li>
          </ul>
        </div>
      </div>
      <div class="content">
        <div class="desc_box last_first">
          <div class="last_left">
            <div>
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: currentColor"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  d="M13.7974 2.11525C12.3195 -0.0135593 9.37709 -0.637288 7.26183 0.705085L3.53302 3.09153C2.51607 3.72881 1.81098 4.77288 1.60759 5.95254C1.43132 6.94237 1.58048 7.95932 2.05505 8.84068C1.72963 9.32881 1.51268 9.87119 1.41776 10.4407C1.20082 11.6475 1.48556 12.8949 2.19065 13.8847C3.68217 16.0136 6.61098 16.6373 8.72624 15.2949L12.4551 12.922C13.472 12.2847 14.1771 11.2407 14.3805 10.061C14.5567 9.07119 14.4076 8.05424 13.933 7.17288C14.2584 6.68475 14.4754 6.14237 14.5703 5.57288C14.8008 4.35254 14.5161 3.10508 13.7974 2.11525Z"
                  fill="#FF3E00"
                ></path>
                <path
                  d="M6.8958 14.0881C5.68902 14.4 4.428 13.9254 3.72292 12.9085C3.28902 12.3119 3.12631 11.5661 3.24834 10.8339C3.27546 10.7119 3.30258 10.6034 3.3297 10.4814L3.3975 10.2644L3.58733 10.4C4.03478 10.7254 4.52292 10.9695 5.05173 11.1322L5.18733 11.1729L5.17377 11.3085C5.16021 11.4983 5.21445 11.7017 5.32292 11.8644C5.53987 12.1763 5.91953 12.3254 6.28563 12.2305C6.36699 12.2034 6.44834 12.1763 6.51614 12.1356L10.2314 9.76271C10.4212 9.64068 10.5433 9.46441 10.5839 9.24746C10.6246 9.03051 10.5704 8.8 10.4483 8.62373C10.2314 8.31186 9.85173 8.17627 9.48563 8.27119C9.40428 8.29831 9.32292 8.32542 9.25512 8.3661L7.83139 9.27458C7.60089 9.42373 7.34326 9.5322 7.07207 9.6C5.86529 9.91187 4.60428 9.43729 3.89919 8.42034C3.47885 7.82373 3.30258 7.07797 3.43817 6.34576C3.56021 5.64068 3.99411 5.00339 4.60428 4.62373L8.33309 2.25085C8.5636 2.1017 8.82123 1.99322 9.09241 1.91186C10.2992 1.6 11.5602 2.07458 12.2653 3.09153C12.6992 3.68814 12.8619 4.4339 12.7399 5.1661C12.7128 5.28814 12.6856 5.39661 12.645 5.51864L12.5772 5.73559L12.3873 5.6C11.9399 5.27458 11.4517 5.03051 10.9229 4.8678L10.7873 4.82712L10.8009 4.69153C10.8144 4.50169 10.7602 4.29831 10.6517 4.13559C10.4348 3.82373 10.0551 3.68814 9.68902 3.78305C9.60767 3.81017 9.52631 3.83729 9.45851 3.87797L5.74326 6.25085C5.55343 6.37288 5.43139 6.54915 5.39072 6.7661C5.35004 6.98305 5.40428 7.21356 5.52631 7.38983C5.74326 7.7017 6.12292 7.83729 6.48902 7.74237C6.57038 7.71525 6.65173 7.68814 6.71953 7.64746L8.14326 6.73898C8.37377 6.58983 8.63139 6.48136 8.90258 6.4C10.1094 6.08814 11.3704 6.56271 12.0755 7.57966C12.5094 8.17627 12.6721 8.92203 12.55 9.65424C12.428 10.3593 11.9941 10.9966 11.3839 11.3763L7.65512 13.7492C7.42461 13.8983 7.16699 14.0068 6.8958 14.0881Z"
                  fill="white"
                ></path>
                <defs>
                  <rect width="16" height="16" fill="white"></rect>
                </defs>
              </svg>
            </div>
            <div>
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: currentColor"
                viewBox="0 0 16 16"
                width="16"
              >
                <g clip-path="url(#clip0_872_3154)">
                  <path
                    d="M15.5957 2.32291L8.41532 15.1627C8.26707 15.4278 7.88619 15.4294 7.73571 15.1656L0.41293 2.32415C0.248995 2.03667 0.494822 1.68845 0.820594 1.74668L8.00869 3.03151C8.05454 3.0397 8.10149 3.03963 8.14734 3.03127L15.1851 1.74852C15.5098 1.68934 15.7568 2.03487 15.5957 2.32291Z"
                    fill="url(#paint0_linear_872_3154__S_1_)"
                  ></path>
                  <path
                    d="M11.4327 0.0614385L6.11901 1.10264C6.03167 1.11975 5.96701 1.19377 5.96174 1.28259L5.63487 6.80312C5.62719 6.93315 5.7466 7.03407 5.87351 7.0048L7.35292 6.66337C7.49134 6.63145 7.61641 6.75336 7.58797 6.89256L7.14843 9.04488C7.11885 9.18974 7.25485 9.3136 7.39632 9.27063L8.31007 8.99301C8.45173 8.95001 8.58785 9.07422 8.55788 9.2192L7.85938 12.6C7.81567 12.8115 8.09696 12.9268 8.21427 12.7455L8.29263 12.6244L12.6225 3.9833C12.695 3.83861 12.57 3.67364 12.4111 3.7043L10.8883 3.9982C10.7452 4.02579 10.6234 3.89253 10.6638 3.75252L11.6577 0.306999C11.6982 0.166755 11.576 0.0333714 11.4327 0.0614385Z"
                    fill="url(#paint1_linear_872_3154__S_1_)"
                  ></path>
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_872_3154__S_1_"
                    x1="0.234138"
                    y1="1.2878"
                    x2="9.17072"
                    y2="13.4244"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#41D1FF"></stop>
                    <stop offset="1" stop-color="#BD34FE"></stop>
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_872_3154__S_1_"
                    x1="7.59608"
                    y1="0.344123"
                    x2="9.21267"
                    y2="11.4337"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#FFEA83"></stop>
                    <stop offset="0.0833333" stop-color="#FFDD35"></stop>
                    <stop offset="1" stop-color="#FFA800"></stop>
                  </linearGradient>
                  <clipPath id="clip0_872_3154">
                    <rect width="16" height="16" fill="white"></rect>
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div>
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: currentColor"
                viewBox="0 0 16 16"
                width="16"
              >
                <g clip-path="url(#clip0_53_108)">
                  <circle
                    cx="8"
                    cy="8"
                    r="7.375"
                    fill="black"
                    stroke="var(--ds-gray-1000)"
                    strokewidth="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></circle>
                  <path
                    d="M10.63 11V5"
                    stroke="url(#paint0_linear_53_108_S_2_)"
                    strokewidth="1.25"
                    stroke-miterlimit="1.41421"
                  ></path>
                  <path
                    fill-rule="evenodd"
                    cliprule="evenodd"
                    d="M5.995 5.00087V5H4.745V11H5.995V6.96798L12.3615 14.7076C12.712 14.4793 13.0434 14.2242 13.353 13.9453L5.99527 5.00065L5.995 5.00087Z"
                    fill="url(#paint1_linear_53_108_S_2_)"
                  ></path>
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_53_108_S_2_"
                    x1="11.13"
                    y1="5"
                    x2="11.13"
                    y2="11"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="white"></stop>
                    <stop
                      offset="0.609375"
                      stop-color="white"
                      stop-opacity="0.57"
                    ></stop>
                    <stop
                      offset="0.796875"
                      stop-color="white"
                      stop-opacity="0"
                    ></stop>
                    <stop offset="1" stop-color="white" stop-opacity="0"></stop>
                  </linearGradient>
                  <linearGradient
                    id="paint1_linear_53_108_S_2_"
                    x1="9.9375"
                    y1="9.0625"
                    x2="13.5574"
                    y2="13.3992"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="white"></stop>
                    <stop offset="1" stop-color="white" stop-opacity="0"></stop>
                  </linearGradient>
                  <clipPath id="clip0_53_108">
                    <rect width="16" height="16" fill="red"></rect>
                  </clipPath>
                </defs>
              </svg>
            </div>
            <div>
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: currentColor"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  d="M8.97614 13.3333H14.924C15.1129 13.3333 15.2985 13.2841 15.4621 13.1905C15.6257 13.0968 15.7616 12.9621 15.856 12.8C15.9504 12.6378 16.0001 12.4538 16 12.2666C15.9999 12.0794 15.9501 11.8955 15.8555 11.7334L11.8611 4.87625C11.7667 4.71411 11.6309 4.57946 11.4673 4.48585C11.3037 4.39225 11.1182 4.34295 10.9293 4.34295C10.7404 4.34295 10.5549 4.39225 10.3913 4.48585C10.2277 4.57946 10.0919 4.71411 9.99751 4.87625L8.97614 6.63074L6.97922 3.19987C6.88473 3.03776 6.74885 2.90313 6.58524 2.80953C6.42162 2.71594 6.23604 2.66666 6.04713 2.66666C5.85822 2.66666 5.67264 2.71594 5.50903 2.80953C5.3454 2.90313 5.20953 3.03776 5.11504 3.19987L0.144471 11.7334C0.0499099 11.8955 8.22996e-05 12.0794 1.01863e-07 12.2666C-8.20958e-05 12.4538 0.0495838 12.6378 0.144003 12.8C0.238421 12.9621 0.374263 13.0968 0.537867 13.1905C0.701468 13.2841 0.887063 13.3333 1.07598 13.3333H4.80956C6.28885 13.3333 7.37977 12.6893 8.13042 11.4329L9.95287 8.3048L10.929 6.63074L13.8586 11.6593H9.95287L8.97614 13.3333ZM4.74869 11.6575L2.14313 11.657L6.04887 4.95264L7.99769 8.3048L6.69287 10.5453C6.19436 11.3605 5.62804 11.6575 4.74869 11.6575Z"
                  fill="#00DC82"
                ></path>
              </svg>
            </div>
            <div>
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: #171717"
                viewBox="0 0 16 16"
                width="16"
              >
                <g clip-path="url(#clip0_872_3187)">
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M7.26824e-06 2.99332C2.42358e-06 2.99555 0 2.99777 0 3V13C0 13.6479 0.205396 14.2479 0.554626 14.7383L2.03387 13.259C2.01178 13.1764 2 13.0896 2 13V8H7.26824e-06V2.99332ZM8.00001 2H13C13.5523 2 14 2.44772 14 3V13C14 13.5523 13.5523 14 13 14H8.50001V16H13C14.6569 16 16 14.6569 16 13V3C16 1.34315 14.6569 0 13 0H8.00001V2ZM7.50001 16V14H3C2.91042 14 2.82359 13.9882 2.74098 13.9661L1.26173 15.4454C1.75214 15.7946 2.35208 16 3 16H7.50001Z"
                    fill="url(#paint0_linear_872_3187)"
                  ></path>
                  <mask id="path-2-inside-1_872_3187" fill="white">
                    <rect x="3.5" y="3.5" width="9" height="9" rx="0.5"></rect>
                  </mask>
                  <rect
                    x="3.5"
                    y="3.5"
                    width="9"
                    height="9"
                    rx="0.5"
                    stroke="var(--ds-gray-1000)"
                    fill="transparent"
                    stroke-width="4"
                    mask="url(#path-2-inside-1_872_3187)"
                  ></rect>
                </g>
                <defs>
                  <linearGradient
                    id="paint0_linear_872_3187"
                    x1="8.68832"
                    y1="1.98437"
                    x2="1.79792"
                    y2="8.82805"
                    gradientUnits="userSpaceOnUse"
                  >
                    <stop stop-color="#0096FF"></stop>
                    <stop offset="1" stop-color="#FF1E56"></stop>
                  </linearGradient>
                  <clipPath id="clip0_872_3187">
                    <rect width="16" height="16" fill="white"></rect>
                  </clipPath>
                </defs>
              </svg>
            </div>
          </div>
          <div class="last_middle"></div>
          <div class="last_svg">
            <svg
              data-testid="geist-icon"
              height="20"
              stroke-linejoin="round"
              style="color: currentColor"
              viewBox="0 0 16 16"
              width="20"
            >
              <g clip-path="url(#clip0_872_3186)">
                <circle
                  cx="8"
                  cy="8"
                  r="7.25"
                  fill="currentColor"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                ></circle>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M8 4.5L11.5 10.625H4.5L8 4.5Z"
                  fill="#ffffff"
                ></path>
              </g>
              <defs>
                <clipPath id="clip0_872_3186">
                  <rect width="20" height="20" fill="white"></rect>
                </clipPath>
              </defs>
            </svg>
          </div>
          <div class="line_svg">
            <svg
              class="framework-defined-infra-flow-module___hak3G__twistedLine framework-defined-infra-flow-module___hak3G__blue"
              fill="none"
              height="75"
              preserveAspectRatio="none"
              viewBox="0 0 96 75"
              width="96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 74v0a57.893 57.893 0 0051.922-32.287l9.463-19.188A38.595 38.595 0 0196 1v0"
                stroke="#52aeff"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              ></path>
            </svg>
            <svg
              class="framework-defined-infra-flow-module___hak3G__twistedLine framework-defined-infra-flow-module___hak3G__red"
              fill="none"
              height="75"
              preserveAspectRatio="none"
              viewBox="0 0 96 75"
              width="96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 25H14.3667C28.4727 25 42.2631 20.8246 54 13V13C65.7369 5.1754 79.5273 1 93.6333 1H96"
                stroke="#e5484d"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              ></path>
            </svg>
            <svg
              class="framework-defined-infra-flow-module___hak3G__twistedLine framework-defined-infra-flow-module___hak3G__amber"
              fill="none"
              height="75"
              preserveAspectRatio="none"
              viewBox="0 0 96 75"
              width="96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 25H14.3667C28.4727 25 42.2631 20.8246 54 13V13C65.7369 5.1754 79.5273 1 93.6333 1H96"
                stroke="#ffb224"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              ></path>
            </svg>
            <svg
              class="framework-defined-infra-flow-module___hak3G__twistedLine framework-defined-infra-flow-module___hak3G__green"
              fill="none"
              height="75"
              preserveAspectRatio="none"
              viewBox="0 0 96 75"
              width="96"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 74v0a57.893 57.893 0 0051.922-32.287l9.463-19.188A38.595 38.595 0 0196 1v0"
                stroke="#45dec5"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              ></path>
            </svg>
          </div>
          <div class="img_svg">
            <div class="bs">
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: #666666"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M14.5 2.5H1.5V9.18933L2.96966 7.71967L3.18933 7.5H3.49999H6.63001H6.93933L6.96966 7.46967L10.4697 3.96967L11.5303 3.96967L14.5 6.93934V2.5ZM8.00066 8.55999L9.53034 10.0897L10.0607 10.62L9.00001 11.6807L8.46968 11.1503L6.31935 9H3.81065L1.53032 11.2803L1.5 11.3106V12.5C1.5 13.0523 1.94772 13.5 2.5 13.5H13.5C14.0523 13.5 14.5 13.0523 14.5 12.5V9.06066L11 5.56066L8.03032 8.53033L8.00066 8.55999ZM4.05312e-06 10.8107V12.5C4.05312e-06 13.8807 1.11929 15 2.5 15H13.5C14.8807 15 16 13.8807 16 12.5V9.56066L16.5607 9L16.0303 8.46967L16 8.43934V2.5V1H14.5H1.5H4.05312e-06V2.5V10.6893L-0.0606689 10.75L4.05312e-06 10.8107Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <div class="bs">
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: #666666"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M13.5 1.5H2.5V13.5C2.5 14.0523 2.94772 14.5 3.5 14.5H12.5C13.0523 14.5 13.5 14.0523 13.5 13.5V1.5ZM2.5 0H1V1.5V13.5C1 14.8807 2.11929 16 3.5 16H12.5C13.8807 16 15 14.8807 15 13.5V1.5V0H13.5H2.5ZM9.75 4.5C9.19772 4.5 8.75 4.94772 8.75 5.5V6.5H9.75H10.5V8H9.75H8.75V10.5C8.75 11.8807 7.63071 13 6.25 13H5.5V11.5H6.25C6.80228 11.5 7.25 11.0523 7.25 10.5V8H6.25H5.5V6.5H6.25H7.25V5.5C7.25 4.11929 8.36929 3 9.75 3H10.5V4.5H9.75Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <div class="bs">
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: #666666"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M0 5.25136V4.2487L0.463236 4.05702L7.71324 1.05702L8 0.938354L8.28676 1.05702L15.5368 4.05702L16 4.2487V5.25136L15.5368 5.44304L8.28676 8.44304L8 8.5617L7.71324 8.44304L0.463236 5.44304L0 5.25136ZM0 8.45825V6.83491L0.536764 7.05702L8 10.1453L15.4632 7.05702L16 6.83491V8.45825L8.28676 11.6499L8 11.7686L7.71324 11.6499L0 8.45825ZM0 11.7083V10.0849L0.536764 10.307L8 13.3953L15.4632 10.307L16 10.0849V11.7083L8.28676 14.8999L8 15.0186L7.71324 14.8999L0 11.7083ZM8 6.93835L2.71154 4.75003L8 2.5617L13.2885 4.75003L8 6.93835Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
            <div class="bs">
              <svg
                data-testid="geist-icon"
                height="16"
                stroke-linejoin="round"
                style="color: #666666"
                viewBox="0 0 16 16"
                width="16"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M3.30204 0.785875C4.54182 0.289965 6.20312 0 8 0C9.79688 0 11.4582 0.289965 12.698 0.785875C13.3158 1.033 13.8661 1.34602 14.2742 1.73197C14.6839 2.11942 15 2.63215 15 3.25V8V12.75C15 13.3679 14.6839 13.8806 14.2742 14.268C13.8661 14.654 13.3158 14.967 12.698 15.2141C11.4582 15.71 9.79688 16 8 16C6.20312 16 4.54182 15.71 3.30204 15.2141C2.68423 14.967 2.13394 14.654 1.72583 14.268C1.31613 13.8806 1 13.3679 1 12.75V8V3.25C1 2.63215 1.31613 2.11942 1.72583 1.73197C2.13394 1.34602 2.68423 1.033 3.30204 0.785875ZM2.5 5.33081V8C2.5 8.0725 2.53365 8.21745 2.75649 8.4282C2.98091 8.64044 3.34591 8.86612 3.85913 9.07141C4.8814 9.48032 6.3451 9.75 8 9.75C9.6549 9.75 11.1186 9.48032 12.1409 9.07141C12.6541 8.86612 13.0191 8.64044 13.2435 8.4282C13.4664 8.21745 13.5 8.0725 13.5 8V5.33081C13.2518 5.47297 12.982 5.60051 12.698 5.71412C11.4582 6.21004 9.79688 6.5 8 6.5C6.20312 6.5 4.54182 6.21004 3.30204 5.71412C3.018 5.60051 2.74824 5.47297 2.5 5.33081ZM13.5 3.25C13.5 3.3225 13.4664 3.46746 13.2435 3.6782C13.0191 3.89044 12.6541 4.11612 12.1409 4.32141C11.1186 4.73032 9.6549 5 8 5C6.3451 5 4.8814 4.73032 3.85913 4.32141C3.34591 4.11612 2.98091 3.89044 2.75649 3.6782C2.53365 3.46746 2.5 3.3225 2.5 3.25C2.5 3.1775 2.53365 3.03254 2.75649 2.8218C2.98091 2.60956 3.34591 2.38388 3.85913 2.17859C4.8814 1.76968 6.3451 1.5 8 1.5C9.6549 1.5 11.1186 1.76968 12.1409 2.17859C12.6541 2.38388 13.0191 2.60956 13.2435 2.8218C13.4664 3.03254 13.5 3.1775 13.5 3.25ZM13.5 10.0808C13.2518 10.223 12.982 10.3505 12.698 10.4641C11.4582 10.96 9.79688 11.25 8 11.25C6.20312 11.25 4.54182 10.96 3.30204 10.4641C3.018 10.3505 2.74824 10.223 2.5 10.0808V12.75C2.5 12.8225 2.53365 12.9675 2.75649 13.1782C2.98091 13.3904 3.34591 13.6161 3.85913 13.8214C4.8814 14.2303 6.3451 14.5 8 14.5C9.6549 14.5 11.1186 14.2303 12.1409 13.8214C12.6541 13.6161 13.0191 13.3904 13.2435 13.1782C13.4664 12.9675 13.5 12.8225 13.5 12.75V10.0808Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </div>
        </div>
        <div class="desc_box content_desc">
          <h2 class="p_one">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: #666666"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M8 0.154663L8.34601 0.334591L14.596 3.58459L15 3.79466V4.25V11.75V12.2053L14.596 12.4154L8.34601 15.6654L8 15.8453L7.65399 15.6654L1.40399 12.4154L1 12.2053V11.75V4.25V3.79466L1.40399 3.58459L7.65399 0.334591L8 0.154663ZM2.5 11.2947V5.44058L7.25 7.81559V13.7647L2.5 11.2947ZM8.75 13.7647L13.5 11.2947V5.44056L8.75 7.81556V13.7647ZM8 1.84534L12.5766 4.22519L7.99998 6.51352L3.42335 4.2252L8 1.84534Z"
                fill="currentColor"
              ></path>
            </svg>
            Framework-Defined Infrastructure
          </h2>
          <p class="p_two">
            <span>From code to infrastructure in one git push.</span>Vercel
            deeply understands your app to provision the right resources and
            optimize for high-performance apps.
          </p>
        </div>
      </div>
    </section>
    <section class="box-4">
      <div class="box_4_content">
        <div class="box-4-left">
          <h2>Scale your</h2>
          <button class="enter_btn">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: var(--ds-gray-1000)"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M2.5 2.25C2.5 1.83579 2.83579 1.5 3.25 1.5H6.75C7.16421 1.5 7.5 1.83579 7.5 2.25V7.5V14.5H2.5V2.25ZM7.5 16H1.75H1V15.25V2.25C1 1.00736 2.00736 0 3.25 0H6.75C7.99264 0 9 1.00736 9 2.25V6.5H12.25C13.4926 6.5 14.5 7.50736 14.5 8.75V15.25V16H13.75H9H8.25H7.5ZM9 14.5H13V8.75C13 8.33579 12.6642 8 12.25 8H9V14.5ZM4.75 3.5H4V5H4.75H5.25H6V3.5H5.25H4.75ZM4 6.5H4.75H5.25H6V8H5.25H4.75H4V6.5ZM10.75 9.5H10V11H10.75H11.25H12V9.5H11.25H10.75ZM4 9.5H4.75H5.25H6V11H5.25H4.75H4V9.5Z"
                fill="currentColor"
              ></path></svg
            >Enterprise
          </button>
        </div>
        <div class="box-5-right">
          <h2>without compromising</h2>
          <button class="secu_btn">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: var(--ds-gray-1000)"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.5 9.52717V4.057C3.69054 4.00405 3.8926 3.95131 4.10681 3.8954L4.10684 3.89539C4.25396 3.85699 4.40682 3.81709 4.5656 3.7746C5.15243 3.61758 5.79596 3.43066 6.38899 3.17017C6.97334 2.91351 7.55664 2.56529 8 2.05704C8.44336 2.56529 9.02666 2.91351 9.61101 3.17017C10.204 3.43066 10.8476 3.61758 11.4344 3.7746C11.5932 3.81709 11.746 3.85699 11.8932 3.89539C12.1074 3.9513 12.3094 4.00405 12.5 4.057V9.52717C12.5 10.9221 11.7257 12.2018 10.49 12.849L8 14.1533L5.50997 12.849C4.27429 12.2018 3.5 10.9221 3.5 9.52717ZM6.87802 1.06132C7.10537 0.796772 7.25 0.467199 7.25 0H8.75C8.75 0.467199 8.89463 0.796772 9.12198 1.06132C9.3643 1.34329 9.73045 1.58432 10.2142 1.79681C10.6962 2.00853 11.2465 2.17155 11.8221 2.32558C11.9557 2.36133 12.0926 2.39704 12.2305 2.43301L12.2307 2.43305C12.6631 2.54586 13.1054 2.66124 13.4872 2.78849L14 2.95943V3.5V9.52717C14 11.4801 12.916 13.2716 11.186 14.1778L8.34801 15.6644L8 15.8467L7.65199 15.6644L4.81396 14.1778C3.084 13.2716 2 11.4801 2 9.52717V3.5V2.95943L2.51283 2.78849C2.89458 2.66124 3.33687 2.54586 3.76932 2.43305L3.7694 2.43303C3.90732 2.39706 4.04424 2.36134 4.17787 2.32558C4.75351 2.17155 5.30375 2.00853 5.78576 1.79681C6.26955 1.58432 6.6357 1.34329 6.87802 1.06132ZM10.5303 7.53033L11.0607 7L10 5.93934L9.46967 6.46967L7 8.93934L6.53033 8.46967L6 7.93934L4.93934 9L5.46967 9.53033L6.46967 10.5303C6.76256 10.8232 7.23744 10.8232 7.53033 10.5303L10.5303 7.53033Z"
                fill="currentColor"
              ></path>
            </svg>
            Security
          </button>
        </div>
      </div>
    </section>
    <section class="box-5">
      <div>
        <ul>
          <p>Get Started</p>
          <li>Templates</li>
          <li>Supported frameworks</li>
          <li>Marketplace</li>
          <li>Domains</li>
        </ul>
        <ul>
          <p>Build</p>
          <li>Next.js on Vercel</li>
          <li>Turborepo</li>
          <li>v0</li>
        </ul>
        <ul>
          <p>Scale</p>
          <li>Content delivery network</li>
          <li>Fluid compute</li>
          <li>CI/CD</li>
          <li>Observability</li>
          <li>AI Gateway</li>
          <li>Vercel Agent</li>
        </ul>
        <ul>
          <p>Secure</p>
          <li>Platform security</li>
          <li>Web Application Firewall</li>
          <li>Bot management</li>
          <li>BotID</li>
          <li>Sandbox</li>
        </ul>
        <ul>
          <p>Resources</p>
          <li>Pricing</li>
          <li>Customers</li>
          <li>Enterprise</li>
          <li>Articles</li>
          <li>Startups</li>
          <li>Solution partners</li>
        </ul>
        <ul>
          <p>Learn</p>
          <li>Docs</li>
          <li>Blog</li>
          <li>Changelog</li>
          <li>Knowledge Base</li>
          <li>Academy</li>
          <li>Community</li>
        </ul>
      </div>
      <div>
        <ul>
          <p>Frameworks</p>
          <li>Next.js</li>
          <li>Nuxt</li>
          <li>Svelte</li>
          <li>Nitro</li>
          <li>Turbo</li>
        </ul>
        <ul>
          <p>SDKs</p>
          <li>AI SDK</li>
          <li>Workflow DevKit</li>
          <li>Flags SDK</li>
          <li>Chat SDK</li>
          <li>Streamdown AI</li>
        </ul>
        <ul>
          <p>Use Cases</p>
          <li>Composable commerce</li>
          <li>Multi-tenant platforms</li>
          <li>Web apps</li>
          <li>Marketing sites</li>
          <li>Platform engineers</li>
          <li>Design engineers</li>
        </ul>
        <ul>
          <p>Company</p>
          <li>About</li>
          <li>Careers</li>
          <li>Help</li>
          <li>Press</li>
          <li>Legal</li>
          <li>Privacy Policy</li>
        </ul>
        <ul>
          <p>Community</p>
          <li>Open source program</li>
          <li>Events</li>
          <li>Shipped on Vercel</li>
          <li class="svg_ab">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: currentColor"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M8 1.46252C4.40875 1.46252 1.5 4.37029 1.5 7.96032C1.5 10.8356 3.36062 13.2642 5.94438 14.1251C6.26937 14.182 6.39125 13.987 6.39125 13.8165C6.39125 13.6621 6.38313 13.1504 6.38313 12.6063C4.75 12.9068 4.3275 12.2083 4.1975 11.8428C4.12437 11.6559 3.8075 11.0793 3.53125 10.9249C3.30375 10.8031 2.97875 10.5026 3.52312 10.4945C4.035 10.4863 4.40062 10.9656 4.5225 11.1605C5.1075 12.1433 6.04188 11.8671 6.41563 11.6966C6.4725 11.2742 6.64313 10.9899 6.83 10.8275C5.38375 10.665 3.8725 10.1046 3.8725 7.61919C3.8725 6.91255 4.12438 6.32775 4.53875 5.87291C4.47375 5.71046 4.24625 5.04444 4.60375 4.15099C4.60375 4.15099 5.14812 3.98042 6.39125 4.81701C6.91125 4.67081 7.46375 4.59771 8.01625 4.59771C8.56875 4.59771 9.12125 4.67081 9.64125 4.81701C10.8844 3.9723 11.4288 4.15099 11.4288 4.15099C11.7863 5.04444 11.5588 5.71046 11.4938 5.87291C11.9081 6.32775 12.16 6.90443 12.16 7.61919C12.16 10.1127 10.6406 10.665 9.19438 10.8275C9.43 11.0305 9.63313 11.4204 9.63313 12.0296C9.63313 12.8987 9.625 13.5972 9.625 13.8165C9.625 13.987 9.74687 14.1901 10.0719 14.1251C11.3622 13.6896 12.4835 12.8606 13.2779 11.7547C14.0722 10.6488 14.4997 9.32178 14.5 7.96032C14.5 4.37029 11.5913 1.46252 8 1.46252Z"
                fill="currentColor"
              ></path>
            </svg>
            GitHub
          </li>
          <li class="svg_ab">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: currentColor"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3.5 2C2.67157 2 2 2.67157 2 3.5V12.5C2 13.3284 2.67157 14 3.5 14H12.5C13.3284 14 14 13.3284 14 12.5V3.5C14 2.67157 13.3284 2 12.5 2H3.5ZM4.74556 5.5C5.21057 5.5 5.5 5.16665 5.5 4.75006C5.49133 4.3241 5.21057 4 4.75438 4C4.29824 4 4 4.3241 4 4.75006C4 5.16665 4.28937 5.5 4.73687 5.5H4.74556ZM5.5 6.5V12H4V6.5H5.5ZM7 12H8.5V8.89479C8.5 8.89479 8.60415 7.78962 9.55208 7.78962C10.5 7.78962 10.5 9.02275 10.5 9.02275V12H12V8.8133C12 7.13837 11.25 6.5025 10.125 6.5025C9 6.5025 8.5 7.27778 8.5 7.27778V6.5025H7.00005C7.02383 7.01418 7 12 7 12Z"
                fill="currentColor"
              ></path>
            </svg>
            LinkedIn
          </li>
          <li class="svg_ab">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: currentColor"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M1.60022 2H5.80022L8.78759 6.16842L12.4002 2H14.0002L9.5118 7.17895L14.4002 14H10.2002L7.21285 9.83158L3.60022 14H2.00022L6.48864 8.82105L1.60022 2ZM10.8166 12.8L3.93657 3.2H5.18387L12.0639 12.8H10.8166Z"
                fill="currentColor"
              ></path>
            </svg>
            X
          </li>
          <li class="svg_ab">
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="color: currentColor"
              viewBox="0 0 16 16"
              width="16"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M13.4695 3.39273C14.0722 3.55407 14.5459 4.02773 14.7073 4.63046C14.9988 5.72183 15 8.00023 15 8.00023C15 8.00023 15 10.2786 14.7073 11.37C14.5459 11.9728 14.0722 12.4464 13.4695 12.6077C12.3782 12.9005 7.99998 12.9005 7.99998 12.9005C7.99998 12.9005 3.62183 12.9005 2.53045 12.6077C1.92773 12.4464 1.45407 11.9728 1.29272 11.37C1 10.2786 1 8.00023 1 8.00023C1 8.00023 1 5.72183 1.29272 4.63046C1.45407 4.02773 1.92773 3.55407 2.53045 3.39273C3.62183 3.10001 7.99998 3.10001 7.99998 3.10001C7.99998 3.10001 12.3782 3.10001 13.4695 3.39273ZM10.2362 8.00046L6.59906 10.1002V5.90068L10.2362 8.00046Z"
                fill="currentColor"
              ></path>
            </svg>
            YouTube
          </li>
        </ul>
        <ul>
          <li>
            <svg
              data-testid="geist-icon"
              height="16"
              stroke-linejoin="round"
              style="width: 16px; height: 32px; color: var(--ds-gray-1000)"
              viewBox="0 0 16 16"
              width="16"
              aria-label="Vercel logo"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M8 1L16 15H0L8 1Z"
                fill="currentColor"
              ></path>
            </svg>
          </li>
        </ul>
      </div>
    </section>

    <button @click="toggleTheme">切换主题</button>
  </div>
</template>

<style scoped lang="less">
.box-nav {
  border-bottom: 1px solid var(--border-bottom);
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    height: 64px;

    .nav_left {
      .logo_img {
        height: 18px;
        width: 90px;
        img {
          height: 100%;
          width: 100%;
        }
      }
      .menu {
        font-size: 14px;
        display: flex;
        align-items: center;
        .menu_nav {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 12px;
          height: 30px;
          cursor: pointer;
          border-radius: 9999px;
          color: var(--menu-nav);
          .iconfont {
            margin-left: 8px;
            font-size: 11px;
            font-weight: 800;
            transition: transform 0.3s ease;
          }
          &:hover {
            .iconfont {
              transform: rotate(180deg);
            }
            background-color: var(--menu-bg);
            border-radius: 9999px;
            color: var(--menu-nav-hover);
          }
        }
      }
      height: 30px;
      display: flex;
      gap: 32px;
      justify-content: space-between;
      align-items: center;
    }
    .nav_right {
      display: flex;
      gap: 10px;
      .log_btn {
        height: 32px;
        border-radius: 6px;
        border: 1px solid var(--menu-btn-border);
        background-color: var(--menu-btn-log-bg);
        padding: 0 12px;
        font-size: 14px;
        font-weight: 500;
        display: flex;
        align-items: center;
        cursor: pointer;
        color: var(--menu-btn-log);
        position: relative;
        overflow: hidden;

        &::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.05); // 灰度透明蒙层
          opacity: 0;
          transition: opacity 0.2s ease;
          pointer-events: none;
        }

        &:hover::after {
          opacity: 1;
        }
      }
      .sing {
        background-color: var(--menu-btn-sing-bg);
        color: var(--menu-btn-sing);
        border: none;
      }
    }
  }
}
.box-1 {
  margin-top: 64px;
  .stack_module {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 30px;
    width: 1079px;
    height: 719px;
    margin: 0 auto;
    border: 1px solid #ebebeb;
    z-index: 999;
    background-image:
      linear-gradient(rgba(230, 230, 230, 0.3) 1px, transparent 1px),
      linear-gradient(90deg, rgba(230, 230, 230, 0.3) 1px, transparent 1px);
    background-size: 110px 105px;
  }

  .site_title {
    font-size: 48px;
    font-weight: 600;
    color: #171717;
  }
  .site_desc {
    font-size: 20px;
    color: #666666;
    line-height: 35px;
  }
  .btn_list {
    display: flex;
    gap: 24px;

    button {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 16px;
      font-weight: 500;
      padding: 0px 14px;
      width: 181px;
      height: 48px;
      border: none;
      border-radius: 100px;
      &::after {
        content: "";
        position: absolute;
        border-radius: 100px;
        inset: 0;
        background: rgba(0, 0, 0, 0.05); // 灰度透明蒙层
        opacity: 0;
        transition: opacity 0.2s ease;
        pointer-events: none;
      }

      &:hover::after {
        opacity: 1;
      }
    }

    .left {
      display: flex;
      gap: 10px;
      background-color: #171717;
      color: #fafafa;
    }
    .right {
      border: 1px solid;
      background-color: #ffffff;
      color: #171717;
      border: 1px solid #cccccc;
    }
  }
}

.stack_module::before,
.stack_module::after {
  position: absolute;
  left: -1px;
  top: -1.5px;
  content: "";
  background-color: #a8a8a8;
  transform: translate(-50%, -50%);
}
.stack_module::before {
  width: 20px;
  height: 0.5px;
}
.stack_module::after {
  width: 0.5px;
  height: 20px;
}

.box-2 {
  width: 1079px;
  height: 396px;
  border: 1px solid #ebebeb;
  border-bottom: 0;
  margin: 0 auto;
  border-top: none;
  .stack_module1 {
    padding: 40px 42px;
    height: 312px;
    display: flex;
    justify-content: space-between;
    .btn_nav {
      display: flex;
      flex-direction: column;

      padding: 48px 0;
      box-sizing: border-box;
      font-size: 32px;
      color: #666666;
    }
    .btn_go {
      padding: 48px 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 263px;
      .btn {
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 15px;
        height: 40px;
        width: 263px;
        background-color: #171717;
        border-radius: 100px;
        color: #ffffff;
        font-size: 14px;
        font-weight: 500;
      }
      p {
        line-height: 24px;
        color: #666666;
        font-size: 16px;
      }
    }
    .span_nav {
      display: flex;
      height: 40px;
      width: 495px;
      margin-top: auto;
      align-items: center;
      border: 1px solid #ebebeb;
      border-radius: 100px;
      .box {
        cursor: pointer;
        padding: 0 16px;
        font-size: 14px;
      }
      .active {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 100px;
        height: 40px;
        border: 1px solid #ebebeb;
        background-color: #ffffff;
        color: #171717;
      }
    }
  }
}
.box-3 {
  width: 1079px;

  border: 1px solid #ebebeb;
  border-top: 0;
  border-left: 0;
  margin: 0 auto;
  background-image:
    linear-gradient(to right, #ddd 1px, transparent 1px),
    linear-gradient(to bottom, #ddd 1px, transparent 1px);
  background-size: 360px 300px;

  .content {
    height: 300px;
    width: 1079px;
    display: flex;
    .desc_box {
      width: 360px;
    }
    .first {
      padding: 40px;
      box-sizing: border-box;
      .title_1 {
        font-size: 32px;
        color: #171717;
        font-weight: 600;
        margin-bottom: 8px;
      }
      .title_2 {
        color: #666666;
        font-size: 18px;
        font-weight: 400;
      }
    }
    .second {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      .nav_top {
        padding: 44px 44px 0 44px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        .title {
          font-size: 24px;
          margin-bottom: 5px;
        }
        .desc {
          font-size: 14px;
          line-height: 20px;
          color: #666666;
        }
        .jiantou {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 16px;
          height: 39px;
          width: 39px;
          border-radius: 50%;
          border: 1px solid #ebebeb;
        }
      }

      .img {
        display: flex;
        justify-content: center;
        img {
          border: 1px solid #ebebeb;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
        }
      }
    }
    .three {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: center;
      overflow: hidden;
      .nav_top {
        padding: 44px 44px 0 44px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        .title {
          font-size: 24px;
          margin-bottom: 5px;
        }
        .desc {
          font-size: 14px;
          line-height: 20px;
          color: #666666;
        }
        .jiantou {
          display: flex;
          justify-content: center;
          align-items: center;
          margin-top: 16px;
          height: 39px;
          width: 39px;
          border-radius: 50%;
          border: 1px solid #ebebeb;
        }
      }

      .img {
        padding: 0 16px;
        box-sizing: border-box;
        margin-top: 16px;
        margin-bottom: 0;
        list-style: none;
        padding-bottom: 0;
        width: 100%;
        height: 96px;
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px 7px;
        font-size: 12px;
        li {
          display: flex;
          gap: 4px;
          padding: 16px;
          align-items: center;
          justify-content: center;
          border: 1px solid #ebebeb;
          border-radius: 8px;
          background-color: #ffffff;
          color: #666666;
          box-sizing: border-box;
          line-height: 10px;
          .sdk {
            padding: 1px 2px;
            font-size: 12px;
            border: 1px solid #666666;
            font-size: 7px;
            border-radius: 20px;
            line-height: 1;
          }
        }
        .no_br {
          border-bottom-left-radius: 0;
          border-bottom-right-radius: 0;
          border-bottom: 0;
        }
      }
    }
    .last_first {
      box-sizing: border-box;
      padding: 48px;
      width: 360px;
      display: flex;
      align-items: center;
      .last_left {
        width: 34px;
        height: 100%;
        border: 1px solid #ebebeb;
        border-radius: 99px;
        div {
          margin-top: 7px;
          padding: 6px 8px;
          border-bottom: 1px solid #ebebeb;
          &:last-child {
            border-bottom: none;
          }
        }
      }
      .last_middle {
        width: 40px;
        height: 2px;
        background-color: #8f8f8f;
      }
      .last_svg {
        width: 64px;
        height: 64px;
        border: 1px solid #ebebeb;
        border-radius: 16px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      .line_svg {
        height: 40px;
        flex: 1;
        position: relative;
        left: -3px;

        .framework-defined-infra-flow-module___hak3G__blue {
          top: calc(-100% - 26px);
          position: absolute;
          left: 2px;
        }

        .framework-defined-infra-flow-module___hak3G__red {
          top: calc(32px - 100%);
          position: absolute;
          left: 2px;
        }

        .framework-defined-infra-flow-module___hak3G__amber {
          top: calc(100% - 16px);
          transform: rotateY(180deg);
          position: absolute;
          left: 2px;
        }

        .framework-defined-infra-flow-module___hak3G__green {
          top: calc(100% - 8px);
          transform: rotateY(180deg);
          position: absolute;
          left: 2px;
        }
      }
      .img_svg {
        flex-direction: column;
        flex: 0;
        justify-content: space-between;
        align-items: center;
        width: 36px;
        height: calc(100% + 0px);
        display: flex;
        position: relative;
        left: 5px;
        .bs {
          padding: 8px;
          border: 1px solid #00000014;
          border-radius: 8px;
          justify-content: center;
          display: flex;
          align-items: center;
          background-color: #ffffff;
        }
      }
    }
    .content_desc {
      padding: 48px;
      box-sizing: border-box;
      min-width: 0;
      overflow: hidden;
      flex: 1;
      display: flex;

      flex-direction: column;
      justify-content: center;
      .p_one {
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: #666666;
      }
      .p_two {
        font-size: 24px;
        font-weight: 500;
        color: #666666;
        line-height: 32px;
        span {
          color: #171717;
          font-weight: 600;
        }
      }
    }
  }
}
.box-4 {
  position: relative;
  margin: 0 auto;
  width: 1079px;
  padding: 48px;
  border: 1px solid #ebebeb;
  box-sizing: border-box;
  border-top: 0;
  .box_4_content {
    display: flex;
    justify-content: center;
    gap: 12px;
    align-items: center;
    .box-4-left {
      display: flex;
      gap: 12px;
      h2 {
        display: flex;
        align-items: center;
      }
      .enter_btn {
        width: 121px;
        height: 40px;
        font-size: 14px;
        border: 1px solid #ebebeb;
        background-color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 100px;
        color: #171717;
        cursor: pointer;
        position: relative;
        &::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.05); // 灰度透明蒙层
          opacity: 0;
          transition: opacity 0.2s ease;
          pointer-events: none;
          border-radius: 100px;
        }

        &:hover::after {
          opacity: 1;
        }
      }
    }
    .box-5-right {
      display: flex;
      gap: 12px;
      h2 {
        display: flex;
        align-items: center;
      }
      .secu_btn {
        width: 121px;
        height: 40px;
        font-size: 14px;
        border: 1px solid #ebebeb;
        background-color: #ffffff;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 100px;
        color: #171717;
        cursor: pointer;
        position: relative;
        font-weight: 500;
        &::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.05); // 灰度透明蒙层
          opacity: 0;
          transition: opacity 0.2s ease;
          pointer-events: none;
          border-radius: 100px;
        }

        &:hover::after {
          opacity: 1;
        }
      }
    }
  }
}
.box-4::before,
.box-4::after {
  position: absolute;
  right: -1px;
  bottom: -0.5px;
  content: "";
  background-color: #a8a8a8;
  transform: translate(49%, 39%);
}
.box-4::before {
  width: 20px;
  height: 0.5px;
}
.box-4::after {
  width: 0.5px;
  height: 20px;
}
.box-5 {
  width: 1400px;
  margin: 0 auto;
}
.box-5 div {
  display: flex;

  li {
    list-style-type: none;
    width: 213px;
    color: #666666;
    line-height: 20px;
    padding: 4px 0;
    font-size: 12px;
    cursor: pointer;
    &:hover {
      color: #000000;
    }
  }
  .svg_ab {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  p {
    color: #171717;
    margin: 12px 0;
    font-size: 12px;
    font-weight: 500;
    text-transform: uppercase;
    line-height: 1;
  }
}
</style>
