import{j as m}from"./iframe-DSBlVsdd.js";import{Q as p}from"./QueryNavigator-BoJYt24f.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-BVmGxlnj.js";/* empty css                 */import"./overlay-anchored-C_UY-1Hl.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-CSoCbq4f.js";import"./useRender-C8VoL5ca.js";import"./useRenderElement-DaemTGC-.js";import"./TooltipProvider-DcTCq-rv.js";import"./ReactStore-VDJFEDQB.js";import"./index-C9dlOU84.js";import"./index-CMJYfz5U.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-PRaFrkBu.js";import"./useIsoLayoutEffect-N2O5Q6ma.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-u83oS6O1.js";import"./with-selector-2q6xPoVw.js";import"./FloatingRootStore-R3R9gDoI.js";import"./useOpenChangeComplete-BlXnXrUA.js";import"./useAnimationFrame-DgPJ8S80.js";import"./useOnMount-DjVxe8j-.js";import"./useTimeout-EDNHkg4E.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-oMmTXyce.js";import"./store-BGKfuUqf.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CiaYxANv.js";import"./useBaseUiId-BKOXeksE.js";import"./safePolygon-CV7GmAWG.js";import"./useFocus-D92HrWSp.js";import"./usePopupHandleStore-BZTuKvIe.js";import"./FloatingPortalLite-Dac1osWJ.js";import"./usePositioner-C2LXMNxA.js";import"./DirectionContext-FvMcCCQW.js";import"./as-child-button-DQwySOkT.js";import"./overlay-events-CK_NH17w.js";/* empty css                            */import"./PopoverPopup-3012KAaT.js";import"./useButton-bywwXgLg.js";import"./useTriggerFocusGuards-Tl0oAaDS.js";import"./useOpenInteractionType-Cei9atMq.js";import"./useValueChanged-C1bOaABk.js";import"./inertValue-CjnH6TKm.js";import"./useTriggerSwitchTransition-BkJfriRh.js";import"./useAnchoredPopupScrollLock-BEa0IJoy.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BFnezDBT.js";import"./PreviewCardPopup-B4kLpX8y.js";import"./use-group-length-BTFJDgwE.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-Dda2SH9S.js";import"./tooltip-C-rfUFbd.js";import"./useTranslation-Bo-dQeTM.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
