import{j as m}from"./iframe-DSnPVfSx.js";import{Q as p}from"./QueryNavigator-BTerrJPZ.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DDM9OY6x.js";/* empty css                 */import"./overlay-anchored-DDW_EZlw.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-CDylHYNQ.js";import"./useRender-C38QX5WF.js";import"./useRenderElement-CfUyKnMf.js";import"./TooltipProvider-0uCf0f8Z.js";import"./ReactStore-CK69uc7a.js";import"./index-BnewqLZZ.js";import"./index-C4LTS2Oy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C6ZAbonZ.js";import"./useIsoLayoutEffect-B1J1KsVg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-W6EpYtBJ.js";import"./with-selector-CuRSG7jS.js";import"./FloatingRootStore-Diftpc_2.js";import"./useOpenChangeComplete-CUdeVdYZ.js";import"./useAnimationFrame-B8sCKFDK.js";import"./useOnMount-BD1KVWtN.js";import"./useTimeout-jwrGuEg9.js";import"./useTransitionStatus-B7dI_SmZ.js";import"./store-v-o4khLo.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DxTJ0yI-.js";import"./useBaseUiId-Cune00ej.js";import"./safePolygon-DsxamGWP.js";import"./useFocus-Cis9T_9A.js";import"./usePopupHandleStore-D0RyTGR5.js";import"./FloatingPortalLite-DNrvvzxs.js";import"./usePositioner-De1NcAfQ.js";import"./DirectionContext-DAt24B8w.js";import"./as-child-button-ZxHp7gXX.js";import"./overlay-events-BsVa1X2w.js";/* empty css                            */import"./PopoverPopup-Bh9WjanZ.js";import"./useButton-4l6fYCz0.js";import"./useTriggerFocusGuards-CyYg4WDe.js";import"./useOpenInteractionType-C89dP72C.js";import"./useValueChanged-TKkqpPbq.js";import"./inertValue-B4CLku-J.js";import"./useTriggerSwitchTransition-CUCq0Lfa.js";import"./useAnchoredPopupScrollLock-Cx7tKkS1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-B-DkIgGT.js";import"./PreviewCardPopup-0_ctm_X8.js";import"./use-group-length-LTqU8FVs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-68rpY_lB.js";import"./tooltip-ewzwCHQV.js";import"./useTranslation-Cmr88MYt.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
