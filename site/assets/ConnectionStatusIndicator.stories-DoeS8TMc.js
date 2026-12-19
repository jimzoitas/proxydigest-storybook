import{j as a}from"./iframe-BLEXnZ4p.js";import{C as c}from"./ConnectionStatusIndicator-GP2Mk2AB.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-D8BNfpJf.js";/* empty css                 */import"./overlay-anchored-C6-1_4WK.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-C8ArcKp8.js";import"./useRender-BkQ3DGo7.js";import"./useRenderElement-D2Vb2fDE.js";import"./TooltipProvider-DLZDZJPS.js";import"./ReactStore-VluJMXxH.js";import"./index-Cxzh7Uxy.js";import"./index-BoNUMCKl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CTB8kWYV.js";import"./useIsoLayoutEffect-Cs5u0Wjd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CQmItOW6.js";import"./with-selector-BEZpxDv5.js";import"./FloatingRootStore-BWWfJmBg.js";import"./useOpenChangeComplete-CN9kEMpc.js";import"./useAnimationFrame-9eLdIaUA.js";import"./useOnMount-DP-AgE6d.js";import"./useTimeout-C6jTxYxE.js";import"./useTransitionStatus-KbsvHnLf.js";import"./store-DAfHVHAT.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DIxLXpZL.js";import"./useBaseUiId-8-qrmCK3.js";import"./safePolygon-eCJA8h72.js";import"./useFocus-Dmm1AGoT.js";import"./usePopupHandleStore-910Mejwa.js";import"./FloatingPortalLite-sJA_DRNN.js";import"./usePositioner-CqVOMerc.js";import"./DirectionContext-DHbJEhKG.js";import"./as-child-button-CAC6bepb.js";import"./overlay-events-Cienz6RY.js";/* empty css                            */import"./PopoverPopup-DofBfWSy.js";import"./useButton-BqyVzk3K.js";import"./useTriggerFocusGuards-D3znLw80.js";import"./useOpenInteractionType-CPaTixCT.js";import"./useValueChanged-D6ezTF-O.js";import"./inertValue-BU9QWpPn.js";import"./useTriggerSwitchTransition-Bpy5UKUu.js";import"./useAnchoredPopupScrollLock-CN5YHBUA.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-D-piLdxR.js";import"./PreviewCardPopup-DaQz1AhI.js";import"./use-group-length-DgJGlzZr.js";import"./Typography-Bj1u4GuN.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
