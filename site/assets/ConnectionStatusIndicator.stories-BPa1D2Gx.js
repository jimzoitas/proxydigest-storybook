import{j as a}from"./iframe-BPeajDLF.js";import{C as c}from"./ConnectionStatusIndicator-BPBs-tjZ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DckIoRgs.js";/* empty css                 */import"./overlay-anchored-9ZarZm2z.js";import"./numeric-defaults-BpAJhb5R.js";import"./slot-Dwg1s8vz.js";import"./useRender-fAgiKdFq.js";import"./useRenderElement-D7Hz2IRQ.js";import"./TooltipProvider-Dle0k0A_.js";import"./ReactStore-BCN7IvD0.js";import"./index-CD7VrWgK.js";import"./index-DuvcFJ_V.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-duFsaxk3.js";import"./useIsoLayoutEffect-DgIeVCz7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-iqALJC9V.js";import"./with-selector-BVNEvIi4.js";import"./FloatingRootStore-D0xu3179.js";import"./useOpenChangeComplete-C2mRIGpK.js";import"./useAnimationFrame--53RfyRP.js";import"./useOnMount-BJMNwSX5.js";import"./useTimeout-1N53RFpS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BB3V8fNI.js";import"./store-BQJGcbXi.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-GF1bH2Yx.js";import"./useBaseUiId-BfLjVErn.js";import"./safePolygon-C4_pyVsx.js";import"./useFocus-Bk7ZxzqV.js";import"./usePopupHandleStore-NRkMwCFw.js";import"./FloatingPortalLite-DnZjr2my.js";import"./usePositioner-BnfYURNs.js";import"./DirectionContext-CbveLoDu.js";import"./as-child-button-BZbsgavX.js";import"./overlay-events-BPgvZCUn.js";/* empty css                            */import"./PopoverPopup-YFO1e-sZ.js";import"./useButton-CskMvgoJ.js";import"./useTriggerFocusGuards-BkWIhZef.js";import"./useOpenInteractionType-eh_fdkT1.js";import"./useValueChanged-BYZon5JU.js";import"./inertValue-B6DEv2Aa.js";import"./useTriggerSwitchTransition-DBuVu8O_.js";import"./useAnchoredPopupScrollLock-DRiBcorH.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-KXf-Q7SB.js";import"./PreviewCardPopup-CcuBfvyj.js";import"./use-group-length-_dguMu89.js";import"./Typography-C_Gsa9FR.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
