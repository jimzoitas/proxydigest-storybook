import{S as n}from"./score-trend-chart-DyYegtGT.js";import"./iframe-DB1jACKI.js";import"./preload-helper-PPVm8Dsz.js";import"./text-LkfwDYRc.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DBtEDvbr.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BbrdaB8F.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./useRenderElement-DV94N1za.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTimeout-DjbdSKQy.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D4Drpnuv.js";import"./useBaseUiId-BW76iwe0.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./useRender-GUUkZQ3s.js";import"./button-CWRlZ8wA.js";import"./indicator-DF-eo62J.js";import"./Button-3RtCF4GW.js";import"./useButton-C2xU1xaP.js";import"./loader-circle-Oj-lvnsK.js";import"./createLucideIcon-BELevFOz.js";import"./chevron-up-DTfYEQRS.js";import"./chevron-down-Oyw6Otw7.js";import"./table-DdHOKl34.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const ie=["Distribution","AwaitingScores"];export{o as AwaitingScores,e as Distribution,ie as __namedExportsOrder,ne as default};
