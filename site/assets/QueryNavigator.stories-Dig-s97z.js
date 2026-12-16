import{j as m}from"./iframe-CePv-lBW.js";import{Q as p}from"./QueryNavigator-Dqs4lOYZ.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DegcEFhi.js";/* empty css                 */import"./overlay-anchored-CtqTdKoV.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-BvsdG_Xk.js";import"./useRender-iarS9i92.js";import"./useRenderElement-CMBnKgDV.js";import"./TooltipProvider-BeFLOjhj.js";import"./ReactStore-_IAzJR7R.js";import"./index-CRbCcA_c.js";import"./index-Cek0URo6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bw5MM_FC.js";import"./useIsoLayoutEffect-CUC3MhZW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Do5DmRqN.js";import"./with-selector-DLFMtdh2.js";import"./FloatingRootStore-BWfvgMIL.js";import"./useOpenChangeComplete-DXzu0P9L.js";import"./useAnimationFrame-CN-Wwo8Y.js";import"./useOnMount-CWOdLxsK.js";import"./useTimeout-DPofB2XJ.js";import"./useTransitionStatus-4LO6T39z.js";import"./store-Bp7sAq7b.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-MDqLawUC.js";import"./useBaseUiId-CADWuBAL.js";import"./safePolygon-BJMij-EF.js";import"./useFocus-BP7niCQN.js";import"./usePopupHandleStore-XoHhHvAM.js";import"./FloatingPortalLite-BIF49pNo.js";import"./usePositioner-BLHsC2T-.js";import"./DirectionContext-iQf1EVj6.js";import"./as-child-button-DEqCZMsU.js";import"./overlay-events-CAiV9Psu.js";/* empty css                            */import"./PopoverPopup-DcU7BjVa.js";import"./useButton-D8Q-0Sn6.js";import"./useTriggerFocusGuards-CMGFLQ58.js";import"./useOpenInteractionType-D0e4EEH0.js";import"./useValueChanged-H0fOaYiV.js";import"./inertValue-H5k_05Lu.js";import"./useTriggerSwitchTransition-8egAHt7D.js";import"./useAnchoredPopupScrollLock-B0aARRJD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DGtrrClq.js";import"./PreviewCardPopup-CF5jYWY_.js";import"./use-group-length-BCRbC7t7.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-XosuXTXE.js";import"./tooltip-BpdliXiR.js";import"./useTranslation-D0tu5PHh.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
