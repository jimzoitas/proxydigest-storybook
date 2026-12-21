import{j as m}from"./iframe-473M46_c.js";import{Q as p}from"./QueryNavigator-Cj8xBDp7.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CdAI1C6Z.js";/* empty css                 */import"./overlay-anchored-diHCBmGe.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-sdR_fPxZ.js";import"./useRender-DC6iiNmO.js";import"./useRenderElement-D6w3pe3F.js";import"./TooltipProvider-HLccSbUK.js";import"./ReactStore-CNlkUu0G.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Dn-mUsUm.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./store-DKYcd1C5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BTqmrD4b.js";import"./useBaseUiId-CHsVR87L.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./as-child-button-DtG226Z0.js";import"./overlay-events-BfMKLhac.js";/* empty css                            */import"./PopoverPopup-B2JXyjGz.js";import"./useButton-C20_KlVT.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./useOpenInteractionType-Boz992ES.js";import"./useValueChanged-DupmZjRG.js";import"./inertValue-YXvUB7SR.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BwiwQwam.js";import"./PreviewCardPopup-dVxybUcS.js";import"./use-group-length-BdBpmVoB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CfmbGAUi.js";import"./tooltip-CBV_m_Ti.js";import"./useTranslation-IGoLVzQm.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
