import{j as a}from"./iframe-91xs5pTf.js";import{C as c}from"./ConnectionStatusIndicator-Bgd1wQE1.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-C7aN8XRl.js";/* empty css                 */import"./overlay-anchored-q4KKbWwY.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BRBHjsNr.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./TooltipProvider-BT-jS7iR.js";import"./ReactStore-CGTCMmKM.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DVCrse32.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./useAnimationFrame-C-ipZOnK.js";import"./useOnMount-DaPlvlcM.js";import"./useTimeout-puo15w67.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./store-DpAoKZLm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-vWV1JUUv.js";import"./useBaseUiId-CUEUsB7D.js";import"./safePolygon-VqSR2wcJ.js";import"./useFocus-DcWvuV7c.js";import"./usePopupHandleStore--nzGg9Ij.js";import"./FloatingPortalLite-CvKnilYI.js";import"./usePositioner-BcnjToqP.js";import"./DirectionContext-DQZY7wdQ.js";import"./as-child-button-CM_N30Pg.js";import"./overlay-events-DJwyi6aR.js";/* empty css                            */import"./PopoverPopup-BAJKdQRW.js";import"./useButton-6k004Mdy.js";import"./useTriggerFocusGuards-CQar0GI4.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./useValueChanged-AOuWlG3a.js";import"./inertValue-BJDctQdm.js";import"./useTriggerSwitchTransition-Do16HzKJ.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-C-wGb8d9.js";import"./PreviewCardPopup-D7ZinMSV.js";import"./use-group-length-DcxiQFmi.js";import"./Typography-Dm5WG-Cu.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
