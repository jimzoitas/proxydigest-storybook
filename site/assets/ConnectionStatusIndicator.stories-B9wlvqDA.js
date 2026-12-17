import{j as a}from"./iframe-Tsz3BOw7.js";import{C as c}from"./ConnectionStatusIndicator-NCWiedVC.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-Di0DLECR.js";/* empty css                 */import"./overlay-anchored-Dos-xnAC.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-obfhoaMW.js";import"./useRender-C8TUQO-L.js";import"./useRenderElement-BbCd1vm-.js";import"./TooltipProvider-CzF3iW_r.js";import"./ReactStore-BOty-snv.js";import"./index-C0CxQZbJ.js";import"./index-pHsHdOw1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BfeavavP.js";import"./useIsoLayoutEffect-B_YpnRto.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgWQ7rGG.js";import"./with-selector-BFo4V6xr.js";import"./FloatingRootStore-6nKvB2g1.js";import"./useOpenChangeComplete-DOdduOGy.js";import"./useAnimationFrame-DOdk_pzn.js";import"./useOnMount-CIIQdyk_.js";import"./useTimeout-_J6mcVv4.js";import"./useTransitionStatus-GdEYdZ1o.js";import"./store-sIn0nS2x.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CndMdOGW.js";import"./useBaseUiId-Cxw_7qiq.js";import"./safePolygon-DOjp4XDK.js";import"./useFocus-BtdqCX_g.js";import"./usePopupHandleStore-D13P7YC6.js";import"./FloatingPortalLite-CUFxe9Az.js";import"./usePositioner-Dv2uR0fQ.js";import"./DirectionContext-BwTMCTbf.js";import"./as-child-button-BK2LPT2l.js";import"./overlay-events-CA2dHOm2.js";/* empty css                            */import"./PopoverPopup-KOyz3g7s.js";import"./useButton-8UQxj3_f.js";import"./useTriggerFocusGuards-DbfiiCP0.js";import"./useOpenInteractionType-DyEBLcCA.js";import"./useValueChanged-GyeQSsL6.js";import"./inertValue-C89UoxsQ.js";import"./useTriggerSwitchTransition-Cqvt8jnD.js";import"./useAnchoredPopupScrollLock-BGZD9jKT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DwY2E2pg.js";import"./PreviewCardPopup-WcCf8ryk.js";import"./use-group-length-BWHmMVte.js";import"./Typography-MAlpaoad.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
