import{j as m}from"./iframe-C26-25S-.js";import{Q as p}from"./QueryNavigator-CGrTkqmd.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-Dji0w1zX.js";/* empty css                 */import"./overlay-anchored-DGthtrpO.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-CTmp0wnp.js";import"./useRender-DhpR4-Xb.js";import"./useRenderElement-Bm0Spjix.js";import"./TooltipProvider-BmFvoOQt.js";import"./ReactStore-lNGq8udD.js";import"./index-ChId7KgD.js";import"./index-CV_IvwH7.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BLBVi0mF.js";import"./useIsoLayoutEffect-CKDWqpnr.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3foNAjU.js";import"./with-selector-D4jrwbVf.js";import"./FloatingRootStore-DGbcl4R9.js";import"./useOpenChangeComplete-Cdk28yVx.js";import"./useAnimationFrame-DpF_DIsc.js";import"./useOnMount-m9N4V7MD.js";import"./useTimeout-Bf5Ku9b_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DsJN3Gdf.js";import"./store-CxpBFY_L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CQ53fQKp.js";import"./useBaseUiId-BhyGBUEF.js";import"./safePolygon-DKKTdDw6.js";import"./useFocus-CCW9dUTH.js";import"./usePopupHandleStore-BRBRNZC0.js";import"./FloatingPortalLite-QZEqohYk.js";import"./usePositioner-uy14dF2G.js";import"./DirectionContext-DF00JtNq.js";import"./as-child-button-BqIijyNZ.js";import"./overlay-events-lfAo4V2C.js";/* empty css                            */import"./PopoverPopup-ClUFKlqy.js";import"./useButton-DODLIvun.js";import"./useTriggerFocusGuards-DfUAJznC.js";import"./useOpenInteractionType-DOGAOsvS.js";import"./useValueChanged-fO7LCXOJ.js";import"./inertValue-CIqXI5IG.js";import"./useTriggerSwitchTransition-DM0XpBK7.js";import"./useAnchoredPopupScrollLock-B5q0irJ2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Depe-loo.js";import"./PreviewCardPopup-z-kjnG-x.js";import"./use-group-length-4rmbnc7w.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-ops2NqMV.js";import"./tooltip-C05b8qS0.js";import"./useTranslation-BzgaWrW_.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
