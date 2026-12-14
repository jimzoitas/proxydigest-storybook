import{S as r}from"./score-trend-chart-DZxBebLB.js";import"./iframe-C1Uw95A1.js";import"./preload-helper-PPVm8Dsz.js";import"./text-D7K9PXt7.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./button-DF7BNeOR.js";import"./indicator-BE0P61KY.js";import"./Button-DQ27z6V7.js";import"./useButton-BXGsF3da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DZecxWDn.js";import"./createLucideIcon-Behdp28i.js";import"./chevron-up-Ck4Hjgak.js";import"./chevron-down-B99tFxzd.js";import"./table-DOKhW091.js";const{expect:t,userEvent:s,within:i}=__STORYBOOK_MODULE_TEST__,A={title:"Design System Package/ScoreTrendChart",component:r,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:n})=>{const a=i(n);a.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(a.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(a.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
