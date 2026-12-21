import{j as a}from"./iframe-D-7bNzFQ.js";import{C as c}from"./ConnectionStatusIndicator-CDZh5HOf.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-CHMNnLOy.js";/* empty css                 */import"./overlay-anchored-oHcua7hA.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-DzFPblhH.js";import"./useRender-84WCNqX4.js";import"./useRenderElement-DZvVul5M.js";import"./TooltipProvider-DLRnNgFH.js";import"./ReactStore-Bk2TYOsI.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CEISLJPp.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./useTimeout-AFqO6kWS.js";import"./useTransitionStatus-DQ4zB358.js";import"./store-hl5H9Bky.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-C1TJ-IiA.js";import"./useBaseUiId-wX45ayG6.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./as-child-button-CgM-QRVZ.js";import"./overlay-events-DCTMJg9w.js";/* empty css                            */import"./PopoverPopup-PTZWcY2T.js";import"./useButton-CynFp1VN.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./useValueChanged-Du7fnKRv.js";import"./inertValue-B00rISMg.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-P6XQA03i.js";import"./PreviewCardPopup-DNmMdJjz.js";import"./use-group-length-BLrlSJls.js";import"./Typography-BRIuvpd0.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ht={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
