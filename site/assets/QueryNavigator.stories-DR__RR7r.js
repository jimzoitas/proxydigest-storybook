import{j as m}from"./iframe-FUMz6OG1.js";import{Q as p}from"./QueryNavigator-B0Mos0Ti.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-Bkh_MnSS.js";/* empty css                 */import"./overlay-anchored-BkWzyNTK.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-B9U5gU9m.js";import"./useRender-Bdl8YDFg.js";import"./useRenderElement-BjAF7kKr.js";import"./TooltipProvider-Do4HHi6x.js";import"./ReactStore-DX-rIyff.js";import"./index-CVg8ps2b.js";import"./index-DqINSmE4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DdtDrN12.js";import"./useIsoLayoutEffect-ITxlB06v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-gU0P9MXS.js";import"./with-selector-Cb6pDRVW.js";import"./FloatingRootStore-CIRtJOE6.js";import"./useOpenChangeComplete-BV53CWPA.js";import"./useAnimationFrame-DAbDC2qy.js";import"./useOnMount-DUvEehdB.js";import"./useTimeout-Bq7S0BSF.js";import"./useTransitionStatus-BM6Z4C5O.js";import"./store-DT3L07VD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C57qdzJ0.js";import"./useBaseUiId-C6fi_R8g.js";import"./safePolygon-C6rZsu54.js";import"./useFocus-D-7JQO1z.js";import"./usePopupHandleStore-CjSL4uXt.js";import"./FloatingPortalLite-DV4T0m8R.js";import"./usePositioner-DhY7l7ph.js";import"./DirectionContext-4ufRm6LT.js";import"./as-child-button-DRI-eByv.js";import"./overlay-events-NERjO7DB.js";/* empty css                            */import"./PopoverPopup-C5nbjXCJ.js";import"./useButton-BstOWMYH.js";import"./useTriggerFocusGuards-DuaaI8Xp.js";import"./useOpenInteractionType-CszOAB_Z.js";import"./useValueChanged-CmzciZTt.js";import"./inertValue-D1kwPKlQ.js";import"./useTriggerSwitchTransition-BhqYIERP.js";import"./useAnchoredPopupScrollLock-BAuTIphF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CYHCKeJw.js";import"./PreviewCardPopup-vXcT74p1.js";import"./use-group-length-CvYB5Qyl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CSCWG9O7.js";import"./tooltip-BNkuTbKv.js";import"./useTranslation-BaubqwPe.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
