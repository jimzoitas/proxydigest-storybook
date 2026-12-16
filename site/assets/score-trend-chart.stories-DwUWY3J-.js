import{S as n}from"./score-trend-chart-B7ZvX9Eb.js";import"./iframe-D0xNt0SJ.js";import"./preload-helper-PPVm8Dsz.js";import"./text-BeW-Pbw4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DCZ3shBO.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-m1vHXRg0.js";import"./ReactStore-DAxdj1Np.js";import"./index-DDD7mMC-.js";import"./index-Cy9N1Age.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DmjD0NLx.js";import"./useIsoLayoutEffect-C9Op6ngM.js";import"./useRenderElement-D9GLNK89.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D7PrDDmj.js";import"./with-selector-DkOoq3Nq.js";import"./FloatingRootStore-BSdvZbaU.js";import"./useOpenChangeComplete-BmQXlqEK.js";import"./useAnimationFrame-CocdTabW.js";import"./useOnMount-CfbaswBk.js";import"./useTimeout-BxdbtGE3.js";import"./useTransitionStatus-CsnvVUWz.js";import"./store-CZgHIwqD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B-6A0nWU.js";import"./useBaseUiId-D16seD9D.js";import"./safePolygon-CbTg5juN.js";import"./useFocus-Cg5qDFwP.js";import"./usePopupHandleStore-jFTB02BH.js";import"./FloatingPortalLite-DghdrfOC.js";import"./usePositioner-kS5a9jJ9.js";import"./DirectionContext-BlAZe7wD.js";import"./useRender-cjxyjSJ3.js";import"./empty-state-illustration-BMT-J27I.js";import"./button-Dr0OIhQk.js";import"./indicator-B3OGTIT_.js";import"./Button-DtrcIAoJ.js";import"./useButton-CT0PrBrU.js";import"./loader-circle-BcO4-Sq1.js";import"./createLucideIcon-3e0SK1Ft.js";import"./chevron-up-D_QMwuWB.js";import"./chevron-down-mC8WV0Wx.js";import"./table-CnkyUlek.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
