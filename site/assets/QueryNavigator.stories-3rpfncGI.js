import{j as m}from"./iframe-BuBpzDvS.js";import{Q as p}from"./QueryNavigator-Bk3gbUug.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CDNqI7Wh.js";/* empty css                 */import"./overlay-anchored-Cc5PLj-n.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-DSTO960Y.js";import"./useRender-Q6eYJPtB.js";import"./useRenderElement-C2WvAVnQ.js";import"./TooltipProvider-BSI4x0Q3.js";import"./ReactStore-N_lIcZ-s.js";import"./index-D0K21GVz.js";import"./index-CTfe6G0m.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D_7mQDEo.js";import"./useIsoLayoutEffect-DXPn9dMp.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Chd-2thY.js";import"./with-selector-BR3WmcgA.js";import"./FloatingRootStore-C9FBYVkv.js";import"./useOpenChangeComplete-FDHkp7QX.js";import"./useAnimationFrame-LQxPm92K.js";import"./useOnMount-DKZVvW9H.js";import"./useTimeout-AcloYaQt.js";import"./useTransitionStatus-KCRSJOyL.js";import"./store-DVP3lozj.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D_JVqE7y.js";import"./useBaseUiId-Dimhuu4E.js";import"./safePolygon-n2u5Js8_.js";import"./useFocus-CFEu7HIJ.js";import"./usePopupHandleStore-C4Kdi5-w.js";import"./FloatingPortalLite-DPinHuTs.js";import"./usePositioner-CM3p_3WY.js";import"./DirectionContext-DU6JF2QK.js";import"./as-child-button-DddG5qq9.js";import"./overlay-events-DTFhvKZO.js";/* empty css                            */import"./PopoverPopup-CApspqaZ.js";import"./useButton-u-_sfZP0.js";import"./useTriggerFocusGuards-CHNcGK8P.js";import"./useOpenInteractionType-Ca1nZG78.js";import"./useValueChanged-BbuOe7Cs.js";import"./inertValue-BC3MRRHz.js";import"./useTriggerSwitchTransition-Dp4upla0.js";import"./useAnchoredPopupScrollLock-CRvlrWsS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DPERS-JZ.js";import"./PreviewCardPopup-CV2Dt-Cf.js";import"./use-group-length-Bd_xxf5e.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-DjW-qTMN.js";import"./tooltip-BvzMNTW_.js";import"./useTranslation-SsWX9DAo.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
