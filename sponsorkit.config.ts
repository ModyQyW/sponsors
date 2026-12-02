import {
  defineConfig,
  loadConfig,
  tierPresets,
  resolveProviders,
  guessProviders,
  SponsorkitConfig,
  Provider,
} from "sponsorkit";
import customSponsors from "./custom-sponsors";
import { consola } from "consola";

// 同步自 sponsorkit 默认 svgInlineCSS，差别是颜色改为跟随 color-scheme：
// 未加背景时名字用 currentColor（黑），深色底不可见；GitHub README 也会按
// prefers-color-scheme 选择对应配色。
const inlineCSS = `
text {
  font-weight: 300;
  font-size: 14px;
  fill: #777777;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
.sponsorkit-link {
  cursor: pointer;
}
.sponsorkit-tier-title {
  font-weight: 500;
  font-size: 20px;
}
@media (prefers-color-scheme: dark) {
  text {
    fill: #999999;
  }
  .sponsorkit-name {
    fill: #e8e8e8;
  }
}
`;

const config: SponsorkitConfig = {
  github: {
    login: "ModyQyW",
    type: "user",
  },
  svgInlineCSS: inlineCSS,
  tiers: [
    {
      title: "Past Sponsors",
      monthlyDollars: -1,
      preset: tierPresets.xs,
    },
    {
      title: "Backers",
      monthlyDollars: 0,
      preset: tierPresets.base,
    },
    {
      title: "Sponsors",
      monthlyDollars: 19.69,
      preset: tierPresets.medium,
    },
    {
      title: "Silver Sponsors",
      monthlyDollars: 39.38,
      preset: tierPresets.large,
    },
    {
      title: "Gold Sponsors",
      monthlyDollars: 78.77,
      preset: tierPresets.xl,
    },
    {
      title: "Special Sponsors",
      monthlyDollars: 157.54,
      preset: {
        avatar: {
          size: 105,
        },
        boxWidth: 145,
        boxHeight: 165,
        container: {
          sidePadding: 20,
        },
        name: {
          maxLength: 30,
        },
      },
    },
  ],
  fallbackAvatar: "https://picsum.photos/256/256",
  formats: ['json', 'svg', 'png', 'webp'],
};

let providers: Provider[];

export default defineConfig({
  ...config,
  onSponsorsFetched: async (sponsors, provider) => {
    if (!providers) {
      const loadedConfig = await loadConfig();
      providers = resolveProviders(loadedConfig.providers || guessProviders(loadedConfig));
    }
    // last one
    if (provider === providers.at(-1)?.name) {
      // add more sponsors like wechat, alipay, etc.
      consola.info(`Pushed ${customSponsors.length} custom sponsors into ${provider} provider.`);
      return [...sponsors, ...customSponsors];
    }
  },
});
