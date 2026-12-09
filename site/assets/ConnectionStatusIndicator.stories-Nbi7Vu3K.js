import{j as a}from"./iframe-_56X44Hs.js";import{C as c}from"./ConnectionStatusIndicator-DdLp2Opy.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CI4Cy1RW.js";/* empty css                 */import"./overlay-anchored-BsuD_CYm.js";import"./numeric-defaults-CmUSL4q5.js";import"./slot-C7xIrYtu.js";import"./useRender-CKPx4Mo2.js";import"./useRenderElement-CciWZo2i.js";import"./TooltipProvider-CXTiPFR2.js";import"./ReactStore-eHXzSb3z.js";import"./index-DGhs7yDi.js";import"./index-VeCSKjXa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DurYuqzJ.js";import"./useIsoLayoutEffect-Da_oLy_c.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CPMcSHv5.js";import"./with-selector-DfPJafmd.js";import"./FloatingRootStore-BRHKexKJ.js";import"./useOpenChangeComplete-VP6subOx.js";import"./useAnimationFrame-BiNgyYES.js";import"./useOnMount-ClkAGJZC.js";import"./useTimeout--C7fZTn_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQgP_OjF.js";import"./store-zbUAYGh1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-9rKS0uL_.js";import"./useBaseUiId-zgs9yxdm.js";import"./safePolygon-Ds_rrs1q.js";import"./useFocus-BbZrdfp5.js";import"./usePopupHandleStore-OpmqdgWh.js";import"./FloatingPortalLite-CIEH7z7H.js";import"./usePositioner-WSIrxdQK.js";import"./DirectionContext-BSTFnwRP.js";import"./as-child-button-BqMbgzhs.js";import"./overlay-events-GoUfqAPT.js";/* empty css                            */import"./PopoverPopup-DlhuC5sL.js";import"./useButton-B7kTyOtu.js";import"./useTriggerFocusGuards-BJBXi-x4.js";import"./useOpenInteractionType-luVucKG8.js";import"./useValueChanged-HEK9YlTT.js";import"./inertValue-BiaxdMnb.js";import"./useTriggerSwitchTransition-CFQotKzh.js";import"./useAnchoredPopupScrollLock-Bgnut9fU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-_ksP5ewP.js";import"./PreviewCardPopup-BK-TkrDN.js";import"./use-group-length-1kZ0DaOY.js";import"./Typography-D2vqCMzG.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
