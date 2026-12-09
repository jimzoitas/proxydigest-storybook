import{j as m}from"./iframe-BUDaFdQ9.js";import{Q as p}from"./QueryNavigator-KN9KC4cs.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-B29oKUJl.js";/* empty css                 */import"./overlay-anchored-CwvDgLWT.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-CGyEd-P5.js";import"./useRender-CwM6MYf9.js";import"./useRenderElement-Cjfvgsqw.js";import"./TooltipProvider-D4JVa9kp.js";import"./ReactStore-C-kVFQO4.js";import"./index-BvkMOXB4.js";import"./index-D3vewdwn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BXnykhF_.js";import"./useIsoLayoutEffect-DcSnwA-s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPKFAday.js";import"./with-selector-DyP5kNBn.js";import"./FloatingRootStore-BYBzGxjs.js";import"./useOpenChangeComplete-RagWl_mZ.js";import"./useAnimationFrame-B7gpASwr.js";import"./useOnMount-Ce7taJXD.js";import"./useTimeout-BvA7dCdn.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-scHsS7mF.js";import"./store-CXvyP9Yz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DtFihlBQ.js";import"./useBaseUiId-BGg-IntV.js";import"./safePolygon-DJg6BQvo.js";import"./useFocus-DkymAfw3.js";import"./usePopupHandleStore-hfPTFmJt.js";import"./FloatingPortalLite-BoH-ft_-.js";import"./usePositioner-D7_Mcxsj.js";import"./DirectionContext-B3MjGDN7.js";import"./as-child-button-CK_zDycv.js";import"./overlay-events-CaGwGaKl.js";/* empty css                            */import"./PopoverPopup-VowD_vjg.js";import"./useButton-DVqP3gGh.js";import"./useTriggerFocusGuards-BHWIJxHs.js";import"./useOpenInteractionType-WH1NNcbU.js";import"./useValueChanged-BnT54ixY.js";import"./inertValue-BtABreOZ.js";import"./useTriggerSwitchTransition-Bcc9TCAI.js";import"./useAnchoredPopupScrollLock-ZY4-FU2c.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLj3OxlE.js";import"./PreviewCardPopup-Bvdhiva1.js";import"./use-group-length-Cv0swqMR.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-C2fQphel.js";import"./tooltip-C9nw5F6K.js";import"./useTranslation-DUERVs_D.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
