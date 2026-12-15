import{j as m}from"./iframe-EhZ2EXND.js";import{Q as p}from"./QueryNavigator-B7mgIgDx.js";import"./preload-helper-PPVm8Dsz.js";import"./hover-card-C5l7cosU.js";/* empty css                 */import"./overlay-anchored-Bl3Yh8mX.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-C6BIhPQ8.js";import"./useRender-Cbky6-8l.js";import"./useRenderElement-C2ZhU_H_.js";import"./TooltipProvider-Ba5BdzhN.js";import"./ReactStore-BuSrID_r.js";import"./index-O8OuFb0B.js";import"./index-D-Wgo6up.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-d16WPuxj.js";import"./useIsoLayoutEffect-D2stK-Tz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D7Kdv4yB.js";import"./with-selector-CmkYO6pU.js";import"./FloatingRootStore-DnMDPQp2.js";import"./useOpenChangeComplete-DaYkeSFx.js";import"./useAnimationFrame-eh4myq2r.js";import"./useOnMount-DXWZEn5k.js";import"./useTimeout-DtXaRXCc.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BqHFLrUV.js";import"./store-9LquNHEg.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DOE9wSPE.js";import"./useBaseUiId-DOk-gDSu.js";import"./safePolygon-CAjSLD8X.js";import"./useFocus-CPF4HUeF.js";import"./usePopupHandleStore-MHNftCxu.js";import"./FloatingPortalLite-Dc9zwNOI.js";import"./usePositioner-DNgDPqw6.js";import"./DirectionContext-DuKD887B.js";import"./as-child-button-hwne__H2.js";import"./overlay-events-BirQuKFd.js";/* empty css                            */import"./PopoverPopup-6gs_ueDk.js";import"./useButton-Byj8YCa6.js";import"./useTriggerFocusGuards-C5KvvuOD.js";import"./useOpenInteractionType-B810tntv.js";import"./useValueChanged-CfK0CWse.js";import"./inertValue-jxTtwpYZ.js";import"./useTriggerSwitchTransition-Cx_ghXrh.js";import"./useAnchoredPopupScrollLock-CmVoEnv1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CD_qaQOa.js";import"./PreviewCardPopup-ELSK_byG.js";import"./use-group-length-CDuq0dd6.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./Typography-BBraJxQW.js";import"./tooltip-DG1bx2Et.js";import"./useTranslation-Ma9IPgW6.js";const i=[{key:"q-0",text:"Generate a Tomato Soup recipe"},{key:"q-1",text:"How do we enhance umami perception"},{key:"q-2",text:"What formulation and processing strategies are available for sodium reduction"},{key:"q-3",text:"Swap the cream for a plant-based alternative"},{key:"q-4",text:"Summarize the allergen profile of the current formula"}],n=Array.from({length:30},(a,s)=>({key:`q-${s}`,text:`Query ${s+1}: a deliberately long question about formulation strategies, ingredient interactions, regulatory constraints and sensory trade-offs that will definitely overflow a single line`})),Se={title:"Product examples/AiAssistant/QueryNavigator",id:"aiassistant-querynavigator",component:p,parameters:{layout:"fullscreen"},tags:["autodocs"],decorators:[a=>m.jsx("div",{className:"pf-story-ai-assistant-query-navigator-viewport",children:m.jsx(a,{})})]},e={args:{items:i,onSelect:()=>{}}},r={args:{items:i.slice(0,2),onSelect:()=>{}}},t={args:{items:n,onSelect:()=>{}}},o={args:{items:i,onSelect:()=>{},defaultOpen:!0}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
