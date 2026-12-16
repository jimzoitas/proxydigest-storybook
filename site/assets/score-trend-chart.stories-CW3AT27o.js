import{S as n}from"./score-trend-chart-C7tFnKi5.js";import"./iframe-BrubTaL8.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CXXyA4Sd.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DxMMw5TL.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-91QuEQOr.js";import"./ReactStore-Ps-UWKrB.js";import"./index-BYOGT22U.js";import"./index-B7xg0Png.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9jRm6d3.js";import"./useIsoLayoutEffect-BNl-ed6I.js";import"./useRenderElement-CeePj39s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9rFqith.js";import"./with-selector-DFqxk3FR.js";import"./FloatingRootStore-BbG_-Eiv.js";import"./useOpenChangeComplete-BFw_zrFx.js";import"./useAnimationFrame-Jz9wGPNK.js";import"./useOnMount-Btkzxq5S.js";import"./useTimeout-DuJySYIr.js";import"./useTransitionStatus-DEyCjyk1.js";import"./store-DaWY83ZS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DbIyIU0g.js";import"./useBaseUiId-HimflKzK.js";import"./safePolygon-kry6DhSZ.js";import"./useFocus-DePNnZcw.js";import"./usePopupHandleStore-B_mji-eE.js";import"./FloatingPortalLite-Dkk4UGAI.js";import"./usePositioner-CDWxFGvk.js";import"./DirectionContext-Bz-5iaJO.js";import"./useRender-QVDTRp8E.js";import"./empty-state-illustration-DlWTeAC4.js";import"./button-BRHLBiQR.js";import"./indicator-CjNucor1.js";import"./Button-0Z12Q3xW.js";import"./useButton-BaD7nFHk.js";import"./loader-circle-DLgwbxwD.js";import"./createLucideIcon-Bu2x5cpl.js";import"./chevron-up-CBLnx_KO.js";import"./chevron-down-Dddocy1H.js";import"./table-DEtT3HV5.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
