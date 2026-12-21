import{j as a}from"./iframe-AF4kJqu_.js";import{C as c}from"./ConnectionStatusIndicator-C-cZO4Un.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-Ckm4XLdF.js";/* empty css                 */import"./overlay-anchored-D1EpDjHc.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-BuyekP_G.js";import"./useRender-tzuM8g60.js";import"./useRenderElement-CePFMshw.js";import"./TooltipProvider-DMXQbBZk.js";import"./ReactStore-DTJ276Gr.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DrmVkHel.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./useTimeout-cIPUXDOr.js";import"./useTransitionStatus-B3tct9_w.js";import"./store-H3Yt2u8L.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BmRHuvwe.js";import"./useBaseUiId-D0trDaS2.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./FloatingPortalLite-DckKG-34.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./as-child-button-BApS6lXV.js";import"./overlay-events-BCXdlWe2.js";/* empty css                            */import"./PopoverPopup-DGuGdaU8.js";import"./useButton-CdyLbwzB.js";import"./useTriggerFocusGuards-Caac9dkf.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./useValueChanged-D2tqD1QZ.js";import"./inertValue-DzAA6vhM.js";import"./useTriggerSwitchTransition-8c2Rt1ji.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-2V4acI_s.js";import"./PreviewCardPopup-D6qfvEpX.js";import"./use-group-length-BqiPHGJD.js";import"./Typography-CDFumCd9.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
