import{j as a}from"./iframe-5YWdLWvk.js";import{C as c}from"./ConnectionStatusIndicator-CcVzlZtJ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DjA2mvRV.js";/* empty css                 */import"./overlay-anchored-CqKG44XK.js";import"./numeric-defaults-DiayYBSE.js";import"./slot-D7kdkUbH.js";import"./useRender-B-ACZuby.js";import"./useRenderElement-CiA_NMPE.js";import"./TooltipProvider-DhdpxrLr.js";import"./ReactStore-CurJ96xD.js";import"./index-BJ1JhSrz.js";import"./index-DfiLokdj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-C9Am5qbz.js";import"./useIsoLayoutEffect-MWtCHQ5H.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C6HdrS4y.js";import"./with-selector-Dc_kpz3_.js";import"./FloatingRootStore-B4JPezn7.js";import"./useOpenChangeComplete-BrcJMexk.js";import"./useAnimationFrame-CeSuFspF.js";import"./useOnMount-CcTcuB5v.js";import"./useTimeout-BMY9E_Wp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-p3pVRnCO.js";import"./store-DxgiQMY4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEuQJRMF.js";import"./useBaseUiId-B34QWywP.js";import"./safePolygon-Bt-e90Qw.js";import"./useFocus-DmScLt1J.js";import"./usePopupHandleStore-DzNQsjJy.js";import"./FloatingPortalLite-CeEFf_LM.js";import"./usePositioner-8ctg2bNJ.js";import"./DirectionContext-CgDI_GKV.js";import"./as-child-button-D4GwoNgL.js";import"./overlay-events-DVrKvywc.js";/* empty css                            */import"./PopoverPopup-Cg2pjb19.js";import"./useButton-aVub1lOt.js";import"./useTriggerFocusGuards-i2LipV-q.js";import"./useOpenInteractionType-IXUfJ5Qs.js";import"./useValueChanged-BiOPoPUW.js";import"./inertValue-CIZECjDm.js";import"./useTriggerSwitchTransition-y5nxORA9.js";import"./useAnchoredPopupScrollLock-Bq8DE9z7.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BW3w_SqO.js";import"./PreviewCardPopup-DVrJV-V6.js";import"./use-group-length-DZkNx704.js";import"./Typography-BUnByE2N.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
