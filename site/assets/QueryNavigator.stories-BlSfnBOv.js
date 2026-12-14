import{j as m}from"./iframe-jve9Pu0q.js";import{Q as p}from"./QueryNavigator-Bk-smKSS.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-DoVsnZkJ.js";/* empty css                 */import"./overlay-anchored-Bszo6j9S.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BSc4bHms.js";import"./useRender-CDs6biXw.js";import"./useRenderElement-BHqAHJjv.js";import"./TooltipProvider-D6q1fI9o.js";import"./ReactStore-BCHqcUOL.js";import"./index-BYSaBFPD.js";import"./index-CyBWtUNN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Do_YNQBx.js";import"./useIsoLayoutEffect-BC9DXgka.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DisDdoHF.js";import"./with-selector-CLO-AeN0.js";import"./FloatingRootStore-CijrHbog.js";import"./useOpenChangeComplete-FENgqsuh.js";import"./useAnimationFrame-vrLphIRF.js";import"./useOnMount-BoXfpqZb.js";import"./useTimeout-Dhkz-kFp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CiOv9yrS.js";import"./store-Dty84b5r.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DAVg6rp-.js";import"./useBaseUiId-BJYiMLHG.js";import"./safePolygon-CQpRGe3N.js";import"./useFocus-BZ1_W_sC.js";import"./usePopupHandleStore-IapgAn3m.js";import"./FloatingPortalLite-Cjo-1t97.js";import"./usePositioner-CCNY3WPH.js";import"./DirectionContext-Dudq5Cuf.js";import"./as-child-button-CSmvNT-R.js";import"./overlay-events-GaC67qQs.js";/* empty css                            */import"./PopoverPopup-Dim7S2UJ.js";import"./useButton-CwYGBINW.js";import"./useTriggerFocusGuards-DqBwBvBz.js";import"./useOpenInteractionType-Dxw2WJ0V.js";import"./useValueChanged-Dc5u8lvz.js";import"./inertValue-CR8WLlFh.js";import"./useTriggerSwitchTransition-C1Z8yMk_.js";import"./useAnchoredPopupScrollLock-0Oj-tybl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-PmCTvg9Z.js";import"./PreviewCardPopup-bKYoXd0F.js";import"./use-group-length-DYSJ5k4B.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-CPPyUeP-.js";import"./tooltip-CQdl0IRI.js";import"./useTranslation-DVKForU0.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
