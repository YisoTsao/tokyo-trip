import type { MapDialogData } from "./types";
import toyamaEkimae from "../assets/maps/toyama-ekimae.webp";
import shirakawagoOgimachi from "../assets/maps/shirakawago-ogimachi.webp";
import kusakaruBus from "../assets/maps/kusakaru-bus.webp";
import shiraitoBus from "../assets/maps/shiraito-bus.webp";

export const mapDialogs: MapDialogData[] = [
  {
    id: "shiramap",
    title: "白川郷巴士 上車位置",
    pins: [
      {
        icon: "🚉",
        rich: [
          { tag: "b", children: ["11/28 去程："] },
          "富山駅前，富山站南口站前廣場的巴士乘車處（地圖紅色標記）。",
        ],
      },
      {
        icon: "🏡",
        rich: [
          { tag: "b", children: ["11/28 回程："] },
          "白川郷巴士總站（荻町），在城山館旁、荻町橋北邊（地圖紅色標記）。",
        ],
      },
    ],
    pair: true,
    images: [
      {
        src: toyamaEkimae,
        alt: "富山駅前巴士乘車處位置圖",
        width: 672,
        height: 747,
      },
      {
        src: shirakawagoOgimachi,
        alt: "白川郷荻町巴士總站位置圖",
        width: 672,
        height: 747,
      },
    ],
  },
  {
    id: "busmap",
    title: "草輕巴士 上下車位置",
    pins: [
      {
        icon: "📍",
        rich: [
          { tag: "b", children: ["從舊輕井澤搭往草津："] },
          "在「旧軽井沢バス停」",
          { tag: "b", children: ["北軽井沢・草津温泉方面行き"] },
          "的站牌上車（右上小圖下方那支紅色站牌，在旧軽臨時交番旁、草輕交通站舍的斜對面）。上方那支是往輕井澤站的，不要站錯邊。",
        ],
      },
      {
        icon: "🚉",
        rich: [
          { tag: "b", children: ["11/30 從輕井澤站搭："] },
          "北口巴士站 2 號乘車處（旧軽井沢・北軽井沢・草津方面行き）。12/1 從草津回來在舊輕井澤下車，是對面那支（往輕井澤站方向）站牌。",
        ],
      },
    ],
    images: [
      {
        src: kusakaruBus,
        alt: "草輕交通巴士站位置圖：輕井澤站北口 2 號乘車處，以及旧軽井沢巴士站往草津方向的站牌",
        width: 1348,
        height: 1288,
      },
    ],
  },
  {
    id: "shiraitomap",
    title: "白絲瀑布巴士 上下車位置",
    pins: [
      {
        icon: "🚉",
        rich: [
          { tag: "b", children: ["去程上車："] },
          "輕井澤站北口巴士站 2 號乘車處（上圖右下紅色標記，旧軽井沢・北軽井沢・草津方面行き）。",
        ],
      },
      {
        icon: "💧",
        rich: [
          { tag: "b", children: ["去程下車："] },
          "「白糸の滝」站（下圖 ①），過馬路到売店前的遊步道入口，再走約 200 m 上坡到瀑布。",
        ],
      },
      {
        icon: "🚏",
        rich: [
          { tag: "b", children: ["回程上車："] },
          "売店這側、往三笠・軽井沢駅方向的站牌（下圖 ②），在「旧軽井沢」下車。站牌位置是依靠左行駛推定的示意，上車前看站牌寫「軽井沢駅方面」。",
        ],
      },
    ],
    images: [
      {
        src: kusakaruBus,
        alt: "草輕交通巴士站位置圖：輕井澤站北口 2 號乘車處",
        width: 1348,
        height: 1288,
      },
      {
        src: shiraitoBus,
        alt: "白糸の滝巴士站示意圖：去程下車站在停車場側，回程上車站在売店側，遊步道約 200 m 到瀑布",
        width: 1500,
        height: 1200,
      },
    ],
  },
];
