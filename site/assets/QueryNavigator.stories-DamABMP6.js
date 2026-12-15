import{j as m}from"./iframe-CABWBNJJ.js";import{Q as p}from"./QueryNavigator-B2h7Gvc1.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-pzz2YxNM.js";/* empty css                 */import"./overlay-anchored-EosJ39G6.js";import"./numeric-defaults-BeRM348_.js";import"./slot-B2ruP9xr.js";import"./useRender-DJrrL-5Q.js";import"./useRenderElement-B4OUdIAd.js";import"./TooltipProvider-azsvAueC.js";import"./ReactStore-ayxdL-Ve.js";import"./index-KTtcrzNB.js";import"./index-BnU8ud0Z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-2RxhZprM.js";import"./useIsoLayoutEffect-dXb7s1qA.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-TMGfJJei.js";import"./with-selector-C5gg8U4X.js";import"./FloatingRootStore-CCFuTK-2.js";import"./useOpenChangeComplete-Bnkl3SnV.js";import"./useAnimationFrame-D3a1iALx.js";import"./useOnMount-BKDzpr95.js";import"./useTimeout-ConwCPK_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-ptGkVPVl.js";import"./store-B37ooUgI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Cu0fAGb3.js";import"./useBaseUiId-CL3npbao.js";import"./safePolygon-Bql6VONy.js";import"./useFocus-DezC0KW5.js";import"./usePopupHandleStore-BDBRqwV5.js";import"./FloatingPortalLite-C4OzAQoG.js";import"./usePositioner-DbmJSybA.js";import"./DirectionContext-BGE9Fqoj.js";import"./as-child-button-BNuOYrUJ.js";import"./overlay-events-BA1i3sO6.js";/* empty css                            */import"./PopoverPopup-Ca_bpIpy.js";import"./useButton-Cb1o8_Us.js";import"./useTriggerFocusGuards-Bsup6K4y.js";import"./useOpenInteractionType-Dli4jmBN.js";import"./useValueChanged-cvcAyhTZ.js";import"./inertValue-BMJ9cE67.js";import"./useTriggerSwitchTransition-J7ddkVaA.js";import"./useAnchoredPopupScrollLock-Nl86_n2g.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BCePEJgz.js";import"./PreviewCardPopup-DTdCbkwW.js";import"./use-group-length-B94Y-UJ8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-B8m1368R.js";import"./tooltip-DTJ5Wh-k.js";import"./useTranslation-C9Jk6SVR.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
