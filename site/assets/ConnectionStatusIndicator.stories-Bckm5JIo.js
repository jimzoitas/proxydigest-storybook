import{j as a}from"./iframe-BoKmal37.js";import{C as c}from"./ConnectionStatusIndicator-LUVIpjMy.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BWSodZ_R.js";/* empty css                 */import"./overlay-anchored-De2RoJkX.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-By_Q2vuH.js";import"./useRender-BYbPOVf9.js";import"./useRenderElement--7wbqivH.js";import"./TooltipProvider-WfxxVjLz.js";import"./ReactStore-BR2X5egf.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DlQXkloK.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./useAnimationFrame-cxghULwK.js";import"./useOnMount-B3EognQt.js";import"./useTimeout-CH7IJNrN.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BvptUQzi.js";import"./store-LXd43gM2.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DsQJubK9.js";import"./useBaseUiId-DrPWo2yB.js";import"./safePolygon-5Q20Qu8I.js";import"./useFocus-D-Swwuxh.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./FloatingPortalLite-BZfQ1D6-.js";import"./usePositioner-BcyHelQl.js";import"./DirectionContext-CLCizIR2.js";import"./as-child-button-D_TVKb1I.js";import"./overlay-events-BI-XB-08.js";/* empty css                            */import"./PopoverPopup-CIHvmfud.js";import"./useButton-DoSxRSrh.js";import"./useTriggerFocusGuards-eOf9yGEl.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./useValueChanged-BNqvqEcQ.js";import"./inertValue-DXTdNiSv.js";import"./useTriggerSwitchTransition-Digf_3Hy.js";import"./useAnchoredPopupScrollLock-MZMSEeBj.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BPjjYl5m.js";import"./PreviewCardPopup-NDNUM6fT.js";import"./use-group-length-BRN6yfH8.js";import"./Typography-D6UYXwyK.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
