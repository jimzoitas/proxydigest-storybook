import{j as m}from"./iframe-D6pewhp1.js";import{Q as p}from"./QueryNavigator-CvtJnzd9.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-B5FGXobR.js";/* empty css                 */import"./overlay-anchored-bOu81zPb.js";import"./numeric-defaults-C-yACbsU.js";import"./slot-BU5P3bhK.js";import"./useRender-DXh4KptO.js";import"./useRenderElement-BOkd_san.js";import"./TooltipProvider-BamBbYmo.js";import"./ReactStore-Brbf8ahD.js";import"./index-XmN2S7Aq.js";import"./index-CPaHu1Xz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-NMiWu9N9.js";import"./useIsoLayoutEffect-Dfv8Abo3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DW3NF5eN.js";import"./with-selector-F1YhlwaN.js";import"./FloatingRootStore-By8YKxzb.js";import"./useOpenChangeComplete-CgIEjE1p.js";import"./useAnimationFrame-CMkhCmMp.js";import"./useOnMount-BInOW9NF.js";import"./useTimeout-BxmVOsqb.js";import"./useTransitionStatus-BXGxE9SN.js";import"./store-DjIEf7AY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CB4powU5.js";import"./useBaseUiId-_w7Gpp03.js";import"./safePolygon-BIgiCGOM.js";import"./useFocus-BE8R3xCB.js";import"./usePopupHandleStore-vi-6DTNz.js";import"./FloatingPortalLite-BY55FVfk.js";import"./usePositioner-hKZDf_Ls.js";import"./DirectionContext-Cbu1m0pI.js";import"./as-child-button-J85vstXb.js";import"./overlay-events-6GcHhC_c.js";/* empty css                            */import"./PopoverPopup-D95CecHW.js";import"./useButton-BSnY28uM.js";import"./useTriggerFocusGuards-D41pQAWy.js";import"./useOpenInteractionType-XK8dIsPW.js";import"./useValueChanged-ByDUdxQu.js";import"./inertValue-Bss01lMJ.js";import"./useTriggerSwitchTransition-B4VK6gB-.js";import"./useAnchoredPopupScrollLock-DEfo1hhc.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-fYNzCl9M.js";import"./PreviewCardPopup-CoYjsi0m.js";import"./use-group-length-Bco5A9Ot.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-37kUuVmv.js";import"./tooltip-2wWcptS0.js";import"./useTranslation-CBYchShS.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
