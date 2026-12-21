import{j as m}from"./iframe-AF4kJqu_.js";import{Q as p}from"./QueryNavigator-R6xhiV7q.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-B5Bx0ilH.js";/* empty css                 */import"./overlay-anchored-D1EpDjHc.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BuyekP_G.js";import"./useRender-tzuM8g60.js";import"./useRenderElement-CePFMshw.js";import"./TooltipProvider-DMXQbBZk.js";import"./ReactStore-DTJ276Gr.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DrmVkHel.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./useTimeout-cIPUXDOr.js";import"./useTransitionStatus-B3tct9_w.js";import"./store-H3Yt2u8L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BmRHuvwe.js";import"./useBaseUiId-D0trDaS2.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./FloatingPortalLite-DckKG-34.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./as-child-button-BApS6lXV.js";import"./overlay-events-BCXdlWe2.js";/* empty css                            */import"./PopoverPopup-DGuGdaU8.js";import"./useButton-CdyLbwzB.js";import"./useTriggerFocusGuards-Caac9dkf.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./useValueChanged-D2tqD1QZ.js";import"./inertValue-DzAA6vhM.js";import"./useTriggerSwitchTransition-8c2Rt1ji.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-2V4acI_s.js";import"./PreviewCardPopup-D6qfvEpX.js";import"./use-group-length-BqiPHGJD.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CDFumCd9.js";import"./tooltip-Ckm4XLdF.js";import"./useTranslation-CJ192kx3.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
