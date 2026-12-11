import{j as m}from"./iframe-XsTk5F-n.js";import{Q as p}from"./QueryNavigator-BbDqEZJ6.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DnIbTECw.js";/* empty css                 */import"./overlay-anchored-QA24R71l.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-vUrsUSNn.js";import"./useRender-D7VMPl2X.js";import"./useRenderElement-BGum_07c.js";import"./TooltipProvider-DZPuNQcl.js";import"./ReactStore-BX2DiXwg.js";import"./index-3_0ffx3W.js";import"./index-CEK8MzIC.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B4Df-Ks3.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-eOoa38Q3.js";import"./with-selector-Yb1uLbqL.js";import"./FloatingRootStore-Cx7Mfkfm.js";import"./useOpenChangeComplete-QeLdDpzL.js";import"./useAnimationFrame-Dxhq4hUK.js";import"./useOnMount-CrP3Y-1O.js";import"./useTimeout-BZgI-gHG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-nXfd3m1d.js";import"./store-Dg41Yprp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C7nh55wq.js";import"./useBaseUiId-SxLnJoyx.js";import"./safePolygon-BeQFn2pr.js";import"./useFocus-BUhOKrFV.js";import"./usePopupHandleStore-BhOop2ts.js";import"./FloatingPortalLite-DquPXdWS.js";import"./usePositioner-BU32Sutm.js";import"./DirectionContext-BFLsdKG4.js";import"./as-child-button-DOFRmE8M.js";import"./overlay-events-Dmce-8f1.js";/* empty css                            */import"./PopoverPopup-9shvmovz.js";import"./useButton-BcCgx7BY.js";import"./useTriggerFocusGuards-EnFce5VX.js";import"./useOpenInteractionType-BsiT_L9X.js";import"./useValueChanged-BcGDfJJN.js";import"./inertValue-D27p_Oxp.js";import"./useTriggerSwitchTransition-LRM53nZm.js";import"./useAnchoredPopupScrollLock-B_L2-exP.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSiIzAtR.js";import"./PreviewCardPopup-J1x29Qvy.js";import"./use-group-length-C7as1xhD.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DyeoG6Se.js";import"./tooltip-B_DmwrEx.js";import"./useTranslation-CP_I0BCA.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
