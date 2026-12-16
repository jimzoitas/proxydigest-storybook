import{S as n}from"./score-trend-chart-CJLo0cPz.js";import"./iframe-D4FN-dFz.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CWWa2Q4u.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BQgvrdgN.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CgnxL2Qi.js";import"./ReactStore-C-9yXa-g.js";import"./index-8QkxZiPn.js";import"./index-BcOO-J27.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFgLoe3v.js";import"./useIsoLayoutEffect-CYmnBHZB.js";import"./useRenderElement-JJiiO2Gq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C_sGlBK3.js";import"./with-selector-BeeEGVu8.js";import"./FloatingRootStore-lbwKER38.js";import"./useOpenChangeComplete-CKQO99Gy.js";import"./useAnimationFrame-BRrNyAFQ.js";import"./useOnMount-CFN17OAg.js";import"./useTimeout-pySOVBKV.js";import"./useTransitionStatus-Byvs-D6x.js";import"./store-RUHm2yij.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BdtEkinx.js";import"./useBaseUiId-gNOCGpCa.js";import"./safePolygon-8q-1VGhh.js";import"./useFocus-Cqm5jEAU.js";import"./usePopupHandleStore-4Pph2baW.js";import"./FloatingPortalLite-C4Mw7jmb.js";import"./usePositioner-iIdHE0GC.js";import"./DirectionContext-Cq8s09aO.js";import"./useRender-R1qBodfu.js";import"./empty-state-illustration-B0mNDzo9.js";import"./button-CzWPDqGO.js";import"./indicator-fxK7_SGQ.js";import"./Button-pzkTBh4E.js";import"./useButton-C4T2Vj-P.js";import"./loader-circle-OJuAKomK.js";import"./createLucideIcon-fEdrQZyt.js";import"./chevron-up-DegwqZFf.js";import"./chevron-down-BCL4SIhS.js";import"./table-DqwxpQsC.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ie={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
