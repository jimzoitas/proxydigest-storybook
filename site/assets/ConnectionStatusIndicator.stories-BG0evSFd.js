import{j as a}from"./iframe-cUeDJAr2.js";import{C as c}from"./ConnectionStatusIndicator-jzWqZkLQ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CUWAtxFz.js";/* empty css                 */import"./overlay-anchored-DPXtjqG5.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-Y70U-CMB.js";import"./useRender-CxL-d4V7.js";import"./useRenderElement-DNbPAAoI.js";import"./TooltipProvider-DtrANTTz.js";import"./ReactStore-dSll8RvR.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_gu3GQp.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./useTimeout-DexAlhkd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./store-C3GQbM0i.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B6OAFcUn.js";import"./useBaseUiId-DQRWrl4_.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./as-child-button-DBIgWdsV.js";import"./overlay-events-IBEdX7F4.js";/* empty css                            */import"./PopoverPopup-Bwudxwyb.js";import"./useButton-30pBve5G.js";import"./useTriggerFocusGuards-BNcXYlnn.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./useValueChanged-CH_4Av-C.js";import"./inertValue-Bx39I5HF.js";import"./useTriggerSwitchTransition-BNygYUuC.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bc7MKHk1.js";import"./PreviewCardPopup-DcUaY3xP.js";import"./use-group-length-DSjnfHPl.js";import"./Typography-CSs9E6qb.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
