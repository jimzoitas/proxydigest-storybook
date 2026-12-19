import{S as i}from"./score-trend-chart-Dne-DaHF.js";import"./iframe-BLEXnZ4p.js";import"./preload-helper-PPVm8Dsz.js";import"./text-DhwsktVw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BT5yplqi.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DLZDZJPS.js";import"./ReactStore-VluJMXxH.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CTB8kWYV.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./useRenderElement-D2Vb2fDE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./useTimeout-C6jTxYxE.js";import"./useTransitionStatus-KbsvHnLf.js";import"./store-DAfHVHAT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIxLXpZL.js";import"./useBaseUiId-8-qrmCK3.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";import"./useRender-BkQ3DGo7.js";import"./button-DDLgpcJY.js";import"./indicator-B6ANGNev.js";import"./Button-BMvogWo0.js";import"./useButton-BqyVzk3K.js";import"./loader-circle-BxpHbykm.js";import"./createLucideIcon-BcDaq1cy.js";import"./empty-state-illustration-GQJ_zC97.js";import"./chevron-up-y5nn1Tk-.js";import"./chevron-down-BQkezuRz.js";import"./table-DWK9hEVJ.js";const{expect:t,userEvent:s,within:l}=__STORYBOOK_MODULE_TEST__,le={title:"Design System Package/ScoreTrendChart",component:i,tags:["autodocs"],args:{title:"Panel scores",tableLabel:"Show score data",emptyMessage:"Awaiting scores.",labels:{round:"Round",observation:"Sample",score:"Score",best:"Best so far"},minimum:0,maximum:10,baseline:{label:"Starting recipe",value:5},rounds:[{label:"Round 1",scores:[{label:"A",value:7},{label:"B",value:0}]},{label:"Round 2",scores:[{label:"C",value:6},{label:"D",value:null}]}]},parameters:{docs:{description:{component:"Points show supplied observations, the line shows the best recorded value to date, and an expandable table exposes every score on the same scale."}}}},n={play:async({canvasElement:r})=>{const e=l(r);e.getByRole("button",{name:"Show score data"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("row",{name:"Round 1 B 0 7"})).toBeInTheDocument(),await t(e.getByRole("row",{name:"Round 2 D — 7"})).toBeInTheDocument()}},a={args:{baseline:void 0,rounds:[{label:"Round 1",scores:[{label:"A",value:null}]}]}},o={args:{inspect:{instruction:"Select a round to inspect its scores.",highlight:"Top sample"},baseline:{label:"Start",value:6},rounds:[{label:"Round 1",axisLabel:"R1",scores:[{label:"1.1",value:0},{label:"1.2",value:null}]},{label:"Round 2",axisLabel:"R2",scores:[{label:"2.1",value:9,highlighted:!0},{label:"2.2",value:9}]},{label:"Round 3",scores:[],planned:!0}]},play:async({canvasElement:r})=>{const e=l(r);await t(e.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)"),e.getByRole("button",{name:"Round 1"}).focus(),await s.keyboard("{Enter}"),await t(e.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)"),await t(e.queryByRole("button",{name:"Round 3"})).toBeNull()}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    inspect: {
      instruction: "Select a round to inspect its scores.",
      highlight: "Top sample"
    },
    baseline: {
      label: "Start",
      value: 6
    },
    rounds: [{
      label: "Round 1",
      axisLabel: "R1",
      scores: [{
        label: "1.1",
        value: 0
      }, {
        label: "1.2",
        value: null
      }]
    }, {
      label: "Round 2",
      axisLabel: "R2",
      scores: [{
        label: "2.1",
        value: 9,
        highlighted: true
      }, {
        label: "2.2",
        value: 9
      }]
    }, {
      label: "Round 3",
      scores: [],
      planned: true
    }]
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("status")).toHaveTextContent("2.1 (9) · 2.2 (9)");
    canvas.getByRole("button", {
      name: "Round 1"
    }).focus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("status")).toHaveTextContent("1.1 (0) · 1.2 (—)");
    await expect(canvas.queryByRole("button", {
      name: "Round 3"
    })).toBeNull();
  }
}`,...o.parameters?.docs?.source}}};const ie=["Distribution","AwaitingScores","InspectRounds"];export{a as AwaitingScores,n as Distribution,o as InspectRounds,ie as __namedExportsOrder,le as default};
