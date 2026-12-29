import{S as i}from"./score-trend-chart-mX0BgFda.js";import"./iframe-CNVk05ev.js";import"./preload-helper-PPVm8Dsz.js";import"./text-DNeB6Tt-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BN3vYoUp.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DCvkCt1e.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./useRenderElement-C3oiV3Lt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useOnMount-08PxQn4d.js";import"./useTimeout-BcjLjXEA.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DCQrAozy.js";import"./useBaseUiId-BdZS57dr.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";import"./useRender-xI2v_R8i.js";import"./button-B_NdX71Q.js";import"./loader-circle-BFAtghjj.js";import"./createLucideIcon-CymEKIZ2.js";import"./sparkle-bcJYWExz.js";import"./plus-CKokHwo8.js";import"./sparkles-CNhjcDoN.js";import"./indicator-D44-1H8L.js";import"./Button-CPlIArzV.js";import"./useButton-RLglVp_8.js";import"./empty-state-illustration-h8xztlng.js";import"./chevron-up-BszRcjjA.js";import"./chevron-down-mw3CESGI.js";import"./table-BZ5VQG6S.js";const{expect:t,userEvent:s,within:l}=__STORYBOOK_MODULE_TEST__,me={title:"Design System Package/ScoreTrendChart",component:i,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},n={play:async({canvasElement:r})=>{const e=l(r);e.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(e.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},a={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}},o={args:{inspect:{instruction:"Select a round to inspect its scores.",highlight:"Top sample"},baseline:{label:"Start",value:6},rounds:[{label:"Round 1",axisLabel:"R1",scores:[{label:"1.1",value:0},{label:"1.2",value:null}]},{label:"Round 2",axisLabel:"R2",scores:[{label:"2.1",value:9,highlighted:!0},{label:"2.2",value:9}]},{label:"Round 3",scores:[],planned:!0}]},play:async({canvasElement:r})=>{const e=l(r);await t(e.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)"),e.getByRole("button",{name:"Round 1"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)"),await t(e.queryByRole("button",{name:"Round 3"})).toBeNull()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const pe=["Distribution","AwaitingScores","InspectRounds"];export{a as AwaitingScores,n as Distribution,o as InspectRounds,pe as __namedExportsOrder,me as default};
