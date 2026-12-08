import{j as a}from"./iframe-YRJxU8gE.js";import{C as c}from"./ConnectionStatusIndicator-Bvm8uXlj.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-B8II2BD_.js";/* empty css                 */import"./overlay-anchored-DnXB_V4b.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-DtmaXrlL.js";import"./useRender-ikfuXbbN.js";import"./useRenderElement-8x492T6t.js";import"./TooltipProvider-DKEq80UU.js";import"./ReactStore-CiILFgse.js";import"./index-Bh0OBY3s.js";import"./index-BFMQHWxK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BGAujQ2W.js";import"./useIsoLayoutEffect-3X58sVaN.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-isb9BvqI.js";import"./with-selector-1DJS1frk.js";import"./FloatingRootStore-DoaIuyfV.js";import"./useOpenChangeComplete-DnKfY1Fm.js";import"./useAnimationFrame-DKCi3T6l.js";import"./useOnMount-BA8t-rR3.js";import"./useTimeout-Ch4rWnmE.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BeSikODy.js";import"./store-D8DgEj8z.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DXpVHNFz.js";import"./useBaseUiId-CGamgoMf.js";import"./safePolygon-nbKLEQug.js";import"./useFocus-5y4jY71O.js";import"./usePopupHandleStore-7EvS5vHM.js";import"./FloatingPortalLite-Y8_m7b6z.js";import"./usePositioner-BDd1D-8V.js";import"./DirectionContext-C4nlndpE.js";import"./as-child-button-BR2_nTZ4.js";import"./overlay-events-CtWjuC1Y.js";/* empty css                            */import"./PopoverPopup-mBmEPs_t.js";import"./useButton-C63-WLYP.js";import"./useTriggerFocusGuards-C3eOzYM4.js";import"./useOpenInteractionType-Cs0zO_43.js";import"./useValueChanged-D7W9NKSl.js";import"./inertValue-DaQszY9P.js";import"./useTriggerSwitchTransition-mJjOrkWM.js";import"./useAnchoredPopupScrollLock-DVoiAo9Y.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BNz_zaBE.js";import"./PreviewCardPopup-BymAwNdj.js";import"./use-group-length-Bi9jPKdC.js";import"./Typography-Dht5svbY.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
