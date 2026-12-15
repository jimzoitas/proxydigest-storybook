import{S as n}from"./score-trend-chart-4BhigYGQ.js";import"./iframe-DQPk_lkD.js";import"./preload-helper-PPVm8Dsz.js";import"./text-DbPj75o_.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CbqwixK2.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-XMekdRk-.js";import"./ReactStore-BgyXzVt2.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-t_QCZGwm.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useRenderElement-LA8Pw3Xs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./useAnimationFrame-3xBXWaCo.js";import"./useOnMount-BQCHLa71.js";import"./useTimeout-D6J2Kv-f.js";import"./useTransitionStatus-BOa8gnbI.js";import"./store-C0S67cU4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CNGOocKC.js";import"./useBaseUiId-CVbxfn8b.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";import"./useRender-BB06x5SA.js";import"./button-BVZcEXh2.js";import"./indicator-CJf9smYC.js";import"./Button-sr6J85jT.js";import"./useButton-DNfRZ6wq.js";import"./loader-circle-CvPw6crc.js";import"./createLucideIcon-DXBZklMx.js";import"./chevron-up-CPsDF-lg.js";import"./chevron-down-C6d-ws9T.js";import"./table-CdTlHgLO.js";const{expect:r,userEvent:i,within:s}=__STORYBOOK_MODULE_TEST__,ne={title:"Design System Package/ScoreTrendChart",component:n,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},e={play:async({canvasElement:a})=>{const t=s(a);t.getByRole("button",{name:"Show score data"}).focus(),await i.keyboard("{Enter}"),await r(t.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await r(t.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},o={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
