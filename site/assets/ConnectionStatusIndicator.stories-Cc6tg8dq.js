import{j as a}from"./iframe-6aJQYJQo.js";import{C as c}from"./ConnectionStatusIndicator-k6Dr2Ui7.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-KNLn6s82.js";/* empty css                 */import"./overlay-anchored-BOyXTrbY.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-aMkFYSnS.js";import"./useRender-DliBtbqm.js";import"./useRenderElement-D7et4dL4.js";import"./TooltipProvider-B1V-ZB4z.js";import"./ReactStore-B2UhPhl0.js";import"./index-BA9BZhRu.js";import"./index-C-S8KWs4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BhGAxPkM.js";import"./useIsoLayoutEffect-C6PZb8P5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DZENkl8T.js";import"./with-selector-BBzbTPyh.js";import"./FloatingRootStore-si7KNqLd.js";import"./useOpenChangeComplete-CdjPkcCj.js";import"./useAnimationFrame-irYD2pR_.js";import"./useOnMount-DDC98N_5.js";import"./useTimeout-B5lX-Yg8.js";import"./useTransitionStatus-jtUCUGUd.js";import"./store-Cx75Au8_.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DDHfkRFG.js";import"./useBaseUiId-DPksKcA3.js";import"./safePolygon-DQXZAMnf.js";import"./useFocus-BCGfL4dg.js";import"./usePopupHandleStore-BOLiAcdV.js";import"./FloatingPortalLite-BBW5V3zU.js";import"./usePositioner-BjDsCLNo.js";import"./DirectionContext-Dc_f6m_M.js";import"./as-child-button-DAh54Jji.js";import"./overlay-events-CcaDVlGI.js";/* empty css                            */import"./PopoverPopup-DF1c07pt.js";import"./useButton-Bmx4PVjf.js";import"./useTriggerFocusGuards-ChZSF4DZ.js";import"./useOpenInteractionType-CO5m0zza.js";import"./useValueChanged-DHlkswCE.js";import"./inertValue-DqTmWVuO.js";import"./useTriggerSwitchTransition-tphvh3BZ.js";import"./useAnchoredPopupScrollLock-DrWMgmnv.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D7b2Td1H.js";import"./PreviewCardPopup-C_IzyAml.js";import"./use-group-length-ZeNJhO60.js";import"./Typography-D9kxSaFl.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
