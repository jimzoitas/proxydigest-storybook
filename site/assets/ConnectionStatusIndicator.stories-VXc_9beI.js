import{j as a}from"./iframe-BPGouvLw.js";import{C as c}from"./ConnectionStatusIndicator-BGeH-B1w.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-C4tgX0iJ.js";/* empty css                 */import"./overlay-anchored-DH6YI3zU.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-BLBvDpcC.js";import"./useRender-u_enCu_s.js";import"./useRenderElement-BbhTPWob.js";import"./TooltipProvider-a_W4fjJQ.js";import"./ReactStore-BYxRumDQ.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeNH6qh5.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./useAnimationFrame-BhPbIPxK.js";import"./useOnMount-CZ9jfaz0.js";import"./useTimeout-CNmWIG4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DszJV1Uw.js";import"./store-C0vU-cPa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DLcJ6GLm.js";import"./useBaseUiId-BfYoEHC1.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./usePopupHandleStore-DBGs3dai.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./as-child-button-CWxBRgiG.js";import"./overlay-events-_xRz62wh.js";/* empty css                            */import"./PopoverPopup-CnarSsCq.js";import"./useButton-BcBEsQqy.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./useValueChanged-I8Bpo_Wk.js";import"./inertValue-ByZ4NeJy.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./PreviewCardPopup-BpENKyE2.js";import"./use-group-length-unjItbAq.js";import"./Typography-wLjjquig.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
