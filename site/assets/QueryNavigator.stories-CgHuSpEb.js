import{j as m}from"./iframe-CBFBASTT.js";import{Q as p}from"./QueryNavigator-BSz946JF.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-B-vx31FJ.js";/* empty css                 */import"./overlay-anchored-B1IehC2u.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-CpcNcIR8.js";import"./useRender-Dl2fNLBo.js";import"./useRenderElement-D0RNHffh.js";import"./TooltipProvider-CcigYuOh.js";import"./ReactStore-ByXrNI9n.js";import"./index-DkjV9x0V.js";import"./index-C0LP1Lar.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Db9EcnzK.js";import"./useIsoLayoutEffect-Coo2ZGp-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DX_AmNoy.js";import"./with-selector-DRq93-o4.js";import"./FloatingRootStore-B_lrpcYk.js";import"./useOpenChangeComplete-D7HkGxRA.js";import"./useAnimationFrame-CI5C8O8l.js";import"./useOnMount-sxZUuf2z.js";import"./useTimeout-7RhhU_wR.js";import"./useTransitionStatus-BlrcH0f8.js";import"./store-eSj2gryD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-O51JXI4l.js";import"./useBaseUiId-WLWqp5mb.js";import"./safePolygon-jC_8czbS.js";import"./useFocus-egyOfxpG.js";import"./usePopupHandleStore-DZSTibqD.js";import"./FloatingPortalLite-cQ3o8bat.js";import"./usePositioner-DS4RpLp3.js";import"./DirectionContext-GW0Lu9Zd.js";import"./as-child-button-DEnazYjz.js";import"./overlay-events-BdxYU0Rt.js";/* empty css                            */import"./PopoverPopup-B2CX1NIa.js";import"./useButton-C7LhZ1wn.js";import"./useTriggerFocusGuards-OA6r1LJc.js";import"./useOpenInteractionType-CAj_N_Zk.js";import"./useValueChanged-BLDkH38B.js";import"./inertValue-DYqCGM5y.js";import"./useTriggerSwitchTransition-CncJfZgm.js";import"./useAnchoredPopupScrollLock-ZkkGPjVM.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B8ycHO8G.js";import"./PreviewCardPopup-LW2l0G0C.js";import"./use-group-length-CmefRxpw.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DZltLkoe.js";import"./tooltip-BHcDuFHo.js";import"./useTranslation-Bfb2UJ9U.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
