import{j as m}from"./iframe-K1R4CZVx.js";import{Q as p}from"./QueryNavigator-BbD1mfqP.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-H5u0tJk-.js";/* empty css                 */import"./overlay-anchored-Rfux7jdZ.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-JIvDKbzA.js";import"./useRender-D6xiNMxE.js";import"./useRenderElement-BopUc8DD.js";import"./TooltipProvider-BkWTmBDB.js";import"./ReactStore-s7IYDL4T.js";import"./index-CT-DsFpN.js";import"./index-BoTPHO1j.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D8LWbB_E.js";import"./useIsoLayoutEffect-Ui0tavza.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B1o38HnF.js";import"./with-selector-DoKHu1VW.js";import"./FloatingRootStore-BO5FXFvi.js";import"./useOpenChangeComplete-C4KXyQrK.js";import"./useAnimationFrame-D2IQmd1c.js";import"./useOnMount-BUqiGc4H.js";import"./useTimeout-BP4C7i29.js";import"./useTransitionStatus-DRYyZ2Ur.js";import"./store-DmcBanQr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Dxr83XH1.js";import"./useBaseUiId-D75qQ82V.js";import"./safePolygon-BskZebMG.js";import"./useFocus-kfjoOp4B.js";import"./usePopupHandleStore-BwcIJwNQ.js";import"./FloatingPortalLite-CnjvBG62.js";import"./usePositioner-CzVWhKvX.js";import"./DirectionContext-DqzhWl7E.js";import"./as-child-button-NJQ5qqy2.js";import"./overlay-events-DFs8v9tP.js";/* empty css                            */import"./PopoverPopup-BdwOkUbG.js";import"./useButton-BPGCWeRx.js";import"./useTriggerFocusGuards-D3iYFLqb.js";import"./useOpenInteractionType-B0GAi7Zl.js";import"./useValueChanged-BcrdzY64.js";import"./inertValue-3rF6Ztgn.js";import"./useTriggerSwitchTransition-Q_8cg3Lr.js";import"./useAnchoredPopupScrollLock-Dy5AfkCK.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CTI7WWQ1.js";import"./PreviewCardPopup-dinPpaHl.js";import"./use-group-length-6QHbYk1r.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-C3cS7yWr.js";import"./tooltip-lfFEhDCz.js";import"./useTranslation-C7A0Txgo.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),fe={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
