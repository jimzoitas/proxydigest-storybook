import{j as m}from"./iframe-BGrT9lZR.js";import{Q as p}from"./QueryNavigator-CvleyzN7.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DI1INoT9.js";/* empty css                 */import"./overlay-anchored-0vfdGTpR.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-BaXxA86x.js";import"./useRender-CQ3RQ_P6.js";import"./useRenderElement-J7-_XUsp.js";import"./TooltipProvider-D0exuuYD.js";import"./ReactStore-NyIDmNVt.js";import"./index-vtdEDIrG.js";import"./index-BOgj4Lza.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--5wxbEi9.js";import"./useIsoLayoutEffect-B7VBsaQ3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BEgy7gra.js";import"./with-selector-B2m1xC0y.js";import"./FloatingRootStore-C5CB3yAJ.js";import"./useOpenChangeComplete-A6kGu3QE.js";import"./useAnimationFrame-2b7T2o62.js";import"./useOnMount-QUNqGTWE.js";import"./useTimeout-DDFQX-qs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BJQ2RAW1.js";import"./store-CR3X1eyC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-5bIF4fX6.js";import"./useBaseUiId-BqLpP1rk.js";import"./safePolygon-CWvitoG4.js";import"./useFocus-BgANcu6J.js";import"./usePopupHandleStore-ouFs6UU4.js";import"./FloatingPortalLite-DYZHfB0g.js";import"./usePositioner-Cmbbwqdz.js";import"./DirectionContext-UGXugBhR.js";import"./as-child-button-BWrymgNx.js";import"./overlay-events-DjWGY3pA.js";/* empty css                            */import"./PopoverPopup-ClvrWjTw.js";import"./useButton-92_jVjmt.js";import"./useTriggerFocusGuards-SEk3Uhq4.js";import"./useOpenInteractionType-BE0a9R4I.js";import"./useValueChanged-28SNCFE8.js";import"./inertValue-6Z9n_Hc3.js";import"./useTriggerSwitchTransition-CHhOJGXI.js";import"./useAnchoredPopupScrollLock-DfCAA-LC.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CMEie4Nd.js";import"./PreviewCardPopup-BKC3CcOG.js";import"./use-group-length-DkWUJGTH.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CqNERRWJ.js";import"./tooltip-DaDPtZsD.js";import"./useTranslation-CopEiDU8.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
