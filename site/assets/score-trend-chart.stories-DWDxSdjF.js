import{S as n}from"./score-trend-chart-C8RgqwvY.js";import"./iframe-Ya_vcUmk.js";import"./preload-helper-PPVm8Dsz.js";import"./text-B1PeCJha.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-C52g_ILZ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-MeZ-ae_L.js";import"./ReactStore-BhpIo3Sj.js";import"./index-DjOr2QdZ.js";import"./index-Dgvhklnp.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DOEiWc_O.js";import"./useIsoLayoutEffect--R5XHbDZ.js";import"./useRenderElement-C-I9Z3tt.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-N3Mmt8A9.js";import"./with-selector-msyGDUf0.js";import"./FloatingRootStore-Bas10pgL.js";import"./useOpenChangeComplete-D7RLND33.js";import"./useAnimationFrame-ndeDWlh5.js";import"./useOnMount-UicvDORD.js";import"./useTimeout-DM3I7ecW.js";import"./useTransitionStatus-DfuGUkj1.js";import"./store-BC6xTmIc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DeD2djN5.js";import"./useBaseUiId-DGLyPiXd.js";import"./safePolygon-By6qnFDQ.js";import"./useFocus-BdDb0Cw5.js";import"./usePopupHandleStore-1-wFQ6yE.js";import"./FloatingPortalLite-D2Yr6Wnj.js";import"./usePositioner-xZvSqoj0.js";import"./DirectionContext-CPrT62Ys.js";import"./useRender-C3DGzulm.js";import"./empty-state-illustration-CloOtKOe.js";import"./button-C4c3458H.js";import"./indicator-Dlcfi2fX.js";import"./Button-DtVf97-m.js";import"./useButton-Dv6u1Fp5.js";import"./loader-circle-DgamICjz.js";import"./createLucideIcon-CWjHGvYt.js";import"./chevron-up-BSawexMU.js";import"./chevron-down-BYftz_Z2.js";import"./table-BhLfefjO.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
