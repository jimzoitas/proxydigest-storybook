import{j as a}from"./iframe-CUHLA5n3.js";import{C as c}from"./ConnectionStatusIndicator-BDkG4ipp.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-WBLwBBF5.js";/* empty css                 */import"./overlay-anchored-CpJNjD6L.js";import"./numeric-defaults-BaDIK_fA.js";import"./slot-CCyN7NjP.js";import"./useRender-BqRDaO4H.js";import"./useRenderElement-BE7jofem.js";import"./TooltipProvider-DKVYU3eR.js";import"./ReactStore-C-0XVJ5A.js";import"./index-B-bGIMrX.js";import"./index-DPIPaQ4b.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CJH9feQU.js";import"./useIsoLayoutEffect-BO2ESdjM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-4VCqnoc_.js";import"./with-selector-CDjEsok9.js";import"./FloatingRootStore-CCYtIsYD.js";import"./useOpenChangeComplete-N5270bBx.js";import"./useAnimationFrame-BLcQDv82.js";import"./useOnMount-CY5FIaQ3.js";import"./useTimeout-DhqKD_6C.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Di8tVzIZ.js";import"./store-BeiOrnmn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BsIQv08l.js";import"./useBaseUiId-D5Z4rB7B.js";import"./safePolygon-8k7EsOXa.js";import"./useFocus-DPIb_trR.js";import"./usePopupHandleStore-B2ZbqY8z.js";import"./FloatingPortalLite-ug-csIqe.js";import"./usePositioner-B03p3FUt.js";import"./DirectionContext-CVS1QAYF.js";import"./as-child-button-Bor7Hx28.js";import"./overlay-events-CtzghA8O.js";/* empty css                            */import"./PopoverPopup-DOAPjQd4.js";import"./useButton-DXYqfqRo.js";import"./useTriggerFocusGuards-Dk1Geq9E.js";import"./useOpenInteractionType-CESq9FT8.js";import"./useValueChanged-qc7OSVBb.js";import"./inertValue-Capxxs-P.js";import"./useTriggerSwitchTransition-B5d-8pz5.js";import"./useAnchoredPopupScrollLock-UZ2OBV_7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-F_2dbiZ6.js";import"./PreviewCardPopup-DQz3VBPA.js";import"./use-group-length-BTTaWZdx.js";import"./Typography-akxoEqvz.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByText("Unstable Connection")).toBeVisible();
  }
}`,...e.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    health: "stable"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).queryByText("Connected")).not.toBeInTheDocument();
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    health: "disconnected"
  }
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    health: "offline"
  }
}`,...r.parameters?.docs?.source}}};const yt=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,yt as __namedExportsOrder,ut as default};
