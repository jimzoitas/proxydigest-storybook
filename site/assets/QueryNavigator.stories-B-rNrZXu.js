import{j as m}from"./iframe-CNVk05ev.js";import{Q as p}from"./QueryNavigator-lpeAqxGW.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DzHrZ73l.js";/* empty css                 */import"./overlay-anchored-CPhJNKfa.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-CHJdZgBp.js";import"./useRender-xI2v_R8i.js";import"./useRenderElement-C3oiV3Lt.js";import"./TooltipProvider-D88fnPqN.js";import"./ReactStore-JaBLiq9S.js";import"./index-asGjuM_1.js";import"./index-BrbJGfxj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DCvkCt1e.js";import"./useIsoLayoutEffect-DncXQ2c0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CFjLpPjq.js";import"./with-selector-DUF-7SYK.js";import"./FloatingRootStore-DvfUgXI-.js";import"./useOpenChangeComplete-Dxh-pxEK.js";import"./useAnimationFrame-DYt4eGUt.js";import"./useOnMount-08PxQn4d.js";import"./useTimeout-BcjLjXEA.js";import"./useTransitionStatus-B-Br6Ix3.js";import"./store-DcJn2wu0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DCQrAozy.js";import"./useBaseUiId-BdZS57dr.js";import"./safePolygon-C1UqxPfU.js";import"./useFocus-DiHNwWBW.js";import"./usePopupHandleStore-BXMap63F.js";import"./FloatingPortalLite-DQ7YOJqW.js";import"./usePositioner-BowM8dF1.js";import"./DirectionContext-Chvrk3Jq.js";import"./as-child-button-D-7guWCH.js";import"./overlay-events-Cu6kMwSt.js";/* empty css                            */import"./PopoverPopup-BQUBGMKT.js";import"./useButton-RLglVp_8.js";import"./useTriggerFocusGuards-CK24rg0L.js";import"./useOpenInteractionType-XFdzyOwu.js";import"./useValueChanged-vg2kxIjn.js";import"./inertValue-BDqJrDqD.js";import"./useTriggerSwitchTransition-BexG1reV.js";import"./useAnchoredPopupScrollLock-BQsNgZjX.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C5eQSEuV.js";import"./PreviewCardPopup-D_b4FSr_.js";import"./use-group-length-DMnAGYAT.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-BMQmKkt7.js";import"./tooltip-DHf0csLk.js";import"./useTranslation-CnqmMGMS.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
