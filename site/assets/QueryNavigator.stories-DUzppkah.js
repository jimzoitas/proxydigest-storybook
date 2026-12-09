import{j as m}from"./iframe-D4jK_Ide.js";import{Q as p}from"./QueryNavigator-C4IzUglt.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-u8mckvmL.js";/* empty css                 */import"./overlay-anchored-C45GbKdK.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-BHwuTsj_.js";import"./useRender-DNGnlcYD.js";import"./useRenderElement-CPECTe_W.js";import"./TooltipProvider-D8K78gWv.js";import"./ReactStore-DB_prrFS.js";import"./index-7RPOHy_v.js";import"./index-63yOePes.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rOH9-Obl.js";import"./useIsoLayoutEffect-B8L085V6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_Uk1iwP.js";import"./with-selector-Cung-fQC.js";import"./FloatingRootStore-CMu_zZnP.js";import"./useOpenChangeComplete-2j9f9kq9.js";import"./useAnimationFrame-Cp4fywOS.js";import"./useOnMount-PmVZDST3.js";import"./useTimeout-BeJPMpCg.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BCuDk_Hk.js";import"./store-CwGdtLsl.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Ahi_GGg2.js";import"./useBaseUiId-BTTUuaf-.js";import"./safePolygon-CEvCbsPG.js";import"./useFocus-BB4W12Wn.js";import"./usePopupHandleStore-enscazjF.js";import"./FloatingPortalLite-CjWN2fNV.js";import"./usePositioner-BL659ZPn.js";import"./DirectionContext-BiNc5iFf.js";import"./as-child-button-C6SsbCKM.js";import"./overlay-events-DZJLGts_.js";/* empty css                            */import"./PopoverPopup-piapUX-Y.js";import"./useButton-DDev0ud-.js";import"./useTriggerFocusGuards-GHibZetv.js";import"./useOpenInteractionType-CbqgLbiZ.js";import"./useValueChanged-B9aXT9YU.js";import"./inertValue-CHEhegMf.js";import"./useTriggerSwitchTransition-QhL6iKwI.js";import"./useAnchoredPopupScrollLock-FJf8dpzW.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D1XzV9c5.js";import"./PreviewCardPopup-wBcP5bQB.js";import"./use-group-length-DHckWCj0.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DmtEa66i.js";import"./tooltip-CsVd4cqs.js";import"./useTranslation-C9z_kKRN.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
