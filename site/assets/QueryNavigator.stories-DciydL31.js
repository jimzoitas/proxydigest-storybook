import{j as m}from"./iframe-8giiUca0.js";import{Q as p}from"./QueryNavigator-wuUOTuTU.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CcyyA_jW.js";/* empty css                 */import"./overlay-anchored-aE-okA7T.js";import"./numeric-defaults-wITmVIrV.js";import"./slot-27NY2WGb.js";import"./useRender-7qcEVVOd.js";import"./useRenderElement-D871uJlz.js";import"./TooltipProvider-Dsee6Lul.js";import"./ReactStore-D_jgBNT6.js";import"./index-BfjHTeGT.js";import"./index-DYdBnIKW.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DwrMxe_0.js";import"./useIsoLayoutEffect-CNHB_QkI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-g1UMCjhE.js";import"./with-selector-DyKZ7KoU.js";import"./FloatingRootStore-C_THYSha.js";import"./useOpenChangeComplete-Sb7yyW82.js";import"./useAnimationFrame-BN2mE4s4.js";import"./useOnMount-f8jPDTbI.js";import"./useTimeout-CiOKA0Ow.js";import"./useTransitionStatus-D-9MVNkT.js";import"./store-CQQCkQ3M.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bh5pCAVJ.js";import"./useBaseUiId-DEDWg-gg.js";import"./safePolygon-BMko0zK9.js";import"./useFocus-DFQsOQV6.js";import"./usePopupHandleStore-DN6nhIYI.js";import"./FloatingPortalLite-CClgXSJp.js";import"./usePositioner-DeEWtE75.js";import"./DirectionContext-CTx26Nb_.js";import"./as-child-button-C5EOo_-A.js";import"./overlay-events-D5oTNYUj.js";/* empty css                            */import"./PopoverPopup-Bw9vH1-O.js";import"./useButton-Dltlc5pp.js";import"./useTriggerFocusGuards-DfGEweRa.js";import"./useOpenInteractionType-0cRJHwuN.js";import"./useValueChanged-B_kPolvw.js";import"./inertValue-BPCpLSM2.js";import"./useTriggerSwitchTransition-BkemYK7G.js";import"./useAnchoredPopupScrollLock-Otx8BCOV.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DN3yprNd.js";import"./PreviewCardPopup-wKQQsJPC.js";import"./use-group-length-D1BThEj3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-D553BaFI.js";import"./tooltip-DMkVA3v6.js";import"./useTranslation-BsWPXkYw.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
