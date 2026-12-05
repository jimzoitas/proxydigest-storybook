import{j as m}from"./iframe-xI1j1b_o.js";import{Q as p}from"./QueryNavigator-Br1_K4Jf.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-BGUedE0-.js";/* empty css                 */import"./overlay-anchored-BtpiW7I6.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-D77Wndzu.js";import"./useRender-Cy_roN-4.js";import"./useRenderElement-CGWbO3nQ.js";import"./TooltipProvider-CJEiepcZ.js";import"./ReactStore-B0BLWKip.js";import"./index-DClYGCIA.js";import"./index-q7ieZRKB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bf5OmBST.js";import"./useIsoLayoutEffect--llidEPv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CKlxDZio.js";import"./with-selector-Cj9_bQIR.js";import"./FloatingRootStore-B1draC7u.js";import"./useOpenChangeComplete-GVXJCAxk.js";import"./useAnimationFrame-Dgu5lIiX.js";import"./useOnMount-CJnAtO0A.js";import"./useTimeout-CCt-75gP.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DCWLHRB3.js";import"./store-B7AVgYML.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DPDjY2EL.js";import"./useBaseUiId-DNZWnl3d.js";import"./safePolygon-D8GrujP_.js";import"./useFocus-Cwm70KZl.js";import"./usePopupHandleStore-D7MSgakH.js";import"./FloatingPortalLite-CuTl7IFO.js";import"./usePositioner-BCYZlM-V.js";import"./DirectionContext-CWXZ22ls.js";import"./as-child-button-B5utjE5g.js";import"./overlay-events-CyiZ2Vt-.js";/* empty css                            */import"./PopoverPopup-BZ9rJQri.js";import"./useButton-BR1NpAqu.js";import"./useTriggerFocusGuards-9cV1jxLb.js";import"./useOpenInteractionType-fw1fbTgQ.js";import"./useValueChanged-Dvob7QDw.js";import"./inertValue-yuipz2q_.js";import"./useTriggerSwitchTransition-Vlp59E0l.js";import"./useAnchoredPopupScrollLock-4skJWKR2.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BSztz7fr.js";import"./PreviewCardPopup-U8b3ITxq.js";import"./use-group-length-O4TXhUCS.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DTM2SBH9.js";import"./tooltip-RJJo1zkj.js";import"./useTranslation-1H2542FT.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
