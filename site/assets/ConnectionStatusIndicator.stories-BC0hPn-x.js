import{j as a}from"./iframe-D0h-Lk4s.js";import{C as c}from"./ConnectionStatusIndicator-PER1Fi8m.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BBpQ5cyu.js";/* empty css                 */import"./overlay-anchored-_Nnfu-ji.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-C2LRPJ_v.js";import"./useRender-DRV-Zd3B.js";import"./useRenderElement-CcssmKdt.js";import"./TooltipProvider-DIvrmUf8.js";import"./ReactStore-CEKYNXJ3.js";import"./index-DlAkHyxs.js";import"./index-D6OWfgnc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B6BVsKkQ.js";import"./useIsoLayoutEffect-WUPvh0Ph.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-jyNHmt4r.js";import"./with-selector-DVTwv6Yk.js";import"./FloatingRootStore-D3-k7Ed0.js";import"./useOpenChangeComplete-C_u2f84C.js";import"./useAnimationFrame-BPp2FDYA.js";import"./useOnMount-BICXmG-Z.js";import"./useTimeout-Btor2Azf.js";import"./useTransitionStatus-5hb4MVmn.js";import"./store-DhY9eeRQ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-Bo2we98T.js";import"./useBaseUiId-DrfP4AgD.js";import"./safePolygon-D1IEBWj7.js";import"./useFocus-B7bu8aLY.js";import"./usePopupHandleStore-DvnCoRJv.js";import"./FloatingPortalLite-Dhbe8HFg.js";import"./usePositioner-AqT4RiOE.js";import"./DirectionContext-BnhcD8W2.js";import"./as-child-button-b8FspopS.js";import"./overlay-events-DVMEKQjZ.js";/* empty css                            */import"./PopoverPopup-Bv70Fa-M.js";import"./useButton-aMJKXEgi.js";import"./useTriggerFocusGuards-BG9-8u41.js";import"./useOpenInteractionType-DPwnFgdW.js";import"./useValueChanged-BNMBYvk0.js";import"./inertValue-duMP58Pc.js";import"./useTriggerSwitchTransition-dhvpGgup.js";import"./useAnchoredPopupScrollLock-CcFKzSIT.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BbCPFjgj.js";import"./PreviewCardPopup-_JhVOc5n.js";import"./use-group-length-D31aKM1A.js";import"./Typography-C54Y1dLx.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
