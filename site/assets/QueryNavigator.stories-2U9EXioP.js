import{j as m}from"./iframe-CI-6tmy7.js";import{Q as p}from"./QueryNavigator-1AchH5vt.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DIYa3JCJ.js";/* empty css                 */import"./overlay-anchored-DdnUuta6.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./as-child-button-ezpW-KAG.js";import"./overlay-events-XUxaImlh.js";/* empty css                            */import"./PopoverPopup-UFOU-4wa.js";import"./useButton-Ryu_4Gie.js";import"./useTriggerFocusGuards-DV55Lk0j.js";import"./useOpenInteractionType-DO7rUzhQ.js";import"./useValueChanged-DiHdu5Cc.js";import"./inertValue-CkrmCX4h.js";import"./useTriggerSwitchTransition-BIUIJzc5.js";import"./useAnchoredPopupScrollLock-CafLc3Xi.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ztlkMoof.js";import"./PreviewCardPopup-DPJzxsXJ.js";import"./use-group-length-FIqRZQxp.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DxTrQJjZ.js";import"./tooltip-DCMSDHgh.js";import"./useTranslation-DPA1bqGU.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
