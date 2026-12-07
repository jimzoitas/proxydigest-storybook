import{j as m}from"./iframe-Bz6VlTM5.js";import{Q as p}from"./QueryNavigator-BxYowgdW.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DG6SWX3H.js";/* empty css                 */import"./overlay-anchored-DHj41YCi.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-CdP0RMwC.js";import"./useRender-zLFmNrWK.js";import"./useRenderElement-Yh9uWtZ9.js";import"./TooltipProvider-DqNYgQaf.js";import"./ReactStore-BUKPsTo1.js";import"./index-PnPoBRIJ.js";import"./index-_Lk4XSE6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-d5lZahW3.js";import"./useIsoLayoutEffect-DAlU-S0Q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DsgDuWnD.js";import"./with-selector-gJhQv1uF.js";import"./FloatingRootStore-B2b5Pyj6.js";import"./useOpenChangeComplete-18IiYclP.js";import"./useAnimationFrame-DK-Smtxy.js";import"./useOnMount-B85C_1At.js";import"./useTimeout-C7YPw5U4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C4Jd5KEd.js";import"./store-DZNZGoWn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D-jY4A0m.js";import"./useBaseUiId-BWkuU6wJ.js";import"./safePolygon-DcZIKZUS.js";import"./useFocus-DoCP1WuT.js";import"./usePopupHandleStore-DwQ0Z6Kc.js";import"./FloatingPortalLite-IHfpEk45.js";import"./usePositioner-Ca0N6_TK.js";import"./DirectionContext-BXN5c0tO.js";import"./as-child-button-Dvla2ENN.js";import"./overlay-events-BpRK8F7I.js";/* empty css                            */import"./PopoverPopup-C3SJyr95.js";import"./useButton-nhuOPtwu.js";import"./useTriggerFocusGuards-D7RumUNF.js";import"./useOpenInteractionType-BhgnAg5V.js";import"./useValueChanged-rAtkSAaR.js";import"./inertValue-Di7kVbMR.js";import"./useTriggerSwitchTransition-imVXOgNG.js";import"./useAnchoredPopupScrollLock-DRIWyp0M.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BqMbBCT4.js";import"./PreviewCardPopup-CkgAdgkG.js";import"./use-group-length-D8XQcU5e.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CjyXmGN1.js";import"./tooltip-HTSWsHjh.js";import"./useTranslation-Cth2MGVf.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
