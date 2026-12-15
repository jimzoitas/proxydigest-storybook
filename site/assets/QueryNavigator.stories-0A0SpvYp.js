import{j as m}from"./iframe-s0aXOyGa.js";import{Q as p}from"./QueryNavigator-kJhYvXZg.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DdEjHBCd.js";/* empty css                 */import"./overlay-anchored-CC6Hu5TG.js";import"./numeric-defaults-DQKumqOc.js";import"./slot-CtcfsGYX.js";import"./useRender-BGf7BM8w.js";import"./useRenderElement-eKtv2XOk.js";import"./TooltipProvider-CyqX8u2a.js";import"./ReactStore-COIWVoUF.js";import"./index-DXvvVb4M.js";import"./index-7AsDh9KP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-7M7vSnFK.js";import"./useIsoLayoutEffect-D8bKmNwY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DS9ywOk1.js";import"./with-selector-CJtrlWbp.js";import"./FloatingRootStore-C9HqdBWg.js";import"./useOpenChangeComplete-_KfR50d9.js";import"./useAnimationFrame-2YZ3o4py.js";import"./useOnMount-FUZjrhRB.js";import"./useTimeout-CMWV3kfb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cq59CUAE.js";import"./store-1DBvrw29.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-xkGhhc4t.js";import"./useBaseUiId-cydhWesF.js";import"./safePolygon-_EdP64VE.js";import"./useFocus-eKrrJ1xd.js";import"./usePopupHandleStore-CSbYezSx.js";import"./FloatingPortalLite-CC0-bAS1.js";import"./usePositioner-yIYLBoX3.js";import"./DirectionContext-Cds2vXuv.js";import"./as-child-button-DegUXcMs.js";import"./overlay-events-Buc75QKg.js";/* empty css                            */import"./PopoverPopup-CV8rI-TC.js";import"./useButton-X21k1q-e.js";import"./useTriggerFocusGuards-DOi_FWLa.js";import"./useOpenInteractionType-BNVe_Dpx.js";import"./useValueChanged-C0C-CI90.js";import"./inertValue-DGsSJVuq.js";import"./useTriggerSwitchTransition-D_0greTy.js";import"./useAnchoredPopupScrollLock-zABrTGnP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D92puhkf.js";import"./PreviewCardPopup-BchRDPSC.js";import"./use-group-length-DJ6abP-W.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-FAtjW1fQ.js";import"./tooltip-D8Od0W72.js";import"./useTranslation-CeJjWQ-b.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
