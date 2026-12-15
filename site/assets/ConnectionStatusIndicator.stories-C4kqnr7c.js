import{j as a}from"./iframe-fGB-zvpx.js";import{C as c}from"./ConnectionStatusIndicator-Dh-lBAz8.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CGHrK0ce.js";/* empty css                 */import"./overlay-anchored-DhzWt9uS.js";import"./numeric-defaults-C8oNDY07.js";import"./slot-CHJTvB54.js";import"./useRender-BnkXIJki.js";import"./useRenderElement-CdGnls0R.js";import"./TooltipProvider-Bno8PfHx.js";import"./ReactStore-BHgUDUxV.js";import"./index-b50tLOK9.js";import"./index-ISsngAd-.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CmOINPiW.js";import"./useIsoLayoutEffect-7FqOw3na.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BAi_nTiy.js";import"./with-selector-Cxyy9U-a.js";import"./FloatingRootStore-ByuUm0qB.js";import"./useOpenChangeComplete-DRcXiP2t.js";import"./useAnimationFrame-qfMpzzIi.js";import"./useOnMount-DOGDA9mL.js";import"./useTimeout-DiKvOeoz.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D2HGVIf0.js";import"./store-DyQPcUcX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CcVC5gYQ.js";import"./useBaseUiId-DO3Ko0t0.js";import"./safePolygon-DjsTR0Er.js";import"./useFocus-Bkq_s6j5.js";import"./usePopupHandleStore-5tlFx43W.js";import"./FloatingPortalLite-teBaMVlI.js";import"./usePositioner-D0---_eA.js";import"./DirectionContext-AQHfue0C.js";import"./as-child-button-CHiwiQke.js";import"./overlay-events-CfEv_0a6.js";/* empty css                            */import"./PopoverPopup-Dfgniih9.js";import"./useButton-BvMrkGKj.js";import"./useTriggerFocusGuards-ldflM93s.js";import"./useOpenInteractionType-Dz3azjmE.js";import"./useValueChanged-BkQpcsRk.js";import"./inertValue-cFTePzoF.js";import"./useTriggerSwitchTransition-Cok1XpS2.js";import"./useAnchoredPopupScrollLock-VY8vASk1.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-ZWHe_QFf.js";import"./PreviewCardPopup-BqMKVkuQ.js";import"./use-group-length-C8UvTkxS.js";import"./Typography-DeVDba_8.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
