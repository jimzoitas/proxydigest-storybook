import{j as a}from"./iframe-zfeMCeQO.js";import{C as c}from"./ConnectionStatusIndicator-BxetHL3L.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-Dflf70jy.js";/* empty css                 */import"./overlay-anchored-DiiZpOFy.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-C00xcRTG.js";import"./useRender-DSUT71JG.js";import"./useRenderElement-B6WIWWUA.js";import"./TooltipProvider-DiRZMaQ0.js";import"./ReactStore-CINsi6-p.js";import"./index-DQ7cSNtn.js";import"./index-DgfIOGks.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B5PhrFQh.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DcJZltjV.js";import"./with-selector-C6bsjJA2.js";import"./FloatingRootStore-DAwZeNL5.js";import"./useOpenChangeComplete-C7-6S9NG.js";import"./useAnimationFrame-C2KrDMnx.js";import"./useOnMount-CDOjrfi0.js";import"./useTimeout-DBmYEyHS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DV1Gu-C7.js";import"./store-D8pH9lMn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-75i4NIWf.js";import"./useBaseUiId-0ZuXUbBo.js";import"./safePolygon-aKhQaV3J.js";import"./useFocus-Csm6JID8.js";import"./usePopupHandleStore-DNWHSuEt.js";import"./FloatingPortalLite-Ch97PvFl.js";import"./usePositioner-Df7FwWqt.js";import"./DirectionContext-BPYVrXcp.js";import"./as-child-button-DZaFIqKt.js";import"./overlay-events-DgOnciFZ.js";/* empty css                            */import"./PopoverPopup-BGSPjDzV.js";import"./useButton-CaWK90hu.js";import"./useTriggerFocusGuards-DLTN-O4E.js";import"./useOpenInteractionType-r3akDqz5.js";import"./useValueChanged-Cgv0m62H.js";import"./inertValue-C3XFVP4-.js";import"./useTriggerSwitchTransition-D31aLGWX.js";import"./useAnchoredPopupScrollLock-S9Fja9QF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BKHwi59G.js";import"./PreviewCardPopup-BJfITki9.js";import"./use-group-length-A2vxOMeF.js";import"./Typography-Bun2mxUR.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
