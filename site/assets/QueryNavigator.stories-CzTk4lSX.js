import{j as m}from"./iframe-8tNZV8IJ.js";import{Q as p}from"./QueryNavigator-ZrWhyK94.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-_OEUBiFH.js";/* empty css                 */import"./overlay-anchored-DR-WJRu_.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CHAyvsjJ.js";import"./useRender-C6wwvMOj.js";import"./useRenderElement-GtHj1aqf.js";import"./TooltipProvider-DRdS6M30.js";import"./ReactStore-BwT4M5AB.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cov85E2v.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./useAnimationFrame-Bmkl5miu.js";import"./useOnMount-B6MmVUgy.js";import"./useTimeout-B4N2b5wq.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./store-BBC9MQ9Z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ouEAwrOB.js";import"./useBaseUiId-D3pNkOp5.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";import"./as-child-button-CRWQLPK8.js";import"./overlay-events-_uonPcM0.js";/* empty css                            */import"./PopoverPopup-BOB7JPBZ.js";import"./useButton-DnIU5dO5.js";import"./useTriggerFocusGuards-DeKKQi9N.js";import"./useOpenInteractionType-6R1xiEIV.js";import"./useValueChanged-uttbOMba.js";import"./inertValue-DPIwG_Iq.js";import"./useTriggerSwitchTransition-CaRLWTPa.js";import"./useAnchoredPopupScrollLock-CKQKZbjZ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B4FmVHvK.js";import"./PreviewCardPopup-BgCFHI8K.js";import"./use-group-length-C44UZ7zF.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DS37ZPB8.js";import"./tooltip-DrgUweLK.js";import"./useTranslation-BFQraYDY.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
