import{j as m}from"./iframe-BGrzGH8q.js";import{Q as p}from"./QueryNavigator-L5GJbPzp.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-C9xFecm-.js";/* empty css                 */import"./overlay-anchored-CcOQFdyp.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-BRC0uCJj.js";import"./useRender-B6aaJ1tP.js";import"./useRenderElement-BBkIDt0X.js";import"./TooltipProvider-9astACDf.js";import"./ReactStore-BIDb7Pxj.js";import"./index-DTyQGeuP.js";import"./index-C6L-0tFr.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-N81TDxoK.js";import"./useIsoLayoutEffect-CYsOOd49.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1thNkoY.js";import"./with-selector-D2DMPS3T.js";import"./FloatingRootStore-DlXDNJyU.js";import"./useOpenChangeComplete-CK2SU7J3.js";import"./useAnimationFrame-Cj_KPkJJ.js";import"./useOnMount-CIRf7aXT.js";import"./useTimeout-DcIy0l5D.js";import"./useTransitionStatus-CpIyT6SW.js";import"./store-Uw5odi5y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C3ers6P_.js";import"./useBaseUiId-CnGNlUKN.js";import"./safePolygon-aWU72sSx.js";import"./useFocus-8NVTu9pg.js";import"./usePopupHandleStore-CRPqOUWQ.js";import"./FloatingPortalLite-hsP3yWUj.js";import"./usePositioner-BLJLL_Dz.js";import"./DirectionContext-3Z9vzXjs.js";import"./as-child-button-Brw-3F-w.js";import"./overlay-events-D2Yuyn-p.js";/* empty css                            */import"./PopoverPopup-cvPDsmDm.js";import"./useButton-DoNw6nma.js";import"./useTriggerFocusGuards-vFW9s_HT.js";import"./useOpenInteractionType-SJPfIJf9.js";import"./useValueChanged-Ba5YN2yE.js";import"./inertValue-CqoeDb8X.js";import"./useTriggerSwitchTransition-CcfDg1Ko.js";import"./useAnchoredPopupScrollLock-BVQWKOVu.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-8OUNb_nT.js";import"./PreviewCardPopup-CZf1n6Y7.js";import"./use-group-length-BJTygrpq.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-nlELri7Q.js";import"./tooltip-BOzGyTF0.js";import"./useTranslation-DtR_iTWS.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
