import{j as m}from"./iframe-BD2waNhn.js";import{Q as p}from"./QueryNavigator-pFrojxrL.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-CFGEQ8RG.js";/* empty css                 */import"./overlay-anchored-VUYOKXst.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-DXtHpjSk.js";import"./useRender-d2jbbT91.js";import"./useRenderElement--alhCZoI.js";import"./TooltipProvider-45sSzw6o.js";import"./ReactStore-Ct5ltOk5.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-3SJbOl0o.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useOnMount-iKa73IdU.js";import"./useTimeout-BD5VG56h.js";import"./useTransitionStatus-BaSC4M8s.js";import"./store-8KTvJWRm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./useBaseUiId-DTlDAW_s.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./usePopupHandleStore-C-t9O60c.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./as-child-button-D-I2Jm2X.js";import"./overlay-events-CX-2YK8d.js";/* empty css                            */import"./PopoverPopup-CLBj1bEr.js";import"./useButton-PN3D1Buh.js";import"./useTriggerFocusGuards-j_n4Dn9N.js";import"./useOpenInteractionType-Be2FyD-c.js";import"./useValueChanged-DRBKmUq5.js";import"./inertValue-D1df8QvR.js";import"./useTriggerSwitchTransition-Bg4dPCGG.js";import"./useAnchoredPopupScrollLock-DZj40iCy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-RkxAd-V9.js";import"./PreviewCardPopup-DMV7vGlA.js";import"./use-group-length-CipufP9c.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-l6jtwyOG.js";import"./tooltip-B2Y9-9sa.js";import"./useTranslation-BVTegaNH.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
