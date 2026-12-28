import{j as m}from"./iframe-CZYXov9P.js";import{Q as p}from"./QueryNavigator-Fp1uQQh_.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-BEpsqr6h.js";/* empty css                 */import"./overlay-anchored-BKXhZUfd.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-C7_yGlsc.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./TooltipProvider-BByk0VGs.js";import"./ReactStore-BWHBA7OI.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-_38d1tBM.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./useOnMount-BuCKk5Ka.js";import"./useTimeout-BnD7fZD4.js";import"./useTransitionStatus-RcdWyG8G.js";import"./store-BvO1PRRU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B4iSPVF9.js";import"./useBaseUiId-DTFqjkTF.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./usePositioner--z6Q7cwv.js";import"./DirectionContext-BrbNk4qZ.js";import"./as-child-button-C7if_8Wv.js";import"./overlay-events-hIRfM7SB.js";/* empty css                            */import"./PopoverPopup-3gx-C76S.js";import"./useButton-ZZa8EQIy.js";import"./useTriggerFocusGuards-B5U31Ak-.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./useValueChanged-uZgjJKwk.js";import"./inertValue-Cn4z4Yit.js";import"./useTriggerSwitchTransition-DemwJz7C.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DBOStxYi.js";import"./PreviewCardPopup-GlfisKHm.js";import"./use-group-length-ePeHNEGn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-0lKFv6BE.js";import"./tooltip-Cp3pQPeR.js";import"./useTranslation-jlF0yXPU.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
