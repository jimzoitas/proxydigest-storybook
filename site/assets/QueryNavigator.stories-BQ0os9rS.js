import{j as m}from"./iframe-C5hSGEMd.js";import{Q as p}from"./QueryNavigator-D2k5-HD9.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-k6zC42mI.js";/* empty css                 */import"./overlay-anchored-BoBW_I4X.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-2HwsrXjU.js";import"./useRender-D19_TQd8.js";import"./useRenderElement-91sbfstb.js";import"./TooltipProvider-BQ7woYMx.js";import"./ReactStore-ZmOVDXYN.js";import"./index-vjK8kq8c.js";import"./index-DyeoQha9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuWnTpOt.js";import"./useIsoLayoutEffect-sf6Ri0Ko.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DgR67neW.js";import"./with-selector-BA9pvVkn.js";import"./FloatingRootStore-1LxXjCm2.js";import"./useOpenChangeComplete-Bb1ETHw5.js";import"./useAnimationFrame-DC8BapJk.js";import"./useOnMount-BXKNotY5.js";import"./useTimeout-DG2CBzix.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-bt27XNFw.js";import"./store-BdbGoYlY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-0coIDrWx.js";import"./useBaseUiId-DdbpgcLp.js";import"./safePolygon-DM3oE8uk.js";import"./useFocus-C2RIS6nG.js";import"./usePopupHandleStore-fLs6yxxb.js";import"./FloatingPortalLite-BzzZgH03.js";import"./usePositioner-DXi6UpkT.js";import"./DirectionContext-CtSI8MIl.js";import"./as-child-button-dfG98QUR.js";import"./overlay-events-B5uNlakC.js";/* empty css                            */import"./PopoverPopup-oCq594wR.js";import"./useButton-BrW_urCb.js";import"./useTriggerFocusGuards-D2bUOQUV.js";import"./useOpenInteractionType-td8pbZZB.js";import"./useValueChanged-CwexUIyj.js";import"./inertValue-CsRENXiM.js";import"./useTriggerSwitchTransition-9h5uRydJ.js";import"./useAnchoredPopupScrollLock-nZ4kqLD0.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1JuoYcv.js";import"./PreviewCardPopup-CC7OOk0n.js";import"./use-group-length-CwMQg-P5.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-a7o780af.js";import"./tooltip-B-wYlXS1.js";import"./useTranslation-D0XTi9tA.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};const Qe=["Default","TwoQueries","ManyLongQueries","OpenByDefault"];export{e as Default,t as ManyLongQueries,o as OpenByDefault,r as TwoQueries,Qe as __namedExportsOrder,Se as default};
