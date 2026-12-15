import{j as m}from"./iframe-BEV99J4v.js";import{Q as p}from"./QueryNavigator-OCD8kqxQ.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-Di5YrWr3.js";/* empty css                 */import"./overlay-anchored-BLdrE9oc.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-BusFMuyG.js";import"./useRender-DFqHCebk.js";import"./useRenderElement-Be_yXVG8.js";import"./TooltipProvider-Dte2vWLA.js";import"./ReactStore-DUyLkQic.js";import"./index-hjlM5taA.js";import"./index-DBGqb66k.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Ce9NYsGn.js";import"./useIsoLayoutEffect-BWe8hBau.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DHm0A_DX.js";import"./with-selector-BzCzTQfG.js";import"./FloatingRootStore-I3Lwb8Oo.js";import"./useOpenChangeComplete-Dlou8MnR.js";import"./useAnimationFrame-oxo6o4pR.js";import"./useOnMount-C2YY0QZ-.js";import"./useTimeout-D2ONoCO9.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DOmbJiKg.js";import"./store-C7MASxrH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DL8V_dig.js";import"./useBaseUiId-DyqorJSx.js";import"./safePolygon-nTAshRTs.js";import"./useFocus-D_wZtVeV.js";import"./usePopupHandleStore-DN2EFmyo.js";import"./FloatingPortalLite-479GUHgq.js";import"./usePositioner-DoUw1g4z.js";import"./DirectionContext-CHnL6KHd.js";import"./as-child-button-D-1JhpNq.js";import"./overlay-events-DcuqQY3y.js";/* empty css                            */import"./PopoverPopup-C0VQLwqE.js";import"./useButton-D1fECkXq.js";import"./useTriggerFocusGuards-CpvDoxa5.js";import"./useOpenInteractionType-srZaoaO_.js";import"./useValueChanged-oxRkNTMh.js";import"./inertValue-OsdDr5n9.js";import"./useTriggerSwitchTransition-DXdyrfGg.js";import"./useAnchoredPopupScrollLock-BhEK8slF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CiUPw3Ca.js";import"./PreviewCardPopup-iYx3HY0p.js";import"./use-group-length-B6uudMDc.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-zVAnCiZ4.js";import"./tooltip-BVfGs37b.js";import"./useTranslation-BwECnAUZ.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
