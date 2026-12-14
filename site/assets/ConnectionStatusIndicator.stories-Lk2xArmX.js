import{j as a}from"./iframe-DPaEzrMo.js";import{C as c}from"./ConnectionStatusIndicator-Bv2FR5Jb.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DhAr898j.js";/* empty css                 */import"./overlay-anchored-DiIe--BW.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-CfHifDKF.js";import"./useRender-BKBvUHTq.js";import"./useRenderElement-CzBTMrVL.js";import"./TooltipProvider-D4_j30Zy.js";import"./ReactStore-oKRsxdVM.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D0OCKYtD.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./useOnMount-DD-hxsCY.js";import"./useTimeout-8HAifabT.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./store-C5vfKCrK.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bwbc20dV.js";import"./useBaseUiId-B_fGnev6.js";import"./safePolygon-CPaApdWu.js";import"./useFocus-UTj37vlb.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./FloatingPortalLite-D8_EBsrq.js";import"./usePositioner-DWWCUSqB.js";import"./DirectionContext-BKURTUlF.js";import"./as-child-button-CBGsZRqN.js";import"./overlay-events-Dl5uW7p6.js";/* empty css                            */import"./PopoverPopup-BjPUbyR0.js";import"./useButton-BcysyLJh.js";import"./useTriggerFocusGuards-kcY9JsI0.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./useValueChanged-D8Fa4_kB.js";import"./inertValue-BrA86y3Z.js";import"./useTriggerSwitchTransition-B9SHfNSf.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CZ0ConEe.js";import"./PreviewCardPopup-73Z3V_4l.js";import"./use-group-length-CKlCdi1s.js";import"./Typography-D30_bGIo.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
