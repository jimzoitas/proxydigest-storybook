import{j as m}from"./iframe-b08CL0Tt.js";import{Q as p}from"./QueryNavigator-D1lUFM1-.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DGf5v8f5.js";/* empty css                 */import"./overlay-anchored-DltCUVKu.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-Dz47iB6Z.js";import"./useRender-Bba1x8Px.js";import"./useRenderElement-CubbNJPl.js";import"./TooltipProvider-C5owzEVS.js";import"./ReactStore-CFC6iAqh.js";import"./index-xFlEEnvo.js";import"./index-DDkUOEBV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CNIlUmXg.js";import"./useIsoLayoutEffect-DnspmUN2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B5KWJkgy.js";import"./with-selector-DVAayoxm.js";import"./FloatingRootStore-DHpdOtOy.js";import"./useOpenChangeComplete-BUgiBNZC.js";import"./useAnimationFrame-DkFTi-vM.js";import"./useOnMount-CK6-hL3C.js";import"./useTimeout-DyLDEu1r.js";import"./useTransitionStatus-GWom9fdl.js";import"./store-BqKduGCp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BmSOVqeu.js";import"./useBaseUiId-DFMyleJt.js";import"./safePolygon-D0HdmRv0.js";import"./useFocus-DLJIbrrN.js";import"./usePopupHandleStore-PPoEdzwl.js";import"./FloatingPortalLite-CIrSM_Il.js";import"./usePositioner-BQSA4_zf.js";import"./DirectionContext-CJ-T_buv.js";import"./as-child-button-CJixzbsr.js";import"./overlay-events-COfmTlWz.js";/* empty css                            */import"./PopoverPopup-BBv_6l-2.js";import"./useButton-ZH7B4UaM.js";import"./useTriggerFocusGuards-DQ3My66s.js";import"./useOpenInteractionType-CIDeTdCb.js";import"./useValueChanged-vvbgxW4N.js";import"./inertValue-CUhGmloA.js";import"./useTriggerSwitchTransition-KOwNEcSM.js";import"./useAnchoredPopupScrollLock-DLOjYKtP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CaRs4hK1.js";import"./PreviewCardPopup-DS82xFwQ.js";import"./use-group-length-DTcGdos3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-BbHsg5Ot.js";import"./tooltip--tQUco0Q.js";import"./useTranslation-BGefY6_3.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
