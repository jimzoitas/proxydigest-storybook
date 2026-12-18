import{j as m}from"./iframe-BsWaDHqt.js";import{Q as p}from"./QueryNavigator-CBDal83I.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-pQV0uitH.js";/* empty css                 */import"./overlay-anchored-BE6CyFPT.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BVJbOfSe.js";import"./useRender-CK7ouiCC.js";import"./useRenderElement-CvKsBIkS.js";import"./TooltipProvider-DrVKTXAq.js";import"./ReactStore-BZREs-q4.js";import"./index-DokLtWjg.js";import"./index-DCLdR4tR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DuLMboct.js";import"./useIsoLayoutEffect-D8yGS0D4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BHp_Fndy.js";import"./with-selector-D63AQ2dE.js";import"./FloatingRootStore-vwZhWK0l.js";import"./useOpenChangeComplete-CydM2L56.js";import"./useAnimationFrame-Cho3v70D.js";import"./useOnMount-80rbhp9Y.js";import"./useTimeout-P-2zoOBN.js";import"./useTransitionStatus-D8NKz7cX.js";import"./store-CDd-jmt-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C9f1SXAP.js";import"./useBaseUiId-DBUiQmlb.js";import"./safePolygon-BfUCPz2V.js";import"./useFocus-DlhggLb5.js";import"./usePopupHandleStore-DnL5LCl_.js";import"./FloatingPortalLite-CWv7SJL4.js";import"./usePositioner-UbG21dYw.js";import"./DirectionContext-BntDsCmm.js";import"./as-child-button-DEIPlSWz.js";import"./overlay-events-kHXsfohN.js";/* empty css                            */import"./PopoverPopup-BZEuB2eL.js";import"./useButton-CSbK7IT3.js";import"./useTriggerFocusGuards-BIVFRsnt.js";import"./useOpenInteractionType-CQWpJFJw.js";import"./useValueChanged-Coqvi3_Q.js";import"./inertValue-luyojy8A.js";import"./useTriggerSwitchTransition-wNZG1PAF.js";import"./useAnchoredPopupScrollLock-DdkZOW0v.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CxH35gsu.js";import"./PreviewCardPopup-BekGOHQL.js";import"./use-group-length-y44E6DHu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-C6Q3mWO8.js";import"./tooltip-DPp55mlx.js";import"./useTranslation-BTCJqoWu.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
