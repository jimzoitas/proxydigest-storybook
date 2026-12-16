import{j as m}from"./iframe-Cq0FzqGP.js";import{Q as p}from"./QueryNavigator-B0Cns3Yq.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-BJygwFAL.js";/* empty css                 */import"./overlay-anchored-B5HD0wYN.js";import"./numeric-defaults-Vreoz46H.js";import"./slot-BNyB-jIO.js";import"./useRender-yz0QPwAv.js";import"./useRenderElement-CPc6_VJv.js";import"./TooltipProvider-RqEpg4dk.js";import"./ReactStore-O1aeXhln.js";import"./index-DyMwBoYK.js";import"./index-8IVUTq3J.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts--n9IShq8.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-sTxiHb9N.js";import"./with-selector-C-CUhB3S.js";import"./FloatingRootStore-CQ_Pa8k2.js";import"./useOpenChangeComplete-7y5DLATX.js";import"./useAnimationFrame-B4vwVrUK.js";import"./useOnMount-DJ79A94A.js";import"./useTimeout-4ELH1jn1.js";import"./useTransitionStatus-ByQ7zztp.js";import"./store-CaH_fJBa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-hTvDnzf6.js";import"./useBaseUiId-PS4GeQJ1.js";import"./safePolygon-9Of2eB8S.js";import"./useFocus-BIqLJ8Jz.js";import"./usePopupHandleStore-CeGdPG9Y.js";import"./FloatingPortalLite-DycuOaRi.js";import"./usePositioner-DvVwYtcf.js";import"./DirectionContext-BrHa6tvj.js";import"./as-child-button-B1uafFfH.js";import"./overlay-events-BDWZBAbS.js";/* empty css                            */import"./PopoverPopup-BxT9gZG7.js";import"./useButton-BRGtowih.js";import"./useTriggerFocusGuards-UGjgiXo7.js";import"./useOpenInteractionType-DEVhWPCu.js";import"./useValueChanged-0OV5UAxp.js";import"./inertValue-CLjrn2Cg.js";import"./useTriggerSwitchTransition-Cn7-Uv4v.js";import"./useAnchoredPopupScrollLock-BaqyOZ-S.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BmfC3WDZ.js";import"./PreviewCardPopup-BtqkJ48M.js";import"./use-group-length-Be3Tzbb9.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-TrdChg7F.js";import"./tooltip-B0uxSRw6.js";import"./useTranslation-CYn3fQ0u.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
