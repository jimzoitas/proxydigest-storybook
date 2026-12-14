import{j as a}from"./iframe-C1Uw95A1.js";import{C as c}from"./ConnectionStatusIndicator-Fh10RLEZ.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-aiHuCi2_.js";/* empty css                 */import"./overlay-anchored-CEsx9h81.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-BP4vkAEF.js";import"./useRender-9fAATvTv.js";import"./useRenderElement-BOUFbijY.js";import"./TooltipProvider-D120D7IM.js";import"./ReactStore-dJDRFHGX.js";import"./index-5uKgLwjo.js";import"./index-tgteNIpd.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Da4ugyFp.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D1xJF7LW.js";import"./with-selector-fInYX0zH.js";import"./FloatingRootStore-B-qBMgBz.js";import"./useOpenChangeComplete-DprqEofd.js";import"./useAnimationFrame-DjtJ4hrV.js";import"./useOnMount-DED4UvvB.js";import"./useTimeout-X1k4Gz3G.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-AQJM7ORl.js";import"./store-BlZp5kJd.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-5KZFP1tu.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./safePolygon-2RqHnO7V.js";import"./useFocus-DUI3qUGN.js";import"./usePopupHandleStore-ChY8HIIl.js";import"./FloatingPortalLite-CFdDWx0K.js";import"./usePositioner-D_b19J2T.js";import"./DirectionContext-D6dMjFm_.js";import"./as-child-button-BDzGHzrn.js";import"./overlay-events-CaWj3Dzw.js";/* empty css                            */import"./PopoverPopup-CeNBkEf9.js";import"./useButton-BXGsF3da.js";import"./useTriggerFocusGuards-CUgCoOhb.js";import"./useOpenInteractionType-9C5GqBLe.js";import"./useValueChanged-B4564Drt.js";import"./inertValue-DVYPDurk.js";import"./useTriggerSwitchTransition-CUVNWQcf.js";import"./useAnchoredPopupScrollLock-DkAJP2Bf.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Bs73zPdF.js";import"./PreviewCardPopup-Bnpw_e4b.js";import"./use-group-length-BPdGTRAY.js";import"./Typography-C4_sZ7c1.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
