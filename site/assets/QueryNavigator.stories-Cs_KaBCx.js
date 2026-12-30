import{j as m}from"./iframe-C9X2rscR.js";import{Q as p}from"./QueryNavigator-vRLaNdC0.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DuT9zlnK.js";/* empty css                 */import"./overlay-anchored-D6iicc4R.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-hnDq8bSo.js";import"./useRender-CT2J83i_.js";import"./useRenderElement-BF1zfwAb.js";import"./TooltipProvider-DBVuqlRE.js";import"./ReactStore-Ds1B4rqE.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DMWqSN9D.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./useAnimationFrame-ByqeIwlU.js";import"./useOnMount-BiU4gdj1.js";import"./useTimeout-DYneosaP.js";import"./useTransitionStatus-DSUSpoRc.js";import"./store-DrBbQ5oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BBHwHjBc.js";import"./useBaseUiId-CaaBanrM.js";import"./safePolygon-ByWRx4ub.js";import"./useFocus-EIH8P9xA.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./FloatingPortalLite-CJszSQCF.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";import"./as-child-button-Blv1_hnW.js";import"./overlay-events-WM2pYjXF.js";/* empty css                            */import"./PopoverPopup-zNh1yKgh.js";import"./useButton-B4Ehj8gX.js";import"./useTriggerFocusGuards-Dq20G9l7.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./useValueChanged-By-tcXQY.js";import"./inertValue-CFa0BrIc.js";import"./useTriggerSwitchTransition-BtrriDPy.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CdxidW3-.js";import"./PreviewCardPopup-CARGrIJn.js";import"./use-group-length-t4skpaEG.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CIoHSal7.js";import"./tooltip-691rvJlC.js";import"./useTranslation-CPzIp2EM.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
