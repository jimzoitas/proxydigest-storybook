import{j as m}from"./iframe-BIKLhLkC.js";import{Q as p}from"./QueryNavigator-D6oHCMTP.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-UksiP1Tl.js";/* empty css                 */import"./overlay-anchored-D5yGCb-2.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-Cw7VoqPV.js";import"./useRender-CWfdabCu.js";import"./useRenderElement-C1kOFS18.js";import"./TooltipProvider-CY9zY-KE.js";import"./ReactStore-IUB8O15H.js";import"./index-CT5b0-Ri.js";import"./index-B8ZFGp2S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BcPm8xmH.js";import"./useIsoLayoutEffect-BfyPM4y3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-B2PCJDKa.js";import"./with-selector-C0KYnM2t.js";import"./FloatingRootStore-CvIZ-gfy.js";import"./useOpenChangeComplete-BejOLEzM.js";import"./useAnimationFrame-DdPX3ZqQ.js";import"./useOnMount-BALEuz1S.js";import"./useTimeout-CHLtYGZs.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BpXTImwA.js";import"./store-DA6fZdSz.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DFXJoZxu.js";import"./useBaseUiId-Br3FVq_U.js";import"./safePolygon-BXsRffqD.js";import"./useFocus-BNBJxfkN.js";import"./usePopupHandleStore-DArjwTJP.js";import"./FloatingPortalLite-yuMvztpk.js";import"./usePositioner-BycYYJDR.js";import"./DirectionContext-CNw9OywM.js";import"./as-child-button-2G3tw0gc.js";import"./overlay-events-B2xyk0Vh.js";/* empty css                            */import"./PopoverPopup-Binv6-er.js";import"./useButton-DPGyGbSf.js";import"./useTriggerFocusGuards-CxYcp0La.js";import"./useOpenInteractionType-BEm4ez0M.js";import"./useValueChanged-BQy7zv2O.js";import"./inertValue-ByrvH5NY.js";import"./useTriggerSwitchTransition-Bou4P0lq.js";import"./useAnchoredPopupScrollLock-CamAq709.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BLtykEl2.js";import"./PreviewCardPopup-CYTdwqBE.js";import"./use-group-length-BC2xXIqb.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-Jvwm0lnT.js";import"./tooltip-CPaFKBJc.js";import"./useTranslation-DBwEYLZU.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
