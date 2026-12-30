import{j as m}from"./iframe-BHP41e6Z.js";import{Q as p}from"./QueryNavigator-BYUtwJwq.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CvTQXGLN.js";/* empty css                 */import"./overlay-anchored-D7u10RiG.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-BRNFGvdB.js";import"./useRender-D7hYff43.js";import"./useRenderElement-BpDgQ2Ct.js";import"./TooltipProvider-BYFbn248.js";import"./ReactStore-BxdygR9F.js";import"./index-C7lxcL3y.js";import"./index-zTfvWsNk.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DPD_SZyP.js";import"./useIsoLayoutEffect-OFL4-4-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlbJFP6v.js";import"./with-selector-DAVCF3wE.js";import"./FloatingRootStore-B8_0QEkD.js";import"./useOpenChangeComplete-Db237hn9.js";import"./useAnimationFrame-duA6_gl2.js";import"./useOnMount-BPukspc2.js";import"./useTimeout-lsrBBn2g.js";import"./useTransitionStatus-DoBypzlx.js";import"./store-CTAsYmxU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BAFhnrpM.js";import"./useBaseUiId-DlZ0oH-V.js";import"./safePolygon-BaUWnel2.js";import"./useFocus-CZMsIGdv.js";import"./usePopupHandleStore-I9IdUk0t.js";import"./FloatingPortalLite-DJKjsgbt.js";import"./usePositioner-BDZA-iD8.js";import"./DirectionContext-BnpjiFtX.js";import"./as-child-button-CLsK-U5q.js";import"./overlay-events-Cy2SnAsb.js";/* empty css                            */import"./PopoverPopup-C02huV2e.js";import"./useButton-DV9aMcys.js";import"./useTriggerFocusGuards-Cc0hbdua.js";import"./useOpenInteractionType-CUgRgRuV.js";import"./useValueChanged-ggE05IY-.js";import"./inertValue-C8F4Kya6.js";import"./useTriggerSwitchTransition-C2KFThx1.js";import"./useAnchoredPopupScrollLock-Dvj0biuW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZTcGbMr.js";import"./PreviewCardPopup-D5fBhAnq.js";import"./use-group-length-fM8tyUXi.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CjtGkuDV.js";import"./tooltip-i1IFCH80.js";import"./useTranslation-B0myCxu-.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleQueries,
    onSelect: () => {}
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleQueries.slice(0, 2),
    onSelect: () => {}
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    items: manyLongQueries,
    onSelect: () => {}
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    items: sampleQueries,
    onSelect: () => {},
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};const Se=["Default","TwoQueries","ManyLongQueries","OpenByDefault"];export{e as Default,t as ManyLongQueries,o as OpenByDefault,r as TwoQueries,Se as __namedExportsOrder,fe as default};
