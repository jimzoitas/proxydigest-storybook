import{j as m}from"./iframe-jAnSH5Tf.js";import{Q as p}from"./QueryNavigator-CUqNgCOF.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CJYzYJgh.js";/* empty css                 */import"./overlay-anchored-DNJoXeHa.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-pWiYWIpm.js";import"./useRender-CqsDVz2V.js";import"./useRenderElement-C_ZqbgEi.js";import"./TooltipProvider-CwODjWWy.js";import"./ReactStore-DustbCZU.js";import"./index-DFHsCDem.js";import"./index-pMdUYN2d.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CvzF1FHO.js";import"./useIsoLayoutEffect-BVITKmmJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BzxFM3co.js";import"./with-selector--a_eMcZJ.js";import"./FloatingRootStore-DSW6EyrE.js";import"./useOpenChangeComplete-Cm9eEDbO.js";import"./useAnimationFrame-Bh7rBz5_.js";import"./useOnMount-CaB9gnqT.js";import"./useTimeout-DVg2hEoH.js";import"./useTransitionStatus-DT9pWVUa.js";import"./store-BVcPV4cH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CcYcPtl7.js";import"./useBaseUiId-DYYp32w2.js";import"./safePolygon-Dy1I0ZPv.js";import"./useFocus-DZ0-eU7q.js";import"./usePopupHandleStore-BBsnSqf6.js";import"./FloatingPortalLite-DF3YPkwh.js";import"./usePositioner-BhgEs9Ja.js";import"./DirectionContext-BEZZvgrA.js";import"./as-child-button-DdlOHdew.js";import"./overlay-events-ssp0k-1J.js";/* empty css                            */import"./PopoverPopup-_9mQYvxu.js";import"./useButton-Dtjz8CUJ.js";import"./useTriggerFocusGuards-D_eWzE8U.js";import"./useOpenInteractionType-DmKt18za.js";import"./useValueChanged-BYPq1spK.js";import"./inertValue-GhasL7wX.js";import"./useTriggerSwitchTransition-m8K7t8Wt.js";import"./useAnchoredPopupScrollLock-De_kNnqH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DhkOXRoz.js";import"./PreviewCardPopup-BhCUojYS.js";import"./use-group-length-DRd9GZFl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-PvTWqfMA.js";import"./tooltip-DGdWrwIm.js";import"./useTranslation-7tp07toR.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
