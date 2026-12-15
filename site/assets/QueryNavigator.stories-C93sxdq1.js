import{j as m}from"./iframe-Cld12ChX.js";import{Q as p}from"./QueryNavigator-CYI4JySA.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-BZ--rfb9.js";/* empty css                 */import"./overlay-anchored-92VTekWl.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-Cqg-IdmC.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";import"./TooltipProvider-sRBsvznR.js";import"./ReactStore-FdTYNa1-.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-0aWmHeVY.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./useAnimationFrame-B8bjdPx4.js";import"./useOnMount-C008nIH9.js";import"./useTimeout-Bh7zSkQk.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./store-DcQ0zbxC.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEt09udl.js";import"./useBaseUiId-DduRU168.js";import"./safePolygon-BR2RNxO8.js";import"./useFocus-D0_fBjL2.js";import"./usePopupHandleStore-DIgwCRXp.js";import"./FloatingPortalLite-DvhTN7d6.js";import"./usePositioner-DH2etGhW.js";import"./DirectionContext-SVD5npQi.js";import"./as-child-button-DBdZBv-u.js";import"./overlay-events-BLLZIMQ0.js";/* empty css                            */import"./PopoverPopup-Bmf_6syI.js";import"./useButton-VEsODvxV.js";import"./useTriggerFocusGuards-CbNBaHob.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./useValueChanged-C8B-Glfo.js";import"./inertValue-DRFX7EUF.js";import"./useTriggerSwitchTransition-CBjluOkb.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrTcDCIP.js";import"./PreviewCardPopup-DZg1_tc2.js";import"./use-group-length-BNgrw7aQ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DSJGEKjJ.js";import"./tooltip-DDvqROqW.js";import"./useTranslation-D25ZWRB_.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
