import{S as i}from"./score-trend-chart-BGba9zNh.js";import"./iframe-3L7_7LHR.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CvSGs7Zc.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BOFeI7sb.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BoV9AYA5.js";import"./ReactStore-Br5CSTVY.js";import"./index-COHnr3A7.js";import"./index-Iq1q-XVZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D2VQPsGt.js";import"./useIsoLayoutEffect-Dj5i0e14.js";import"./useRenderElement-1Ny6Hd-v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yGlQgNrO.js";import"./with-selector-BYz0uhQ3.js";import"./FloatingRootStore-CzHIYt_p.js";import"./useOpenChangeComplete-B4KQrfmH.js";import"./useAnimationFrame-WAH6I_IQ.js";import"./useOnMount-y89t_ybK.js";import"./useTimeout-f6eFu8_n.js";import"./useTransitionStatus-BLBj3FMS.js";import"./store-D6aVZDpV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ClI5Jyq8.js";import"./useBaseUiId-CihZpSfI.js";import"./safePolygon-mMIagJY0.js";import"./useFocus-C_D6XZtJ.js";import"./usePopupHandleStore-b1wJatGi.js";import"./FloatingPortalLite-w8f24ki7.js";import"./usePositioner-C6tSFcFh.js";import"./DirectionContext-Co71_NbG.js";import"./useRender-BVWh1EBI.js";import"./button-DjCCWDuL.js";import"./loader-circle-BnlduKG-.js";import"./createLucideIcon-CPNlauE0.js";import"./sparkle-BdD815NG.js";import"./plus-DyrQpxiI.js";import"./sparkles-Bjohr-Jh.js";import"./indicator-ttUB1WHj.js";import"./Button-BdJjgXau.js";import"./useButton-BYFWDpSg.js";import"./empty-state-illustration-BM1D5wS1.js";import"./chevron-up-CzkL9Vvz.js";import"./chevron-down-BwNs3yZR.js";import"./table-CMqddOO8.js";const{expect:t,userEvent:s,within:l}=__STORYBOOK_MODULE_TEST__,me={title:"Design System Package/ScoreTrendChart",component:i,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},n={play:async({canvasElement:r})=>{const e=l(r);e.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(e.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},a={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}},o={args:{inspect:{instruction:"Select a round to inspect its scores.",highlight:"Top sample"},baseline:{label:"Start",value:6},rounds:[{label:"Round 1",axisLabel:"R1",scores:[{label:"1.1",value:0},{label:"1.2",value:null}]},{label:"Round 2",axisLabel:"R2",scores:[{label:"2.1",value:9,highlighted:!0},{label:"2.2",value:9}]},{label:"Round 3",scores:[],planned:!0}]},play:async({canvasElement:r})=>{const e=l(r);await t(e.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)"),e.getByRole("button",{name:"Round 1"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)"),await t(e.queryByRole("button",{name:"Round 3"})).toBeNull()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
