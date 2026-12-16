import{j as m}from"./iframe-C0bvcu5-.js";import{Q as p}from"./QueryNavigator-Bx0CeFs5.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CHa93-wE.js";/* empty css                 */import"./overlay-anchored-DrHnP5pe.js";import"./numeric-defaults-wITmVIrV.js";import"./slot-BkrYB7KU.js";import"./useRender-CUmWKEfo.js";import"./useRenderElement-C2gk2x9g.js";import"./TooltipProvider-Bqj1OQSz.js";import"./ReactStore-CKKiWn-K.js";import"./index-BsYJxw-U.js";import"./index-DA-P1CVm.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-2VbyoRbP.js";import"./with-selector-BGN-894B.js";import"./FloatingRootStore-0_wDsPUn.js";import"./useOpenChangeComplete-Dcs8PMF0.js";import"./useAnimationFrame-bVAcItaH.js";import"./useOnMount-DELtq7Qa.js";import"./useTimeout-CBUbJ5Vp.js";import"./useTransitionStatus-oLds7LT1.js";import"./store-BuwtRqYM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CsMKhEen.js";import"./useBaseUiId-CMEm2ptJ.js";import"./safePolygon-73KSv2aG.js";import"./useFocus-B34mLBJu.js";import"./usePopupHandleStore-BqUf0EJs.js";import"./FloatingPortalLite-BkQ6CMnB.js";import"./usePositioner-Dqz-Kduu.js";import"./DirectionContext-cKO4YBU6.js";import"./as-child-button-r1ewFOpt.js";import"./overlay-events-DMtksgIi.js";/* empty css                            */import"./PopoverPopup-D2AL_IPI.js";import"./useButton-DLSAiVHl.js";import"./useTriggerFocusGuards-CXeIj73Y.js";import"./useOpenInteractionType-e1f8aXsf.js";import"./useValueChanged-KnxDNrtE.js";import"./inertValue-BShNnttv.js";import"./useTriggerSwitchTransition-CSUh0uAH.js";import"./useAnchoredPopupScrollLock-DzGioaOr.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dt210IFC.js";import"./PreviewCardPopup-D3LiVj2B.js";import"./use-group-length-z0EL9b0t.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-B4I64p-N.js";import"./tooltip-BqqMB7Ch.js";import"./useTranslation-BnhhVv9e.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
