import{S as i}from"./score-trend-chart-IrrDU4J3.js";import"./iframe-BsWaDHqt.js";import"./preload-helper-PPVm8Dsz.js";import"./text-neSd8S0U.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DzF2DyZd.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DrVKTXAq.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./useRenderElement-CvKsBIkS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./useTimeout-P-2zoOBN.js";import"./useTransitionStatus-D8NKz7cX.js";import"./store-CDd-jmt-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9f1SXAP.js";import"./useBaseUiId-DBUiQmlb.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./useRender-CK7ouiCC.js";import"./button-CV74HhFw.js";import"./indicator-Dt_aAk6j.js";import"./Button-BN6Edcgj.js";import"./useButton-CSbK7IT3.js";import"./loader-circle-D8zYGmHq.js";import"./createLucideIcon-BwWV958F.js";import"./empty-state-illustration-CzB2tY8D.js";import"./chevron-up-DBWBGSZD.js";import"./chevron-down-DS2vjJ2I.js";import"./table-CFFnJEq2.js";const{expect:t,userEvent:s,within:l}=__STORYBOOK_MODULE_TEST__,le={title:"Design System Package/ScoreTrendChart",component:i,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},n={play:async({canvasElement:r})=>{const e=l(r);e.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(e.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},a={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}},o={args:{inspect:{instruction:"Select a round to inspect its scores.",highlight:"Top sample"},baseline:{label:"Start",value:6},rounds:[{label:"Round 1",axisLabel:"R1",scores:[{label:"1.1",value:0},{label:"1.2",value:null}]},{label:"Round 2",axisLabel:"R2",scores:[{label:"2.1",value:9,highlighted:!0},{label:"2.2",value:9}]},{label:"Round 3",scores:[],planned:!0}]},play:async({canvasElement:r})=>{const e=l(r);await t(e.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)"),e.getByRole("button",{name:"Round 1"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)"),await t(e.queryByRole("button",{name:"Round 3"})).toBeNull()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", {
      name: "Show score data"
    });
    trigger.focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("row", {
      name: "Round 1 B 0 7"
    })).toBeInTheDocument();
    await expect(canvas.getByRole("row", {
      name: "Round 2 D — 7"
    })).toBeInTheDocument();
  }
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    baseline: undefined,
    rounds: [{
      label: "Round 1",
      scores: [{
        label: "A",
        value: null
      }]
    }]
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    inspect: {
      instruction: "Select a round to inspect its scores.",
      highlight: "Top sample"
    },
    baseline: {
      label: "Start",
      value: 6
    },
    rounds: [{
      label: "Round 1",
      axisLabel: "R1",
      scores: [{
        label: "1.1",
        value: 0
      }, {
        label: "1.2",
        value: null
      }]
    }, {
      label: "Round 2",
      axisLabel: "R2",
      scores: [{
        label: "2.1",
        value: 9,
        highlighted: true
      }, {
        label: "2.2",
        value: 9
      }]
    }, {
      label: "Round 3",
      scores: [],
      planned: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)");
    canvas.getByRole("button", {
      name: "Round 1"
    }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)");
    await expect(canvas.queryByRole("button", {
      name: "Round 3"
    })).toBeNull();
  }
}`,...o.parameters?.docs?.source}}};const ie=["Distribution","AwaitingScores","InspectRounds"];export{a as AwaitingScores,n as Distribution,o as InspectRounds,ie as __namedExportsOrder,le as default};
