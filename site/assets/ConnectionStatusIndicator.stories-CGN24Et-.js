import{j as a}from"./iframe-DmT36txJ.js";import{C as c}from"./ConnectionStatusIndicator-DRuZu33w.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CQiXuyZG.js";/* empty css                 */import"./overlay-anchored-C3WPpt3R.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CxzD90YJ.js";import"./useRender-DWoQ0tpy.js";import"./useRenderElement-BGiW4-44.js";import"./TooltipProvider-CYTMbzg5.js";import"./ReactStore-CPCBxJd-.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CGY_89vY.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./useTimeout-CXWTuvPf.js";import"./useTransitionStatus-Iuyue52Q.js";import"./store-Do1g5fNY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bok1gy6o.js";import"./useBaseUiId-324eSIC4.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";import"./as-child-button-BhqWm59-.js";import"./overlay-events-BlIHYsv5.js";/* empty css                            */import"./PopoverPopup-B1VJ9fW_.js";import"./useButton-OYxZZYKg.js";import"./useTriggerFocusGuards-ChCpw7Nj.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./useValueChanged-BN4fhzSF.js";import"./inertValue-Cr0cyC5x.js";import"./useTriggerSwitchTransition-B755CPyM.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-9eBfkB_I.js";import"./PreviewCardPopup-CY6B1oHB.js";import"./use-group-length-BvF1tuUh.js";import"./Typography-SuB0JZWC.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...r.parameters?.docs?.source}}};const ut=["Playground","Stable","Disconnected","Offline"];export{n as Disconnected,r as Offline,e as Playground,o as Stable,ut as __namedExportsOrder,ht as default};
