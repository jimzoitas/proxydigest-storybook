import{S as r}from"./score-trend-chart-9EX4T75H.js";import"./iframe-91xs5pTf.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CypFZSZ1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./button-ve874Psk.js";import"./indicator-D5oZYmno.js";import"./Button-DQYF0Gbz.js";import"./useButton-6k004Mdy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BICq4pjn.js";import"./createLucideIcon-D4aq0Afk.js";import"./chevron-up-DpFqe8oM.js";import"./chevron-down-DTVGU743.js";import"./table-r4T58uxM.js";const{expect:t,userEvent:s,within:i}=__STORYBOOK_MODULE_TEST__,A={title:"Design System Package/ScoreTrendChart",component:r,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:n})=>{const a=i(n);a.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(a.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(a.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
