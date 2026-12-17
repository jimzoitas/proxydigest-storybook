import{j as a}from"./iframe-Blf-cEp-.js";import{C as c}from"./ConnectionStatusIndicator-DE_p1b9T.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-Tw_fz2Df.js";/* empty css                 */import"./overlay-anchored-vf7tCROp.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CfSgMZzs.js";import"./useRender-CE8ZORXh.js";import"./useRenderElement-CQd3PZbv.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR61N-gO.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./useTimeout-Cwm6XW9G.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJk93XNf.js";import"./useBaseUiId-BaWnTrzW.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";import"./as-child-button-CfNiv5I8.js";import"./overlay-events-CcP95SN8.js";/* empty css                            */import"./PopoverPopup-Bv7Kqldw.js";import"./useButton-CCJSIU5B.js";import"./useTriggerFocusGuards-S1FbjzzD.js";import"./useOpenInteractionType-NQ3p7KY2.js";import"./useValueChanged-C1qhQNW9.js";import"./inertValue-Su958yIv.js";import"./useTriggerSwitchTransition-C1og-MK0.js";import"./useAnchoredPopupScrollLock-8TlPz8WF.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CHRtuMWW.js";import"./PreviewCardPopup-DkAh8Nws.js";import"./use-group-length-DWFx32Wk.js";import"./Typography-Ce-vBA1W.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
