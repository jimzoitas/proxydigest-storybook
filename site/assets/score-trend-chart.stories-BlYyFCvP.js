import{S as n}from"./score-trend-chart-1I9tKk-b.js";import"./iframe-Blf-cEp-.js";import"./preload-helper-PPVm8Dsz.js";import"./text-BNaRaOoz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CaLUEuA3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR61N-gO.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./useTimeout-Cwm6XW9G.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJk93XNf.js";import"./useBaseUiId-BaWnTrzW.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";import"./useRender-CE8ZORXh.js";import"./empty-state-illustration-DV9IIxF0.js";import"./button-B_iYCy2Y.js";import"./indicator-CchtkN1i.js";import"./Button-DXZzjlQI.js";import"./useButton-CCJSIU5B.js";import"./loader-circle-Ci7V4FIY.js";import"./createLucideIcon-5dgP6OuR.js";import"./chevron-up-DewXfVYc.js";import"./chevron-down-Bl60HOGg.js";import"./table-CCU3R0zx.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const se=["Distribution","AwaitingScores"];export{o as AwaitingScores,e as Distribution,se as __namedExportsOrder,ie as default};
