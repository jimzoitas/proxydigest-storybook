import{j as a}from"./iframe-BqyRI7XT.js";import{C as c}from"./ConnectionStatusIndicator-DmLCKquL.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-BDThFpsJ.js";/* empty css                 */import"./overlay-anchored-CEQqlQEO.js";import"./numeric-defaults-RYMSUR0g.js";import"./slot-CD7ShFmX.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./TooltipProvider-Bedk7My_.js";import"./ReactStore-J9G1XBVp.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Bm5TGHuY.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./FloatingRootStore-CywdnQDE.js";import"./useOpenChangeComplete-5_5zF4ns.js";import"./useAnimationFrame-CBxNBtgK.js";import"./useOnMount-jiYv8M3Q.js";import"./useTimeout-B9skhjeI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DeEut9uK.js";import"./store-BNnog4GV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-B8YGbS_J.js";import"./useBaseUiId-B89Jw3Eh.js";import"./safePolygon-BifxtSdQ.js";import"./useFocus-CyseS1XB.js";import"./usePopupHandleStore-BW6bq_Gw.js";import"./FloatingPortalLite-DGBxkaKp.js";import"./usePositioner-CObezFNP.js";import"./DirectionContext-DJ2NxFUL.js";import"./as-child-button-BdvSZ6q_.js";import"./overlay-events-6rdcp6gC.js";/* empty css                            */import"./PopoverPopup-C-aK5Yui.js";import"./useButton-4qVxQ8QD.js";import"./useTriggerFocusGuards-C6L3X-u6.js";import"./useOpenInteractionType-BLmDZYBJ.js";import"./useValueChanged-BiCkL-d4.js";import"./inertValue-BDbPDorW.js";import"./useTriggerSwitchTransition-VmP-8NrQ.js";import"./useAnchoredPopupScrollLock-wHgOYlNS.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CJ2dxkwq.js";import"./PreviewCardPopup-MkpkZtmj.js";import"./use-group-length-Kkx9mdvZ.js";import"./Typography-lBfDlBC_.js";const{expect:i,within:s}=__STORYBOOK_MODULE_TEST__,ut={title:"Components/ProxyAI/Connection Status",id:"components-ai-conversation-connection-status",component:c,tags:["autodocs"],args:{health:"unstable"},argTypes:{health:{control:"inline-radio",options:["stable","unstable","disconnected","offline"]}},parameters:{docs:{description:{component:"The actual AiAssistant ConnectionStatusIndicator accepts health (stable/unstable/disconnected/offline) and className. Stable intentionally renders nothing; unstable/disconnected pulse, while offline is static. Visible text communicates the state independently of color. The hook that measures health, reconnect policy and WebSocket connection stay in the host. This playground changes a supplied state and does not test connectivity. Tooltip details are supplementary; no keyboard-only or reduced-motion conformance is inferred from these render checks."}}},decorators:[t=>a.jsx("div",{className:"pf-story-connection-status-indicator-status-frame",children:a.jsx(t,{})})]},e={play:async({canvasElement:t})=>{await i(s(t).getByText("Unstable Connection")).toBeVisible()}},o={args:{health:"stable"},play:async({canvasElement:t})=>{await i(s(t).queryByText("Connected")).not.toBeInTheDocument()}},n={args:{health:"disconnected"}},r={args:{health:"offline"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
