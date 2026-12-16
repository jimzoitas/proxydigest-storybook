import{j as m}from"./iframe-BYpAoB9D.js";import{Q as p}from"./QueryNavigator-esQDUhs6.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CW1cxyKM.js";/* empty css                 */import"./overlay-anchored-DrdENzYl.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-xtass3z_.js";import"./useRender-Dd6tTl_H.js";import"./useRenderElement-GpeqIV8F.js";import"./TooltipProvider-D24wITvS.js";import"./ReactStore-mhlZQ2k5.js";import"./index-D8IHKqZS.js";import"./index-B6Y45I1G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bh8lrvnU.js";import"./useIsoLayoutEffect-BgAPoJvs.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BrWcsBHw.js";import"./with-selector-DDN2ZIsQ.js";import"./FloatingRootStore-B9jB5erW.js";import"./useOpenChangeComplete-D6qufJF8.js";import"./useAnimationFrame-DNqlo5CN.js";import"./useOnMount-D-0M1rid.js";import"./useTimeout-BPuS_Jw8.js";import"./useTransitionStatus-DDpov-BE.js";import"./store-BNlEwhbk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIUZOM9e.js";import"./useBaseUiId-BGvFe0E5.js";import"./safePolygon-De41rPVJ.js";import"./useFocus-CiAX7x6t.js";import"./usePopupHandleStore-DvPPeho2.js";import"./FloatingPortalLite-Dgffz7TE.js";import"./usePositioner-BWLEuXhN.js";import"./DirectionContext-Bt79W3cO.js";import"./as-child-button-Dk8pkd2q.js";import"./overlay-events-CvKlJ7Ym.js";/* empty css                            */import"./PopoverPopup-CaTpeImv.js";import"./useButton-CHKdSRLE.js";import"./useTriggerFocusGuards-CUPmmxSq.js";import"./useOpenInteractionType-CC_KUCIM.js";import"./useValueChanged-BiZbaImI.js";import"./inertValue-BaW1TAh7.js";import"./useTriggerSwitchTransition-CUk6wegO.js";import"./useAnchoredPopupScrollLock-DRYgCJiO.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-LhSaLax2.js";import"./PreviewCardPopup-DxFQ_5QA.js";import"./use-group-length--0HPIOMn.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-Bc1LM3N3.js";import"./tooltip-qg-oJqFL.js";import"./useTranslation-LPpS4SLI.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
