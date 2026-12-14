import{j as m}from"./iframe-QA_uH5ti.js";import{Q as p}from"./QueryNavigator-BBr8mtkr.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DlK0ZoFL.js";/* empty css                 */import"./overlay-anchored-D2hp808P.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-DYSZR-Ac.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./TooltipProvider-D52bxFSD.js";import"./ReactStore-VZOlHBrS.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CXwUG9Zh.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./useOnMount-Dfaujq5s.js";import"./useTimeout-DIFyUuCx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./store-DAzCLES7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJtOfgo9.js";import"./useBaseUiId-DnBRXq-4.js";import"./safePolygon-CWIlHljm.js";import"./useFocus-C2mK4BDQ.js";import"./usePopupHandleStore-QAhy7q_r.js";import"./FloatingPortalLite-DHh77jDt.js";import"./usePositioner-C17let4o.js";import"./DirectionContext-DTKz_Co1.js";import"./as-child-button-BlIPlXbE.js";import"./overlay-events-CoPnQEj1.js";/* empty css                            */import"./PopoverPopup-DgMStdG2.js";import"./useButton-DULcxPk2.js";import"./useTriggerFocusGuards-C1my4hwE.js";import"./useOpenInteractionType-wPoPcz80.js";import"./useValueChanged-OZqZjjIl.js";import"./inertValue-CnLGZ1Vx.js";import"./useTriggerSwitchTransition-JiYm8lXp.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DIJdO99u.js";import"./PreviewCardPopup-B8ZkvLB3.js";import"./use-group-length-BvOvbkED.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DUk2MC-5.js";import"./tooltip-BTmwlcho.js";import"./useTranslation-CZ6qJK-w.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const Qe=["Default","TwoQueries","ManyLongQueries","OpenByDefault"];export{e as Default,t as ManyLongQueries,o as OpenByDefault,r as TwoQueries,Qe as __namedExportsOrder,Se as default};
