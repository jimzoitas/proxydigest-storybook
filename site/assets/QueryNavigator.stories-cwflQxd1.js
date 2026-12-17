import{j as m}from"./iframe-tkSE8R2S.js";import{Q as p}from"./QueryNavigator-DKGRQYhQ.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-Dza734wo.js";/* empty css                 */import"./overlay-anchored-DlnT7-hf.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-fVwPqY38.js";import"./useRender-CxPiDVZx.js";import"./useRenderElement-BmzAvjTt.js";import"./TooltipProvider-ARYLNEwS.js";import"./ReactStore-5DUlWmgW.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CDEVYBDw.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./useOnMount-aVdxNjhU.js";import"./useTimeout-ClEssGrW.js";import"./useTransitionStatus-DqNNCkYo.js";import"./store-C3pMpe-n.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BWTBGuur.js";import"./useBaseUiId-B1vqLJrY.js";import"./safePolygon-CC8xAT_0.js";import"./useFocus-Du_ZjF7u.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./FloatingPortalLite-BgnvlD7g.js";import"./usePositioner-6G-dieY4.js";import"./DirectionContext-DXRsYGcm.js";import"./as-child-button-B62RQuji.js";import"./overlay-events-Bwpt18Vd.js";/* empty css                            */import"./PopoverPopup-B6xJp2D9.js";import"./useButton-Co16DyAs.js";import"./useTriggerFocusGuards-WoOQZckD.js";import"./useOpenInteractionType-TWdx80wI.js";import"./useValueChanged-DlU8on5t.js";import"./inertValue-P89GhFlI.js";import"./useTriggerSwitchTransition-DoF9q_ee.js";import"./useAnchoredPopupScrollLock-BHUrhFdD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLUO_OQW.js";import"./PreviewCardPopup-CxPaODGs.js";import"./use-group-length-GN6870Fp.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-D4KomcCF.js";import"./tooltip-BUuEQqne.js";import"./useTranslation-ia2Yn8n1.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
