import{j as m}from"./iframe-BQpxr49o.js";import{Q as p}from"./QueryNavigator-8il0TKJ4.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-cnd8al4j.js";/* empty css                 */import"./overlay-anchored-SoBgcUtU.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-CtSD9xVU.js";import"./useRender-DaK0umcY.js";import"./useRenderElement-CR1FRuun.js";import"./TooltipProvider-dNzwWWEL.js";import"./ReactStore-pqVe6fJ4.js";import"./index-GPjCnkd9.js";import"./index-BUIe47ws.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cuv2eeAY.js";import"./useIsoLayoutEffect-DbnHXNhx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DwXbNdlV.js";import"./with-selector-ZcYRoM16.js";import"./FloatingRootStore-7GC8ioL4.js";import"./useOpenChangeComplete-BbNaFqvI.js";import"./useAnimationFrame-Bwn8G4cP.js";import"./useOnMount-BEHiY3pJ.js";import"./useTimeout-DOKH_fmL.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DMV_xxWb.js";import"./store-D7jAM58Q.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BZac4THa.js";import"./useBaseUiId-DtZt8nCm.js";import"./safePolygon-BJbU7VUA.js";import"./useFocus-B1-PGAh5.js";import"./usePopupHandleStore-B6npFnHp.js";import"./FloatingPortalLite-HSRcWfo0.js";import"./usePositioner-CTD_pN-c.js";import"./DirectionContext-C53xaM4t.js";import"./as-child-button-Q_zuwrSq.js";import"./overlay-events-BTUDw4SH.js";/* empty css                            */import"./PopoverPopup-Beros-av.js";import"./useButton-BrlNOgvD.js";import"./useTriggerFocusGuards-D8SVheUS.js";import"./useOpenInteractionType-DCTEEIi8.js";import"./useValueChanged-BkoXI2aI.js";import"./inertValue-Dtp3_eQD.js";import"./useTriggerSwitchTransition-C64HU9qf.js";import"./useAnchoredPopupScrollLock-DlkwL_EQ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Mr0kmOPe.js";import"./PreviewCardPopup-gmjJQsE_.js";import"./use-group-length-CEsSwCjs.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-BRmoqElf.js";import"./tooltip-DI_ONk_Y.js";import"./useTranslation-2aI_4D4F.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
