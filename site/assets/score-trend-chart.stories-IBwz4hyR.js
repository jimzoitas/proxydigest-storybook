import{S as n}from"./score-trend-chart-VBgR3WXV.js";import"./iframe-DlB6GblJ.js";import"./preload-helper-PPVm8Dsz.js";import"./text-CgVAWWGp.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-DgMxT7rQ.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-B52GJitA.js";import"./ReactStore-atyLtf8t.js";import"./index-DN8APq1r.js";import"./index-Bf5mdbvN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-uYyVAdbw.js";import"./useIsoLayoutEffect-BOZQAQpi.js";import"./useRenderElement-rLyO6dM9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BMUF3hEd.js";import"./with-selector-DtubEn9l.js";import"./FloatingRootStore-BgoMbhWp.js";import"./useOpenChangeComplete-BNtigkJ6.js";import"./useAnimationFrame-CSr8fnoP.js";import"./useOnMount-CODIq-rm.js";import"./useTimeout-J9gmerqb.js";import"./useTransitionStatus-CkW-4sLP.js";import"./store-BX83Sihh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Cp7worCr.js";import"./useBaseUiId-CSFPF_E-.js";import"./safePolygon-Bdw1eiaw.js";import"./useFocus-BW7fKChS.js";import"./usePopupHandleStore-Cr1NVTvl.js";import"./FloatingPortalLite-BM0T0yeP.js";import"./usePositioner-Bsy0NG-3.js";import"./DirectionContext-DFJTDGNd.js";import"./useRender-BcbBdk8M.js";import"./button-CdH3y5_z.js";import"./indicator-CEPid0a2.js";import"./Button-Dd0f3bTV.js";import"./useButton-DF5-HS7a.js";import"./loader-circle-Bb2qm2LB.js";import"./createLucideIcon-DVgpt0Mg.js";import"./chevron-up-BWebsbX1.js";import"./chevron-down-Cz7kNuYf.js";import"./table-CvjOSLn_.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
