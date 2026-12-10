import{j as m}from"./iframe-CdpVN9wH.js";import{Q as p}from"./QueryNavigator-DU5MCus2.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-C2JyUe0B.js";/* empty css                 */import"./overlay-anchored-rfsaiIe4.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./useRenderElement-DBh3SJYf.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DttQ9hEZ.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTimeout-C1EDdKq2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSIW5xxb.js";import"./useBaseUiId-C5fFcxg3.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./as-child-button-wm3voJ7D.js";import"./overlay-events-Ku8BozZk.js";/* empty css                            */import"./PopoverPopup-CgrF81to.js";import"./useButton-Z0J-omoZ.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./useValueChanged-Cz6Ylfos.js";import"./inertValue-DnvTc3gj.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-cE8A4gBk.js";import"./tooltip-DfIGnCyU.js";import"./useTranslation-DcHzkT0v.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
