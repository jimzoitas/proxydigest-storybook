import{S as i}from"./score-trend-chart-DRk5FwhE.js";import"./iframe-CCD7yW7m.js";import"./preload-helper-PPVm8Dsz.js";import"./text-p9wuHTpq.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BCVkSSX9.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bvh9Iq_D.js";import"./ReactStore-DLRXfLhv.js";import"./index-BVd_80gc.js";import"./index-EMCozEzO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DLl43Bcy.js";import"./useIsoLayoutEffect-DAwEiFTv.js";import"./useRenderElement-C6JOu2sW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D5IFsZ75.js";import"./with-selector-EIRVA5Bb.js";import"./FloatingRootStore-D_zeIpzC.js";import"./useOpenChangeComplete-DZOqWCdG.js";import"./useAnimationFrame-CmZA4fLQ.js";import"./useOnMount-CESId2e0.js";import"./useTimeout-CaNRHT8j.js";import"./useTransitionStatus-CfjW_Fn2.js";import"./store-DhkPVDBC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-wovJ5DUe.js";import"./useBaseUiId-CTilaqLr.js";import"./safePolygon-Clyw6i1p.js";import"./useFocus-jAIr8oeA.js";import"./usePopupHandleStore-jJCzXYO7.js";import"./FloatingPortalLite-equ8SKcL.js";import"./usePositioner-C24Z4m0P.js";import"./DirectionContext-CdhVRKwb.js";import"./useRender-edJbQRi8.js";import"./button-DmCDozd1.js";import"./loader-circle-BPw-S6sC.js";import"./createLucideIcon-o2Gsw-4W.js";import"./sparkle-D2Pc1Qzq.js";import"./plus-CKwKbjvb.js";import"./sparkles-Ta5uyLrA.js";import"./indicator-BtgE0yhV.js";import"./Button-FzORksrz.js";import"./useButton-OgavLgYL.js";import"./empty-state-illustration-CnAF6Drk.js";import"./chevron-up-CUnBHrUJ.js";import"./chevron-down-DHG3gavN.js";import"./table-LnTm4ZCR.js";const{expect:t,userEvent:s,within:l}=__STORYBOOK_MODULE_TEST__,me={title:"Design System Package/ScoreTrendChart",component:i,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},n={play:async({canvasElement:r})=>{const e=l(r);e.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(e.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},a={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}},o={args:{inspect:{instruction:"Select a round to inspect its scores.",highlight:"Top sample"},baseline:{label:"Start",value:6},rounds:[{label:"Round 1",axisLabel:"R1",scores:[{label:"1.1",value:0},{label:"1.2",value:null}]},{label:"Round 2",axisLabel:"R2",scores:[{label:"2.1",value:9,highlighted:!0},{label:"2.2",value:9}]},{label:"Round 3",scores:[],planned:!0}]},play:async({canvasElement:r})=>{const e=l(r);await t(e.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)"),e.getByRole("button",{name:"Round 1"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)"),await t(e.queryByRole("button",{name:"Round 3"})).toBeNull()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
