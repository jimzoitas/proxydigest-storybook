import{j as a}from"./iframe-i7J4H0i-.js";import{C as c}from"./ConnectionStatusIndicator-utdqGtc0.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-D1OZI5Ln.js";/* empty css                 */import"./overlay-anchored-CLYrSDOn.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-B-F0yDUH.js";import"./useRender-BwMPWdfR.js";import"./useRenderElement-C_4Sdob6.js";import"./TooltipProvider-BCi6pxql.js";import"./ReactStore-fjE7Ev60.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BTqOeHbu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./useTimeout-Cb6ELCpy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./store-DKmDz6oQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSx7kni9.js";import"./useBaseUiId-CB4Hn50s.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";import"./as-child-button-DKsGAs9f.js";import"./overlay-events-Ai0gMEKO.js";/* empty css                            */import"./PopoverPopup-Y7JZvwhh.js";import"./useButton-CcGZA7hR.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./useValueChanged-CcgPv7Q_.js";import"./inertValue-BtwVQ0Si.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./PreviewCardPopup-ZAWv24Iz.js";import"./use-group-length-D9chhXjX.js";import"./Typography-DawWPyie.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
