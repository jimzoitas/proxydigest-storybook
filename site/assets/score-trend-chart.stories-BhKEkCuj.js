import{S as r}from"./score-trend-chart-DCAgpUeQ.js";import"./iframe-DSBlVsdd.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CuV0N1CP.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./button-B-UGUMN_.js";import"./indicator-D40yV8rX.js";import"./Button-DhKp58Qp.js";import"./useButton-bywwXgLg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Brl3NgQ3.js";import"./createLucideIcon-3LlaHaDx.js";import"./chevron-up-syoNF2lM.js";import"./chevron-down-n5Yya_sH.js";import"./table-OFZI8RdA.js";const{expect:t,userEvent:s,within:i}=__STORYBOOK_MODULE_TEST__,A={title:"Design System Package/ScoreTrendChart",component:r,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:n})=>{const a=i(n);a.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(a.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(a.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const O=["Distribution","AwaitingScores"];export{o as AwaitingScores,e as Distribution,O as __namedExportsOrder,A as default};
