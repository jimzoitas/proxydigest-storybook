import{S as n}from"./score-trend-chart-CXsrwHf3.js";import"./iframe-D1XMXMVg.js";import"./preload-helper-PPVm8Dsz.js";import"./text-DZYb6Slg.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-C98DpMoP.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BTRaANBh.js";import"./ReactStore-jRRQ5eer.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D9EROIDD.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useRenderElement-CzH-KrP4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./useAnimationFrame-R6obB7eH.js";import"./useOnMount-C9eVuHz_.js";import"./useTimeout-COq3hpn1.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./store-wdEjx9Hz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CqCOhiDR.js";import"./useBaseUiId-BDcu4irX.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./usePopupHandleStore-CpN6HX14.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";import"./useRender-Dg6aJJUH.js";import"./button-CWs6OIsE.js";import"./indicator-CCp40pjA.js";import"./Button-DnWkI3qD.js";import"./useButton-BeMChHjb.js";import"./loader-circle-PjsXSpuq.js";import"./createLucideIcon-C-nU_vCi.js";import"./chevron-up-DpDjY4wY.js";import"./chevron-down-DIBg7XUh.js";import"./table-RM6zPBHW.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
