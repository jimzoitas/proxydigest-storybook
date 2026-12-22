import{j as a}from"./iframe-Dxr7CVIE.js";import{C as c}from"./ConnectionStatusIndicator-Diuzqx0A.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BMlTwKLm.js";/* empty css                 */import"./overlay-anchored-B_Cra-G1.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-D0up52cd.js";import"./useRender-DF-cvTnJ.js";import"./useRenderElement-DvoHItal.js";import"./TooltipProvider-DtAKS2dE.js";import"./ReactStore-Cx8VfdJV.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BFoQs12W.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useOnMount-jO5yLTcY.js";import"./useTimeout-C7URB-Lg.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./store-CaqJTLtn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-ogD5FjGB.js";import"./useBaseUiId-DYi_bsYB.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./usePopupHandleStore-B6sxngwG.js";import"./FloatingPortalLite-NuidKsAp.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";import"./as-child-button-Bt70nhNj.js";import"./overlay-events-CwWKakUl.js";/* empty css                            */import"./PopoverPopup-BBbIi-Ae.js";import"./useButton-L8v5M9ol.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./useValueChanged-CY08bFCS.js";import"./inertValue-B1XldobL.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIatfnJi.js";import"./PreviewCardPopup-CMb86G3t.js";import"./use-group-length-PDwzKduq.js";import"./Typography-BDZ11thx.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
