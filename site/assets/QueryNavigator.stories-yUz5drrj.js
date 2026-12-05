import{j as m}from"./iframe-DzJC_pz5.js";import{Q as p}from"./QueryNavigator-D6vE9GFk.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CthT17bQ.js";/* empty css                 */import"./overlay-anchored-ZJQnzIUs.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-DDZrYnvb.js";import"./useRender-Dz1yABgN.js";import"./useRenderElement-DI-VUEeH.js";import"./TooltipProvider-nycc2gke.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8AgFhvu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useAnimationFrame-BX10vh-K.js";import"./useOnMount-BSItqQ9r.js";import"./useTimeout-jQ2bNSMx.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./store-Bs9Xlo-v.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-cxVSMg3j.js";import"./useBaseUiId-gQu3TFJH.js";import"./safePolygon-CqChea4Q.js";import"./useFocus-Cxo9_t6u.js";import"./usePopupHandleStore-J8YKADGY.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./as-child-button-DkameqMW.js";import"./overlay-events-CqE5VsKh.js";/* empty css                            */import"./PopoverPopup-C2Pcj2PW.js";import"./useButton-HFbwFBBg.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useOpenInteractionType-CbrZB51i.js";import"./useValueChanged-CBcNcRqB.js";import"./inertValue-e_XlmhIm.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN5ohzPl.js";import"./PreviewCardPopup-CPQAhTtq.js";import"./use-group-length-D826URfB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-D-fHX1T1.js";import"./tooltip-DyeMwdHe.js";import"./useTranslation-JlW_diyy.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
